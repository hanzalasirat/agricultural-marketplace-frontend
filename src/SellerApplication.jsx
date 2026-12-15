import {useEffect, useState} from 'react'

const STATUS_LABELS = {
    PENDING: 'در انتظار بررسی',
    APPROVED: 'تأیید شده',
    REJECTED: 'رد شده',
}

export default function SellerApplication({onBack}) {
    const [requests, setRequests] = useState([])
    const [documentPath, setDocumentPath] = useState('')
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        const controller = new AbortController()
        async function loadRequests() {
            try {
                const response = await fetch('/api/seller-verifications/my-requests', {
                    signal: controller.signal,
                    headers: {Authorization: `Bearer ${sessionStorage.getItem('authToken')}`},
                })
                if (!response.ok) {
                    throw new Error(`دریافت درخواست‌ها ناموفق بود. کد: ${response.status}`)
                }
                const data = await response.json()
                setRequests(Array.isArray(data) ? data : [])
            } catch (requestError) {
                if (requestError.name !== 'AbortError') {
                    setError(requestError.message || 'خطا در دریافت درخواست‌ها')
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }
        loadRequests()
        return () => controller.abort()
    }, [])

    async function submitRequest(event) {
        event.preventDefault()
        setSubmitting(true)
        setError('')
        try {
            const response = await fetch('/api/seller-verifications', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${sessionStorage.getItem('authToken')}`,
                },
                body: JSON.stringify({documentPath: documentPath.trim() || null}),
            })
            if (!response.ok) {
                let message = ''
                try {
                    const data = await response.json()
                    message = data.message || data.detail || ''
                } catch {
                    message = ''
                }
                throw new Error(message || `ثبت درخواست ناموفق بود. کد: ${response.status}`)
            }
            const data = await response.json()
            setRequests((current) => [data, ...current])
            setDocumentPath('')
        } catch (requestError) {
            setError(requestError.message || 'خطا در ثبت درخواست')
        } finally {
            setSubmitting(false)
        }
    }

    const hasPending = requests.some((request) => request.status === 'PENDING')
    const hasApproved = requests.some((request) => request.status === 'APPROVED')

    return (
        <main dir="rtl" className="min-h-screen bg-[#f3f7f1] px-4 py-8 sm:px-6">
            <section className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-sm sm:p-9">
                <button type="button" onClick={onBack} className="text-sm font-bold text-green-700">← بازگشت به داشبورد</button>
                <div className="mt-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-3xl">🚜</div>
                <h1 className="mt-4 text-2xl font-extrabold">درخواست حساب فروشنده</h1>
                <p className="mt-2 leading-7 text-slate-600">
                    درخواست شما برای بررسی به مدیر بازار فرستاده می‌شود. پس از تأیید، امکان ثبت و مدیریت محصولات فعال خواهد شد.
                </p>

                {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
                {loading && <p className="mt-5 text-sm text-slate-500">در حال دریافت وضعیت درخواست‌ها...</p>}

                {requests.length > 0 && (
                    <section className="mt-6">
                        <h2 className="font-bold">وضعیت درخواست‌ها</h2>
                        <div className="mt-3 space-y-3">
                            {requests.map((request) => (
                                <article key={request.id} className="rounded-xl border border-slate-100 p-4">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-sm text-slate-500">درخواست #{request.id}</span>
                                        <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                                            request.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                                            request.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                                            'bg-amber-100 text-amber-900'
                                        }`}>
                                            {STATUS_LABELS[request.status] || request.status}
                                        </span>
                                    </div>
                                    {request.reviewNote && <p className="mt-3 text-sm text-slate-600">{request.reviewNote}</p>}
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                {!hasApproved && !hasPending && !loading && (
                    <form onSubmit={submitRequest} className="mt-7 border-t border-slate-100 pt-6">
                        <label className="block text-sm font-semibold">
                            لینک سند یا توضیحات تکمیلی (اختیاری)
                            <input
                                type="url"
                                maxLength={500}
                                value={documentPath}
                                onChange={(event) => setDocumentPath(event.target.value)}
                                placeholder="https://..."
                                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
                                dir="ltr"
                            />
                        </label>
                        <button type="submit" disabled={submitting} className="mt-5 rounded-xl bg-green-700 px-6 py-3 font-bold text-white disabled:opacity-50">
                            {submitting ? 'در حال ارسال...' : 'ارسال درخواست'}
                        </button>
                    </form>
                )}
            </section>
        </main>
    )
}
