import {useEffect, useState} from 'react'

export default function Auctions({onBack}) {
    const [auctions, setAuctions] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [selectedAuction, setSelectedAuction] = useState(null)

    const [bidAmount, setBidAmount] = useState('')
    const [bidError, setBidError] = useState('')
    const [bidSuccess, setBidSuccess] = useState('')
    const [bidLoading, setBidLoading] = useState(false)

    useEffect(() => {
        const controller = new AbortController()

        async function loadAuctions() {
            try {
                const response = await fetch('/api/auctions', {
                    signal: controller.signal,
                })

                if (!response.ok) {
                    throw new Error('دریافت مزایده‌ها ناموفق بود')
                }

                const data = await response.json()

                setAuctions(
                    Array.isArray(data) ? data : (data.content ?? [])
                )
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError('خطا در دریافت مزایده‌ها از سرور')
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        loadAuctions()

        return () => controller.abort()
    }, [])

    function openAuction(auction) {
        setSelectedAuction(auction)
        setBidAmount('')
        setBidError('')
        setBidSuccess('')
    }

    async function submitBid(event) {
        event.preventDefault()

        if (bidLoading || !selectedAuction) return

        setBidError('')
        setBidSuccess('')

        const amount = Number(bidAmount)

        if (
            !bidAmount ||
            !Number.isFinite(amount) ||
            amount <= 0 ||
            !/^\d+(\.\d{1,4})?$/.test(bidAmount)
        ) {
            setBidError('لطفاً مبلغ مثبت با حداکثر چهار رقم اعشار وارد کنید.')
            return
        }

        const token = sessionStorage.getItem('authToken')

        if (!token) {
            setBidError('برای ثبت پیشنهاد ابتدا وارد حساب خریدار شوید.')
            return
        }

        setBidLoading(true)

        try {
            const response = await fetch(
                `/api/buyer/auctions/${selectedAuction.id}/bids`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        bidAmount: amount,
                    }),
                }
            )

            if (!response.ok) {
                let serverMessage = ''

                try {
                    const data = await response.json()
                    serverMessage =
                        data.message ||
                        data.detail ||
                        data.error ||
                        ''
                } catch {
                    // پاسخ سرور ممکن است JSON نباشد.
                }

                if (response.status === 401) {
                    throw new Error(
                        'نشست ورود شما معتبر نیست. لطفاً دوباره وارد شوید.'
                    )
                }

                if (response.status === 403) {
                    throw new Error(
                        'ثبت پیشنهاد فقط برای حساب دارای نقش خریدار مجاز است.'
                    )
                }

                if (response.status === 400) {
                    throw new Error(
                        serverMessage || 'مبلغ یا اطلاعات پیشنهاد معتبر نیست.'
                    )
                }

                if (response.status === 409) {
                    throw new Error(
                        serverMessage ||
                        'این پیشنهاد قابل ثبت نیست؛ وضعیت یا حداقل قیمت مزایده را بررسی کنید.'
                    )
                }

                throw new Error(
                    serverMessage || `خطای سرور: ${response.status}`
                )
            }

            setBidSuccess('✅ پیشنهاد قیمت شما با موفقیت ثبت شد.')
            setBidAmount('')
        } catch (err) {
            setBidError(err.message || 'خطا در ارتباط با سرور')
        } finally {
            setBidLoading(false)
        }
    }

    if (selectedAuction) {
        return (
            <div
                dir="rtl"
                className="min-h-screen bg-green-50 px-5 py-10"
            >
                <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm">
                    <h1 className="text-2xl font-extrabold text-green-800">
                        جزئیات مزایده شماره {selectedAuction.id}
                    </h1>

                    <div className="mt-6 space-y-4 text-slate-700">
                        <p>
                            شماره محصول: {selectedAuction.productId}
                        </p>

                        <p>
                            وضعیت: {selectedAuction.status}
                        </p>

                        <p>
                            مقدار: {selectedAuction.quantity ?? 'نامشخص'}
                        </p>

                        <p>
                            قیمت شروع:{' '}
                            {selectedAuction.startingPrice != null
                                ? Number(
                                    selectedAuction.startingPrice
                                ).toLocaleString('fa-AF')
                                : 'نامشخص'}{' '}
                            افغانی
                        </p>

                        <p>
                            قیمت ذخیره:{' '}
                            {selectedAuction.reservePrice != null
                                ? Number(
                                    selectedAuction.reservePrice
                                ).toLocaleString('fa-AF')
                                : 'نامشخص'}{' '}
                            افغانی
                        </p>

                        <p>
                            زمان شروع:{' '}
                            {selectedAuction.startsAt ?? 'نامشخص'}
                        </p>

                        <p>
                            زمان پایان:{' '}
                            {selectedAuction.endsAt ?? 'نامشخص'}
                        </p>
                    </div>

                    <form
                        onSubmit={submitBid}
                        className="mt-8 rounded-2xl border border-green-100 bg-green-50 p-5"
                    >
                        <h2 className="text-xl font-bold text-green-800">
                            💰 ثبت پیشنهاد قیمت
                        </h2>

                        <p className="mt-2 text-sm text-slate-600">
                            مبلغ پیشنهادی خود را به افغانی وارد کنید.
                            ثبت پیشنهاد فقط با حساب خریدار امکان‌پذیر است.
                        </p>

                        <input
                            type="number"
                            min="0.0001"
                            step="0.0001"
                            value={bidAmount}
                            onChange={(event) => {
                                setBidAmount(event.target.value)
                                setBidError('')
                                setBidSuccess('')
                            }}
                            placeholder="مثلاً ۱۲۰"
                            disabled={bidLoading}
                            className="mt-4 w-full rounded-xl border border-green-200 bg-white px-4 py-3 outline-none focus:border-green-600"
                        />

                        {bidError && (
                            <p className="mt-3 text-sm text-red-600">
                                {bidError}
                            </p>
                        )}

                        {bidSuccess && (
                            <p className="mt-3 text-sm font-semibold text-green-700">
                                {bidSuccess}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={bidLoading}
                            className="mt-4 w-full rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {bidLoading
                                ? 'در حال ارسال پیشنهاد...'
                                : 'ارسال پیشنهاد'}
                        </button>
                    </form>

                    <button
                        type="button"
                        onClick={() => {
                            setSelectedAuction(null)
                            setBidError('')
                            setBidSuccess('')
                        }}
                        className="mt-8 rounded-xl bg-slate-700 px-6 py-3 text-white"
                    >
                        بازگشت به مزایده‌ها
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div
            dir="rtl"
            className="min-h-screen bg-green-50 px-5 py-10"
        >
            <div className="mx-auto max-w-5xl">
                <div className="mb-8 flex items-center justify-between gap-4">
                    <h1 className="text-2xl font-extrabold text-green-800">
                        🏷️ مزایده‌های محصولات زراعتی
                    </h1>

                    <button
                        type="button"
                        onClick={onBack}
                        className="rounded-xl bg-white px-5 py-2 text-green-800 shadow-sm"
                    >
                        بازگشت
                    </button>
                </div>

                {loading && (
                    <p>در حال دریافت مزایده‌ها...</p>
                )}

                {error && (
                    <p className="rounded-xl bg-red-50 p-4 text-red-700">
                        {error}
                    </p>
                )}

                {!loading && !error && auctions.length === 0 && (
                    <p>فعلاً مزایده‌ای موجود نیست.</p>
                )}

                <div className="grid gap-5 md:grid-cols-2">
                    {auctions.map((auction) => (
                        <article
                            key={auction.id}
                            className="rounded-2xl bg-white p-6 shadow-sm"
                        >
                            <h2 className="text-lg font-bold">
                                مزایده شماره {auction.id}
                            </h2>

                            <p className="mt-3 text-slate-600">
                                شماره محصول: {auction.productId}
                            </p>

                            <p className="mt-2 text-slate-600">
                                وضعیت: {auction.status}
                            </p>

                            <p className="mt-2 font-bold text-green-800">
                                قیمت شروع:{' '}
                                {auction.startingPrice != null
                                    ? Number(
                                        auction.startingPrice
                                    ).toLocaleString('fa-AF')
                                    : 'نامشخص'}{' '}
                                افغانی
                            </p>

                            <p className="mt-2 text-sm text-slate-500">
                                مقدار: {auction.quantity ?? 'نامشخص'}
                            </p>

                            <button
                                type="button"
                                onClick={() => openAuction(auction)}
                                className="mt-5 w-full rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
                            >
                                مشاهده جزئیات مزایده
                            </button>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    )
}
