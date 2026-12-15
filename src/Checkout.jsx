import {useMemo, useState} from 'react'

function formatPrice(value) {
    const amount = Number(value)
    return Number.isFinite(amount) ? amount.toLocaleString('fa-AF') : 'نامشخص'
}

export default function Checkout({items, onBack, onOrdersCreated, onRequestLogin}) {
    const [deliveryAddress, setDeliveryAddress] = useState('')
    const [buyerNote, setBuyerNote] = useState('')
    const [paymentMethod, setPaymentMethod] = useState('CASH_ON_DELIVERY')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [result, setResult] = useState(null)
    const [transferForms, setTransferForms] = useState({})
    const [transferSavingId, setTransferSavingId] = useState(null)
    const [transferMessages, setTransferMessages] = useState({})

    const total = useMemo(
        () => items.reduce((sum, item) => sum + Number(item.basePrice) * item.quantity, 0),
        [items]
    )
    const isAuthenticated = Boolean(sessionStorage.getItem('authToken'))

    async function submitOrder(event) {
        event.preventDefault()
        if (loading) return

        if (!isAuthenticated) {
            setError('برای نهایی‌کردن سفارش ابتدا وارد حساب خریدار شوید.')
            return
        }

        if (!deliveryAddress.trim()) {
            setError('لطفاً آدرس تحویل را وارد کنید.')
            return
        }

        setLoading(true)
        setError('')
        try {
            const response = await fetch('/api/buyer/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${sessionStorage.getItem('authToken')}`,
                },
                body: JSON.stringify({
                    items: items.map((item) => ({
                        productId: item.id,
                        quantity: item.quantity,
                    })),
                    deliveryAddress: deliveryAddress.trim(),
                    buyerNote: buyerNote.trim() || null,
                    paymentMethod,
                }),
            })

            if (!response.ok) {
                let serverMessage = ''
                try {
                    const data = await response.json()
                    serverMessage = data.message || data.detail || ''
                } catch {
                    serverMessage = ''
                }

                if (response.status === 401) {
                    throw new Error('نشست ورود معتبر نیست. دوباره وارد شوید.')
                }
                if (response.status === 403) {
                    throw new Error('ثبت سفارش فقط برای حساب خریدار مجاز است.')
                }
                throw new Error(serverMessage || `ثبت سفارش ناموفق بود. کد: ${response.status}`)
            }

            const data = await response.json()
            if (!Array.isArray(data.orders) || data.orders.length !== items.length ||
                !Array.isArray(data.payments) || data.payments.length !== items.length) {
                throw new Error('پاسخ ثبت سفارش کامل نبود. پیش از تلاش دوباره، سفارش‌ها را در حساب کاربری بررسی کنید.')
            }
            const createdOrders = data.orders.map((order) => ({
                order,
                productName: order.items?.[0]?.productName || `سفارش ${order.orderNumber || order.id}`,
                productId: order.items?.[0]?.productId,
            }))
            onOrdersCreated(items.map((item) => item.id))
            setResult({
                createdOrders,
                payments: data.payments,
                failedItem: null,
                failureMessage: '',
            })
        } catch (requestError) {
            setError(requestError.message || 'خطا در ارتباط با سرور')
        } finally {
            setLoading(false)
        }
    }

    async function submitTransferDetails(event, payment) {
        event.preventDefault()
        const values = transferForms[payment.id] || {}
        if (!values.reference?.trim()) {
            setTransferMessages((current) => ({...current, [payment.id]: 'شماره پیگیری انتقال را وارد کنید.'}))
            return
        }
        setTransferSavingId(payment.id)
        setTransferMessages((current) => ({...current, [payment.id]: ''}))
        try {
            const response = await fetch(`/api/buyer/payments/${payment.id}/bank-transfer-details`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${sessionStorage.getItem('authToken')}`,
                },
                body: JSON.stringify({
                    paymentReference: values.reference.trim(),
                    receiptImage: values.receiptImage?.trim() || null,
                }),
            })
            if (!response.ok) {
                let message = ''
                try {
                    const data = await response.json()
                    message = data.message || data.detail || ''
                } catch {
                    message = ''
                }
                throw new Error(message || `ثبت اطلاعات انتقال ناموفق بود. کد: ${response.status}`)
            }
            setTransferMessages((current) => ({...current, [payment.id]: 'اطلاعات انتقال بانکی ثبت شد.'}))
        } catch (requestError) {
            setTransferMessages((current) => ({...current, [payment.id]: requestError.message || 'خطا در ثبت انتقال'}))
        } finally {
            setTransferSavingId(null)
        }
    }

    if (result) {
        const completedTotal = result.createdOrders.length
        return (
            <main dir="rtl" className="min-h-screen bg-[#f3f7f1] px-4 py-10 sm:px-6">
                <section className="mx-auto max-w-2xl rounded-3xl bg-white p-6 shadow-sm sm:p-9">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-3xl">
                        {result.failedItem ? '⚠️' : '✅'}
                    </div>
                    <h1 className="mt-5 text-2xl font-extrabold text-green-900">
                        {result.failedItem ? 'بخشی از سفارش ثبت شد' : 'سفارش‌ها با موفقیت ثبت شد'}
                    </h1>
                    <p className="mt-2 leading-7 text-slate-600">
                        {completedTotal > 0
                            ? `${completedTotal} سفارش ثبت شد؛ هر محصول سفارش جداگانه دارد و پرداخت‌ها با روش انتخابی شما ثبت شده‌اند.`
                            : 'سفارشی ثبت نشد.'}
                    </p>

                    {result.createdOrders.length > 0 && (
                        <div className="mt-6 space-y-3">
                            {result.createdOrders.map(({productId, productName, order}) => (
                                <div key={order?.id || productId} className="flex items-center justify-between gap-4 rounded-xl bg-green-50 p-4">
                                    <div>
                                        <p className="font-bold">{productName}</p>
                                        <p className="mt-1 text-sm text-slate-500">
                                            شماره سفارش: {order?.orderNumber || order?.id || 'ثبت شده'}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            پرداخت: {result.payments.find((payment) => String(payment.orderId) === String(order?.id))?.paymentMethod === 'BANK_TRANSFER'
                                                ? 'انتقال بانکی'
                                                : 'پرداخت هنگام تحویل'}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            مبلغ نهایی: {formatPrice(result.payments.find((payment) => String(payment.orderId) === String(order?.id))?.amount)} افغانی
                                        </p>
                                    </div>
                                    <span className="text-sm font-bold text-green-700">ثبت شد</span>
                                </div>
                            ))}
                        </div>
                    )}
                    {result.payments.filter((payment) => payment.paymentMethod === 'BANK_TRANSFER').map((payment) => (
                        <form
                            key={payment.id}
                            onSubmit={(event) => submitTransferDetails(event, payment)}
                            className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 p-4"
                        >
                            <h3 className="font-bold text-blue-950">ثبت حواله بانکی برای سفارش {payment.orderNumber || payment.orderId}</h3>
                            <label className="mt-3 block text-sm font-semibold">
                                شماره پیگیری انتقال
                                <input
                                    required
                                    value={transferForms[payment.id]?.reference || ''}
                                    onChange={(event) => setTransferForms((current) => ({
                                        ...current,
                                        [payment.id]: {...current[payment.id], reference: event.target.value},
                                    }))}
                                    className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-3 py-2.5"
                                />
                            </label>
                            <label className="mt-3 block text-sm font-semibold">
                                لینک رسید (اختیاری)
                                <input
                                    type="url"
                                    value={transferForms[payment.id]?.receiptImage || ''}
                                    onChange={(event) => setTransferForms((current) => ({
                                        ...current,
                                        [payment.id]: {...current[payment.id], receiptImage: event.target.value},
                                    }))}
                                    className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-3 py-2.5"
                                />
                            </label>
                            {transferMessages[payment.id] && (
                                <p role={transferMessages[payment.id].includes('ثبت شد') ? 'status' : 'alert'} className="mt-2 text-sm text-blue-900">
                                    {transferMessages[payment.id]}
                                </p>
                            )}
                            <button
                                type="submit"
                                disabled={transferSavingId === payment.id || transferMessages[payment.id]?.includes('ثبت شد')}
                                className="mt-3 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50"
                            >
                                {transferSavingId === payment.id ? 'در حال ثبت...' : 'ثبت حواله'}
                            </button>
                        </form>
                    ))}

                    {result.failedItem && (
                        <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm leading-7 text-red-700">
                            سفارش «{result.failedItem.name}» ثبت نشد: {result.failureMessage}
                            کالاهای ثبت‌نشده در سبد خرید باقی مانده‌اند.
                        </p>
                    )}

                    <button
                        type="button"
                        onClick={onBack}
                        className="mt-7 w-full rounded-xl bg-green-700 px-5 py-3 font-bold text-white transition hover:bg-green-800"
                    >
                        {result.failedItem ? 'بازگشت به فروشگاه و ادامه خرید' : 'بازگشت به فروشگاه'}
                    </button>
                </section>
            </main>
        )
    }

    if (items.length === 0) {
        return (
            <main dir="rtl" className="min-h-screen bg-[#f3f7f1] px-4 py-10">
                <section className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-sm">
                    <div className="text-5xl">🧺</div>
                    <h1 className="mt-4 text-xl font-extrabold">سبد خرید خالی است</h1>
                    <button type="button" onClick={onBack} className="mt-6 rounded-xl bg-green-700 px-6 py-3 font-bold text-white">
                        بازگشت به فروشگاه
                    </button>
                </section>
            </main>
        )
    }

    return (
        <main dir="rtl" className="min-h-screen bg-[#f3f7f1] px-4 py-8 sm:px-6 sm:py-12">
            <div className="mx-auto max-w-5xl">
                <button type="button" onClick={onBack} className="mb-5 text-sm font-bold text-green-800">
                    ← بازگشت به فروشگاه
                </button>
                <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
                    <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
                        <p className="text-sm font-bold text-green-700">تکمیل خرید</p>
                        <h1 className="mt-2 text-2xl font-extrabold">اطلاعات تحویل</h1>
                        <form onSubmit={submitOrder} className="mt-7 space-y-5">
                            <div>
                                <label htmlFor="delivery-address" className="mb-2 block text-sm font-bold">آدرس تحویل</label>
                                <textarea
                                    id="delivery-address"
                                    rows={3}
                                    required
                                    value={deliveryAddress}
                                    onChange={(event) => setDeliveryAddress(event.target.value)}
                                    placeholder="ولایت، شهر، ناحیه و نشانی دقیق"
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                                />
                            </div>
                            <div>
                                <label htmlFor="buyer-note" className="mb-2 block text-sm font-bold">یادداشت برای فروشنده (اختیاری)</label>
                                <textarea
                                    id="buyer-note"
                                    rows={2}
                                    value={buyerNote}
                                    onChange={(event) => setBuyerNote(event.target.value)}
                                    placeholder="توضیحات تکمیلی درباره تحویل..."
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                                />
                            </div>

                            <fieldset>
                                <legend className="mb-2 text-sm font-bold">روش پرداخت</legend>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    {[
                                        ['CASH_ON_DELIVERY', '💵', 'پرداخت هنگام تحویل'],
                                        ['BANK_TRANSFER', '🏦', 'انتقال بانکی'],
                                    ].map(([value, icon, label]) => (
                                        <label key={value} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                                            paymentMethod === value ? 'border-green-600 bg-green-50 ring-1 ring-green-600' : 'border-slate-200'
                                        }`}>
                                            <input
                                                type="radio"
                                                name="payment-method"
                                                value={value}
                                                checked={paymentMethod === value}
                                                onChange={(event) => setPaymentMethod(event.target.value)}
                                                className="accent-green-700"
                                            />
                                            <span>{icon}</span>
                                            <span className="text-sm font-semibold">{label}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>

                            {!isAuthenticated && (
                                <div className="rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
                                    برای ثبت سفارش وارد حساب خریدار شوید.
                                    <button
                                        type="button"
                                        onClick={onRequestLogin}
                                        className="mr-2 font-bold underline"
                                    >
                                        ورود به حساب
                                    </button>
                                </div>
                            )}

                            {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}

                            <button
                                type="submit"
                                disabled={loading || !isAuthenticated}
                                className="w-full rounded-xl bg-green-700 px-5 py-3.5 font-bold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {loading ? 'در حال ثبت سفارش‌ها...' : 'ثبت سفارش'}
                            </button>
                        </form>
                    </section>

                    <aside className="h-fit rounded-3xl bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-extrabold">خلاصه سفارش</h2>
                        <div className="mt-5 space-y-4">
                            {items.map((item) => (
                                <div key={item.id} className="flex justify-between gap-4 text-sm">
                                    <div>
                                        <p className="font-bold">{item.name}</p>
                                        <p className="mt-1 text-slate-500">{item.quantity} کیلوگرام</p>
                                    </div>
                                    <p className="shrink-0 font-bold text-green-800">
                                        {formatPrice(Number(item.basePrice) * item.quantity)} افغانی
                                    </p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-5 border-t border-slate-100 pt-4">
                            <div className="flex justify-between font-extrabold">
                                <span>جمع تخمینی کالاها</span>
                                <span className="text-green-800">{formatPrice(total)} افغانی</span>
                            </div>
                            <p className="mt-2 text-xs leading-5 text-slate-500">
                                هزینه ارسال و مبلغ نهایی بر اساس اطلاعات سرور و فروشنده محاسبه می‌شود.
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    )
}
