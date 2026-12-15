import {useEffect, useState} from 'react'

const ORDER_STAGES = [
    {key: 'PENDING', label: 'ثبت سفارش'},
    {key: 'CONFIRMED', label: 'تأیید فروشنده'},
    {key: 'PROCESSING', label: 'آماده‌سازی'},
    {key: 'SHIPPED', label: 'ارسال شده'},
    {key: 'DELIVERED', label: 'تحویل شده'},
]

const ORDER_STATUS_LABELS = {
    PENDING: 'در انتظار تأیید',
    CONFIRMED: 'تأیید شده',
    PROCESSING: 'در حال آماده‌سازی',
    SHIPPED: 'ارسال شده',
    DELIVERED: 'تحویل شده',
    COMPLETED: 'تکمیل شده',
    CANCELLED: 'لغو شده',
    REJECTED: 'رد شده',
}

function OrderProgress({status}) {
    const normalizedStatus = String(status || '').toUpperCase()
    const currentStage = ORDER_STAGES.findIndex((stage) => stage.key === normalizedStatus)
    const isCancelled = ['CANCELLED', 'REJECTED'].includes(normalizedStatus)

    if (currentStage < 0 && !isCancelled && normalizedStatus !== 'COMPLETED') return null

    return (
        <div className="mt-5 rounded-xl bg-slate-50 p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-sm font-bold">رهگیری سفارش</span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                    isCancelled ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-800'
                }`}>
                    {ORDER_STATUS_LABELS[normalizedStatus] || status}
                </span>
            </div>
            {isCancelled ? (
                <p className="text-sm text-red-700">این سفارش در جریان تحویل نیست.</p>
            ) : (
                <ol className="grid grid-cols-5 gap-1">
                    {ORDER_STAGES.map((stage, index) => {
                        const complete = normalizedStatus === 'COMPLETED' || index <= currentStage
                        return (
                            <li key={stage.key} className="text-center">
                                <span className={`mx-auto flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                                    complete ? 'bg-green-700 text-white' : 'bg-slate-200 text-slate-500'
                                }`}>
                                    {complete ? '✓' : index + 1}
                                </span>
                                <span className={`mt-2 block text-[10px] leading-4 sm:text-xs ${
                                    complete ? 'font-bold text-green-800' : 'text-slate-500'
                                }`}>
                                    {stage.label}
                                </span>
                            </li>
                        )
                    })}
                </ol>
            )}
        </div>
    )
}

export default function MyOrders({onBack}) {
    const [orders, setOrders] = useState([])
    const [selectedOrder, setSelectedOrder] = useState(null)
    const [loading, setLoading] = useState(true)
    const [detailsLoadingId, setDetailsLoadingId] = useState(null)
    const [cancellingId, setCancellingId] = useState(null)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    useEffect(() => {
        const controller = new AbortController()

        async function loadOrders() {
            try {
                const token = sessionStorage.getItem('authToken')

                if (!token) {
                    throw new Error('ابتدا وارد حساب خریدار شوید.')
                }

                const response = await fetch('/api/buyer/orders', {
                    signal: controller.signal,
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                })

                if (response.status === 401) {
                    throw new Error(
                        'نشست ورود معتبر نیست. لطفاً دوباره وارد شوید.'
                    )
                }

                if (response.status === 403) {
                    throw new Error(
                        'این بخش فقط برای حساب خریدار مجاز است.'
                    )
                }

                if (!response.ok) {
                    throw new Error(
                        `دریافت سفارش‌ها ناموفق بود. کد: ${response.status}`
                    )
                }

                const data = await response.json()
                setOrders(Array.isArray(data) ? data : [])
                setError('')
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(
                        err.message || 'خطا در دریافت سفارش‌ها'
                    )
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        loadOrders()
        return () => controller.abort()
    }, [])

    function formatAmount(value, currency = 'AFN') {
        if (value == null) return 'نامشخص'

        const number = Number(value)

        if (!Number.isFinite(number)) {
            return 'نامشخص'
        }

        return `${number.toLocaleString('fa-AF')} ${currency || 'AFN'}`
    }

    function formatDate(value) {
        if (!value) return 'نامشخص'

        const date = new Date(value)

        return Number.isNaN(date.getTime())
            ? value
            : date.toLocaleString('fa-AF')
    }

    async function viewOrder(id) {
        const token = sessionStorage.getItem('authToken')

        if (!token) {
            setError('ابتدا وارد حساب شوید.')
            return
        }

        setDetailsLoadingId(id)
        setError('')
        setSuccess('')

        try {
            const response = await fetch(
                `/api/buyer/orders/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )

            if (!response.ok) {
                throw new Error(
                    `دریافت جزئیات سفارش ناموفق بود. کد: ${response.status}`
                )
            }

            const data = await response.json()
            setSelectedOrder(data)
        } catch (err) {
            setError(
                err.message || 'خطا در دریافت جزئیات سفارش'
            )
        } finally {
            setDetailsLoadingId(null)
        }
    }

    async function cancelOrder(order) {
        if (cancellingId !== null) return

        const confirmed = window.confirm(
            `آیا مطمئن هستید که می‌خواهید سفارش ${
                order.orderNumber || order.id
            } را لغو کنید؟`
        )

        if (!confirmed) return

        setError('')
        setSuccess('')

        const token = sessionStorage.getItem('authToken')

        if (!token) {
            setError('ابتدا دوباره وارد حساب شوید.')
            return
        }

        setCancellingId(order.id)

        try {
            const response = await fetch(
                `/api/buyer/orders/${order.id}/cancel`,
                {
                    method: 'PUT',
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )

            if (!response.ok) {
                let serverMessage = ''

                try {
                    const data = await response.json()

                    serverMessage =
                        data.message ||
                        data.detail ||
                        ''
                } catch {
                    // پاسخ سرور ممکن است JSON نباشد.
                }

                if (response.status === 401) {
                    throw new Error(
                        'نشست ورود معتبر نیست. لطفاً دوباره وارد شوید.'
                    )
                }

                if (response.status === 403) {
                    throw new Error(
                        'اجازه لغو این سفارش را ندارید.'
                    )
                }

                if (response.status === 409) {
                    throw new Error(
                        serverMessage ||
                        'این سفارش در وضعیت فعلی قابل لغو نیست.'
                    )
                }

                throw new Error(
                    serverMessage ||
                    `لغو سفارش ناموفق بود. کد: ${response.status}`
                )
            }

            const updatedOrder = await response.json()

            setOrders(previous =>
                previous.map(item =>
                    item.id === order.id ? updatedOrder : item
                )
            )

            setSelectedOrder(previous =>
                previous?.id === order.id
                    ? updatedOrder
                    : previous
            )

            setSuccess('سفارش با موفقیت لغو شد.')
        } catch (err) {
            setError(
                err.message || 'خطا در لغو سفارش'
            )
        } finally {
            setCancellingId(null)
        }
    }

    // وضعیت‌های قابل لغو را در نهایت Backend تعیین می‌کند.
    // دکمه را برای سفارش‌هایی که قبلاً لغو نشده‌اند
    // نمایش می‌دهیم تا وضعیت‌های متفاوت پروژه نیز پشتیبانی شوند.
    function canShowCancel(order) {
        return String(order.status || '').toUpperCase() === 'PENDING'
    }

    const errorMessage = error && (
        <p
            role="alert"
            className="mb-5 rounded-xl bg-red-50 p-4 text-red-700"
        >
            {error}
        </p>
    )

    const successMessage = success && (
        <p
            role="status"
            className="mb-5 rounded-xl bg-green-100 p-4 text-green-800"
        >
            {success}
        </p>
    )

    if (selectedOrder) {
        return (
            <div
                dir="rtl"
                className="min-h-screen bg-green-50 px-5 py-10"
            >
                <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm">
                    <h1 className="text-2xl font-extrabold text-green-800">
                        📦 جزئیات سفارش{' '}
                        {selectedOrder.orderNumber || selectedOrder.id}
                    </h1>

                    <div className="mt-6 space-y-4 text-slate-700">
                        <p>
                            وضعیت سفارش:{' '}
                            {ORDER_STATUS_LABELS[String(selectedOrder.status || '').toUpperCase()] || selectedOrder.status || 'نامشخص'}
                        </p>

                        <p>
                            نوع سفارش:{' '}
                            {selectedOrder.orderType ?? 'نامشخص'}
                        </p>

                        <p>
                            تاریخ ثبت:{' '}
                            {formatDate(selectedOrder.createdAt)}
                        </p>

                        <p>
                            مبلغ محصولات:{' '}
                            {formatAmount(
                                selectedOrder.subtotal,
                                selectedOrder.currency
                            )}
                        </p>

                        <p>
                            هزینه ارسال:{' '}
                            {formatAmount(
                                selectedOrder.deliveryFee,
                                selectedOrder.currency
                            )}
                        </p>

                        <p>
                            تخفیف:{' '}
                            {formatAmount(
                                selectedOrder.discountAmount,
                                selectedOrder.currency
                            )}
                        </p>

                        <p className="text-lg font-bold text-green-800">
                            مبلغ کل:{' '}
                            {formatAmount(
                                selectedOrder.totalAmount,
                                selectedOrder.currency
                            )}
                        </p>

                        <p>
                            آدرس تحویل:{' '}
                            {selectedOrder.deliveryAddress || 'ثبت نشده'}
                        </p>

                        {selectedOrder.buyerNote && (
                            <p>
                                یادداشت خریدار:{' '}
                                {selectedOrder.buyerNote}
                            </p>
                        )}
                    </div>

                    <OrderProgress status={selectedOrder.status} />

                    <div className="mt-8">
                        <h2 className="mb-4 text-xl font-bold">
                            محصولات سفارش
                        </h2>

                        {selectedOrder.items?.length ? (
                            <div className="space-y-3">
                                {selectedOrder.items.map((item, index) => (
                                    <div
                                        key={item.id ?? index}
                                        className="rounded-xl border border-green-100 p-4"
                                    >
                                        <p className="font-semibold">
                                            محصول شماره{' '}
                                            {item.productId ?? 'نامشخص'}
                                        </p>

                                        <p className="mt-2 text-sm text-slate-600">
                                            مقدار:{' '}
                                            {item.quantity ?? 'نامشخص'}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-slate-500">
                                محصولی در این سفارش ثبت نشده است.
                            </p>
                        )}
                    </div>

                    <div className="mt-6">
                        {errorMessage}
                        {successMessage}
                    </div>

                    {canShowCancel(selectedOrder) && (
                        <button
                            type="button"
                            onClick={() => cancelOrder(selectedOrder)}
                            disabled={cancellingId !== null}
                            className="mt-4 w-full rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                        >
                            {cancellingId === selectedOrder.id
                                ? 'در حال لغو سفارش...'
                                : 'لغو سفارش'}
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={() => {
                            setSelectedOrder(null)
                            setError('')
                            setSuccess('')
                        }}
                        className="mt-4 rounded-xl bg-green-700 px-6 py-3 text-white hover:bg-green-800"
                    >
                        بازگشت به سفارش‌ها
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
                <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <h1 className="text-2xl font-extrabold text-green-800">
                        🛒 سفارش‌های من
                    </h1>

                    <button
                        type="button"
                        onClick={onBack}
                        className="rounded-xl bg-white px-5 py-2 text-green-800 shadow-sm hover:bg-green-100"
                    >
                        بازگشت به داشبورد
                    </button>
                </header>

                {errorMessage}
                {successMessage}

                {loading && (
                    <p>در حال دریافت سفارش‌ها...</p>
                )}

                {!loading && !error && orders.length === 0 && (
                    <p className="rounded-xl bg-white p-6">
                        هنوز سفارشی ثبت نکرده‌اید.
                    </p>
                )}

                <div className="grid gap-5 md:grid-cols-2">
                    {orders.map(order => (
                        <article
                            key={order.id}
                            className="rounded-2xl bg-white p-6 shadow-sm"
                        >
                            <h2 className="text-lg font-bold">
                                سفارش{' '}
                                {order.orderNumber || order.id}
                            </h2>

                            <p className="mt-3 text-slate-600">
                                وضعیت:{' '}
                                {ORDER_STATUS_LABELS[String(order.status || '').toUpperCase()] || order.status || 'نامشخص'}
                            </p>

                            <p className="mt-2 text-slate-600">
                                تاریخ:{' '}
                                {formatDate(order.createdAt)}
                            </p>

                            <p className="mt-2 text-slate-600">
                                تعداد اقلام:{' '}
                                {order.items?.length ?? 0}
                            </p>

                            <p className="mt-2 font-bold text-green-800">
                                مبلغ کل:{' '}
                                {formatAmount(
                                    order.totalAmount,
                                    order.currency
                                )}
                            </p>

                            <OrderProgress status={order.status} />

                            <button
                                type="button"
                                onClick={() => viewOrder(order.id)}
                                disabled={
                                    detailsLoadingId !== null ||
                                    cancellingId !== null
                                }
                                className="mt-5 w-full rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
                            >
                                {detailsLoadingId === order.id
                                    ? 'در حال دریافت...'
                                    : 'مشاهده جزئیات سفارش'}
                            </button>

                            {canShowCancel(order) && (
                                <button
                                    type="button"
                                    onClick={() => cancelOrder(order)}
                                    disabled={cancellingId !== null}
                                    className="mt-3 w-full rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                                >
                                    {cancellingId === order.id
                                        ? 'در حال لغو سفارش...'
                                        : 'لغو سفارش'}
                                </button>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </div>
    )
}
