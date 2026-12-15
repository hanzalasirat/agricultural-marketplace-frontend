import {useEffect, useMemo, useState} from 'react'

function formatDate(value) {
    if (!value) return ''
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('fa-AF')
}

export default function ProductReviews({productId, token, roles = []}) {
    const [reviews, setReviews] = useState([])
    const [orders, setOrders] = useState([])
    const [myReviews, setMyReviews] = useState([])
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [rating, setRating] = useState(5)
    const [comment, setComment] = useState('')
    const [orderId, setOrderId] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    useEffect(() => {
        const controller = new AbortController()
        async function loadReviews() {
            setLoading(true)
            setError('')
            try {
                const publicResponse = await fetch(`/api/reviews/products/${productId}`, {
                    signal: controller.signal,
                })
                if (!publicResponse.ok) {
                    throw new Error(`دریافت دیدگاه‌ها ناموفق بود. کد: ${publicResponse.status}`)
                }
                const publicData = await publicResponse.json()
                setReviews(Array.isArray(publicData) ? publicData : [])

                if (token && roles.includes('BUYER')) {
                    const headers = {Authorization: `Bearer ${token}`}
                    const [ordersResponse, mineResponse] = await Promise.all([
                        fetch('/api/buyer/orders', {signal: controller.signal, headers}),
                        fetch('/api/reviews/mine', {signal: controller.signal, headers}),
                    ])
                    if (!ordersResponse.ok) {
                        throw new Error(`دریافت سفارش‌ها ناموفق بود. کد: ${ordersResponse.status}`)
                    }
                    if (!mineResponse.ok) {
                        throw new Error(`دریافت دیدگاه‌های شما ناموفق بود. کد: ${mineResponse.status}`)
                    }
                    const orderData = await ordersResponse.json()
                    const mineData = await mineResponse.json()
                    setOrders(Array.isArray(orderData) ? orderData : [])
                    setMyReviews(Array.isArray(mineData) ? mineData : [])
                } else {
                    setOrders([])
                    setMyReviews([])
                }
            } catch (requestError) {
                if (requestError.name !== 'AbortError') {
                    setError(requestError.message || 'خطا در دریافت دیدگاه‌ها')
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }
        loadReviews()
        return () => controller.abort()
    }, [productId, roles, token])

    const eligibleOrders = useMemo(() => orders.filter((order) =>
        String(order.status).toUpperCase() === 'DELIVERED' &&
        order.items?.some((item) => String(item.productId) === String(productId)) &&
        !myReviews.some((review) =>
            String(review.orderId) === String(order.id) &&
            String(review.productId) === String(productId)
        )
    ), [myReviews, orders, productId])

    async function submitReview(event) {
        event.preventDefault()
        if (submitting) return
        if (!orderId) {
            setError('برای ثبت دیدگاه، سفارش تحویل‌شده را انتخاب کنید.')
            return
        }
        setSubmitting(true)
        setError('')
        setSuccess('')
        try {
            const response = await fetch('/api/reviews', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    orderId: Number(orderId),
                    productId: Number(productId),
                    rating,
                    comment: comment.trim() || null,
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
                throw new Error(message || `ثبت دیدگاه ناموفق بود. کد: ${response.status}`)
            }
            const savedReview = await response.json()
            setMyReviews((current) => [...current, savedReview])
            setComment('')
            setOrderId('')
            setSuccess('دیدگاه شما ثبت شد و پس از بررسی نمایش داده می‌شود.')
        } catch (requestError) {
            setError(requestError.message || 'خطا در ثبت دیدگاه')
        } finally {
            setSubmitting(false)
        }
    }

    const average = reviews.length
        ? reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / reviews.length
        : 0

    return (
        <section className="mt-7 border-t border-slate-100 pt-6">
            <div className="flex items-end justify-between gap-3">
                <div>
                    <h3 className="text-lg font-extrabold">دیدگاه خریداران</h3>
                    <p className="mt-1 text-sm text-slate-500">
                        {reviews.length ? `★ ${average.toLocaleString('fa-AF', {maximumFractionDigits: 1})} از ۵ · ${reviews.length} دیدگاه` : 'هنوز دیدگاهی برای این محصول ثبت نشده است.'}
                    </p>
                </div>
            </div>
            {loading && <p className="mt-4 text-sm text-slate-500">در حال دریافت دیدگاه‌ها...</p>}
            {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            {success && <p role="status" className="mt-4 rounded-xl bg-green-50 p-3 text-sm text-green-800">{success}</p>}

            {!loading && reviews.length > 0 && (
                <div className="mt-4 max-h-56 space-y-3 overflow-y-auto">
                    {reviews.map((review) => (
                        <article key={review.id} className="rounded-xl bg-slate-50 p-4">
                            <div className="flex items-center justify-between gap-3">
                                <span className="font-bold">{review.reviewerName || 'خریدار'}</span>
                                <span className="text-sm font-bold text-amber-600">{'★'.repeat(Number(review.rating) || 0)}</span>
                            </div>
                            {review.comment && <p className="mt-2 text-sm leading-6 text-slate-600">{review.comment}</p>}
                            <p className="mt-2 text-xs text-slate-400">{formatDate(review.createdAt)}</p>
                        </article>
                    ))}
                </div>
            )}

            {token && eligibleOrders.length > 0 && (
                <form onSubmit={submitReview} className="mt-5 rounded-2xl bg-green-50 p-4">
                    <h4 className="font-bold">تجربه خریدتان را بنویسید</h4>
                    <label className="mt-3 block text-sm font-semibold">
                        سفارش تحویل‌شده
                        <select
                            required
                            value={orderId}
                            onChange={(event) => setOrderId(event.target.value)}
                            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5"
                        >
                            <option value="">انتخاب سفارش</option>
                            {eligibleOrders.map((order) => (
                                <option key={order.id} value={order.id}>
                                    {order.orderNumber || `سفارش ${order.id}`} · {formatDate(order.createdAt)}
                                </option>
                            ))}
                        </select>
                    </label>
                    <fieldset className="mt-4">
                        <legend className="text-sm font-semibold">امتیاز شما</legend>
                        <div className="mt-2 flex gap-1" dir="ltr">
                            {[1, 2, 3, 4, 5].map((value) => (
                                <button
                                    type="button"
                                    key={value}
                                    onClick={() => setRating(value)}
                                    aria-label={`${value} از ۵`}
                                    className={`text-2xl ${value <= rating ? 'text-amber-500' : 'text-slate-300'}`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </fieldset>
                    <textarea
                        rows={3}
                        maxLength={2000}
                        value={comment}
                        onChange={(event) => setComment(event.target.value)}
                        placeholder="توضیحات شما (اختیاری)"
                        className="mt-3 w-full rounded-xl border border-slate-200 px-3 py-2.5"
                    />
                    <button type="submit" disabled={submitting} className="mt-3 rounded-xl bg-green-700 px-5 py-2.5 font-bold text-white disabled:opacity-50">
                        {submitting ? 'در حال ثبت...' : 'ثبت دیدگاه'}
                    </button>
                </form>
            )}
            {token && eligibleOrders.length === 0 && orders.some((order) =>
                String(order.status).toUpperCase() === 'DELIVERED' &&
                order.items?.some((item) => String(item.productId) === String(productId))
            ) && (
                <p className="mt-4 text-xs text-slate-500">برای هر سفارش تحویل‌شده فقط یک دیدگاه می‌توانید ثبت کنید.</p>
            )}
            {(!token || !roles.includes('BUYER')) && !loading && <p className="mt-4 text-xs text-slate-500">برای ثبت دیدگاه، وارد حساب خریدار شوید.</p>}
        </section>
    )
}
