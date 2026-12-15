import {useState} from 'react'

export default function BuyProduct({product, onBack}) {
    const [quantity, setQuantity] = useState('1')
    const [deliveryAddress, setDeliveryAddress] = useState('')
    const [buyerNote, setBuyerNote] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [createdOrder, setCreatedOrder] = useState(null)

    async function submitOrder(event) {
        event.preventDefault()

        if (loading) return

        setError('')

        const amount = Number(quantity)

        if (
            !/^\d+(\.\d{1,4})?$/.test(quantity) ||
            !Number.isFinite(amount) ||
            amount <= 0
        ) {
            setError('مقدار خرید باید مثبت و حداکثر چهار رقم اعشار داشته باشد.')
            return
        }

        if (
            product.quantityAvailable != null &&
            amount > Number(product.quantityAvailable)
        ) {
            setError('مقدار درخواستی بیشتر از موجودی محصول است.')
            return
        }

        if (!deliveryAddress.trim()) {
            setError('لطفاً آدرس تحویل را وارد کنید.')
            return
        }

        const token = sessionStorage.getItem('authToken')

        if (!token) {
            setError('برای خرید ابتدا وارد حساب خریدار شوید.')
            return
        }

        setLoading(true)

        try {
            const response = await fetch('/api/buyer/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    productId: product.id,
                    quantity: amount,
                    deliveryAddress: deliveryAddress.trim(),
                    buyerNote: buyerNote.trim() || null,
                }),
            })

            if (!response.ok) {
                let message = ''

                try {
                    const data = await response.json()
                    message = data.message || data.detail || ''
                } catch {
                    // ممکن است پاسخ خطا JSON نباشد.
                }

                if (response.status === 401) {
                    throw new Error('نشست ورود معتبر نیست. دوباره وارد شوید.')
                }

                if (response.status === 403) {
                    throw new Error('ثبت سفارش فقط برای حساب خریدار مجاز است.')
                }

                throw new Error(
                    message || `ثبت سفارش ناموفق بود. کد: ${response.status}`
                )
            }

            const order = await response.json()
            setCreatedOrder(order)
        } catch (err) {
            setError(err.message || 'خطا در ارتباط با سرور')
        } finally {
            setLoading(false)
        }
    }

    if (createdOrder) {
        return (
            <div dir="rtl" className="min-h-screen bg-green-50 px-5 py-12">
                <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-sm">
                    <h1 className="text-2xl font-extrabold text-green-800">
                        ✅ سفارش با موفقیت ثبت شد
                    </h1>

                    <p className="mt-5">
                        شماره سفارش: {createdOrder.orderNumber || createdOrder.id}
                    </p>

                    <p className="mt-3">
                        وضعیت: {createdOrder.status || 'نامشخص'}
                    </p>

                    <p className="mt-3 font-bold text-green-800">
                        مبلغ کل:{' '}
                        {createdOrder.totalAmount != null
                            ? Number(createdOrder.totalAmount).toLocaleString('fa-AF')
                            : 'نامشخص'}{' '}
                        {createdOrder.currency || 'AFN'}
                    </p>

                    <p className="mt-4 text-sm text-slate-600">
                        برای پیگیری سفارش، به حساب کاربری و بخش
                        «سفارش‌های من» مراجعه کنید.
                    </p>

                    <button
                        type="button"
                        onClick={onBack}
                        className="mt-7 rounded-xl bg-green-700 px-6 py-3 text-white"
                    >
                        بازگشت به صفحه اصلی
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div dir="rtl" className="min-h-screen bg-green-50 px-5 py-12">
            <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-sm">
                <h1 className="text-2xl font-extrabold text-green-800">
                    🛒 خرید محصول
                </h1>

                <div className="mt-6 rounded-xl bg-green-50 p-5">
                    <h2 className="text-lg font-bold">{product.name}</h2>

                    <p className="mt-2 text-green-800">
                        قیمت واحد:{' '}
                        {Number(product.basePrice).toLocaleString('fa-AF')}{' '}
                        افغانی
                    </p>

                    <p className="mt-2 text-sm text-slate-600">
                        موجودی: {product.quantityAvailable ?? 'نامشخص'}
                    </p>
                </div>

                <form onSubmit={submitOrder} className="mt-6 space-y-5">
                    <div>
                        <label className="mb-2 block font-semibold">
                            مقدار خرید
                        </label>

                        <input
                            type="number"
                            min="0.0001"
                            step="0.0001"
                            required
                            value={quantity}
                            onChange={(event) => setQuantity(event.target.value)}
                            className="w-full rounded-xl border border-slate-300 px-4 py-3"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-semibold">
                            آدرس تحویل
                        </label>

                        <textarea
                            required
                            rows={3}
                            value={deliveryAddress}
                            onChange={(event) =>
                                setDeliveryAddress(event.target.value)
                            }
                            placeholder="مثلاً کابل، ناحیه سوم، کارته چهار..."
                            className="w-full rounded-xl border border-slate-300 px-4 py-3"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-semibold">
                            یادداشت برای فروشنده (اختیاری)
                        </label>

                        <textarea
                            rows={2}
                            value={buyerNote}
                            onChange={(event) => setBuyerNote(event.target.value)}
                            placeholder="توضیحات اضافی..."
                            className="w-full rounded-xl border border-slate-300 px-4 py-3"
                        />
                    </div>

                    {error && (
                        <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-700">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-green-700 px-5 py-3 font-bold text-white disabled:opacity-50"
                    >
                        {loading ? 'در حال ثبت سفارش...' : 'ثبت سفارش خرید'}
                    </button>

                    <button
                        type="button"
                        onClick={onBack}
                        disabled={loading}
                        className="w-full rounded-xl border border-slate-300 px-5 py-3"
                    >
                        بازگشت
                    </button>
                </form>
            </div>
        </div>
    )
}
