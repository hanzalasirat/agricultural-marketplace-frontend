import {useEffect, useState} from 'react'

function formatDate(value) {
    if (!value) return ''
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString('fa-AF')
}

export default function NotificationCenter({token}) {
    const [open, setOpen] = useState(false)
    const [notifications, setNotifications] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [refresh, setRefresh] = useState(0)

    useEffect(() => {
        const controller = new AbortController()
        async function loadNotifications() {
            setLoading(true)
            setError('')
            try {
                const response = await fetch('/api/notifications', {
                    signal: controller.signal,
                    headers: {Authorization: `Bearer ${token}`},
                })
                if (!response.ok) {
                    throw new Error(`دریافت اعلان‌ها ناموفق بود. کد: ${response.status}`)
                }
                const data = await response.json()
                setNotifications(Array.isArray(data) ? data : [])
            } catch (requestError) {
                if (requestError.name !== 'AbortError') {
                    setError(requestError.message || 'خطا در دریافت اعلان‌ها')
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }
        loadNotifications()
        return () => controller.abort()
    }, [refresh, token])

    async function markAsRead(notification) {
        if (notification.read) return
        setError('')
        try {
            const response = await fetch(`/api/notifications/${notification.id}/read`, {
                method: 'PUT',
                headers: {Authorization: `Bearer ${token}`},
            })
            if (!response.ok) {
                throw new Error(`بروزرسانی اعلان ناموفق بود. کد: ${response.status}`)
            }
            const updated = await response.json()
            setNotifications((current) => current.map((item) =>
                item.id === notification.id ? {...item, ...updated, read: true} : item
            ))
        } catch (requestError) {
            setError(requestError.message || 'خطا در بروزرسانی اعلان')
        }
    }

    const unreadCount = notifications.filter((item) => !item.read).length

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen((current) => !current)}
                aria-expanded={open}
                aria-label={`اعلان‌ها، ${unreadCount} خوانده‌نشده`}
                className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-green-100 bg-white text-lg transition hover:bg-green-50"
            >
                🔔
                {unreadCount > 0 && (
                    <span className="absolute -left-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">
                        {unreadCount}
                    </span>
                )}
            </button>
            {open && (
                <section className="absolute left-0 top-14 z-50 w-[min(90vw,380px)] overflow-hidden rounded-2xl border border-green-100 bg-white text-right shadow-xl">
                    <header className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
                        <h2 className="font-extrabold">اعلان‌ها</h2>
                        <button type="button" onClick={() => setOpen(false)} aria-label="بستن" className="text-slate-500">✕</button>
                    </header>
                    <div className="max-h-[65vh] overflow-y-auto p-3">
                        {loading && <p className="p-4 text-sm text-slate-500">در حال دریافت اعلان‌ها...</p>}
                        {error && <p role="alert" className="m-2 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                        {error && (
                            <button
                                type="button"
                                onClick={() => setRefresh((current) => current + 1)}
                                className="m-2 text-sm font-bold text-red-700"
                            >
                                تلاش دوباره
                            </button>
                        )}
                        {!loading && !error && notifications.length === 0 && (
                            <p className="p-5 text-center text-sm text-slate-500">اعلانی ندارید.</p>
                        )}
                        <div className="space-y-2">
                            {notifications.map((notification) => (
                                <button
                                    type="button"
                                    key={notification.id}
                                    onClick={() => markAsRead(notification)}
                                    className={`w-full rounded-xl p-4 text-right transition ${
                                        notification.read ? 'bg-white hover:bg-slate-50' : 'bg-green-50 hover:bg-green-100'
                                    }`}
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="font-bold">{notification.title}</span>
                                        {!notification.read && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-green-700" />}
                                    </div>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{notification.message}</p>
                                    <p className="mt-2 text-xs text-slate-400">{formatDate(notification.createdAt)}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    )
}
