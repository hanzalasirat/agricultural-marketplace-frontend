import {useEffect, useState} from 'react'

export default function MyBids({onBack}) {
    const [bids, setBids] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const controller = new AbortController()

        async function loadMyBids() {
            try {
                const token = sessionStorage.getItem('authToken')

                if (!token) {
                    throw new Error('ابتدا وارد حساب خریدار شوید.')
                }

                const response = await fetch(
                    '/api/buyer/auctions/my-bids',
                    {
                        signal: controller.signal,
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                )

                if (response.status === 403) {
                    throw new Error(
                        'این بخش فقط برای کاربران دارای نقش خریدار مجاز است.'
                    )
                }

                if (!response.ok) {
                    throw new Error(
                        `دریافت پیشنهادها ناموفق بود. کد: ${response.status}`
                    )
                }

                const data = await response.json()
                setBids(Array.isArray(data) ? data : [])
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(err.message || 'خطا در دریافت پیشنهادها')
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        loadMyBids()
        return () => controller.abort()
    }, [])

    return (
        <div dir="rtl" className="min-h-screen bg-green-50 px-5 py-10">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <h1 className="text-2xl font-extrabold text-green-800">
                        💰 پیشنهادهای من
                    </h1>

                    <button
                        type="button"
                        onClick={onBack}
                        className="rounded-xl bg-white px-5 py-2 text-green-800 shadow-sm"
                    >
                        بازگشت به داشبورد
                    </button>
                </div>

                {loading && <p>در حال دریافت پیشنهادها...</p>}

                {error && (
                    <p className="rounded-xl bg-red-50 p-4 text-red-700">
                        {error}
                    </p>
                )}

                {!loading && !error && bids.length === 0 && (
                    <p className="rounded-xl bg-white p-6">
                        هنوز پیشنهادی ثبت نکرده‌اید.
                    </p>
                )}

                <div className="grid gap-5 md:grid-cols-2">
                    {bids.map((bid) => (
                        <article
                            key={bid.id}
                            className="rounded-2xl bg-white p-6 shadow-sm"
                        >
                            <h2 className="text-lg font-bold">
                                پیشنهاد شماره {bid.id}
                            </h2>

                            <p className="mt-3">
                                شماره مزایده: {bid.auctionId ?? 'نامشخص'}
                            </p>

                            <p className="mt-2 font-bold text-green-800">
                                مبلغ پیشنهادی:{' '}
                                {bid.bidAmount != null
                                    ? Number(bid.bidAmount).toLocaleString('fa-AF')
                                    : 'نامشخص'}{' '}
                                افغانی
                            </p>

                            {bid.createdAt && (
                                <p className="mt-2 text-sm text-slate-500">
                                    زمان ثبت: {bid.createdAt}
                                </p>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </div>
    )
}
