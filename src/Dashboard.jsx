import {useState} from 'react'
import Auctions from './Auctions'
import MyBids from './MyBids'
import MyOrders from './MyOrders'
import SellerProducts from './SellerProducts'
import SellerApplication from './SellerApplication'
import NotificationCenter from './NotificationCenter'

export default function Dashboard({onBack, onLogout, roles = [], rolesError = '', token}) {
    const [section, setSection] = useState('dashboard')
    if (section === 'seller-products') {
        return <SellerProducts onBack={() => setSection('dashboard')} />
    }
    if (section === 'seller-application') {
        return <SellerApplication onBack={() => setSection('dashboard')} />
    }
    if (section === 'my-orders') {
        return (
            <MyOrders
                onBack={() => setSection('dashboard')}
            />
        )
    }
    if (section === 'auctions') {
        return (
            <Auctions
                onBack={() => setSection('dashboard')}
            />
        )
    }

    if (section === 'my-bids') {
        return (
            <MyBids
                onBack={() => setSection('dashboard')}
            />
        )
    }

    return (
        <div dir="rtl" className="min-h-screen bg-[#f3f7f1] p-4 sm:p-6">
            <div className="mx-auto max-w-6xl">
                <header className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-green-100 bg-white px-5 py-4 shadow-sm">
                    <h1 className="text-xl font-extrabold text-green-800 sm:text-2xl">
                        🌿 حساب کاربری
                    </h1>

                    <div className="flex flex-wrap gap-3">
                        {token && <NotificationCenter token={token} />}
                        <button
                            type="button"
                            onClick={onBack}
                            className="rounded-xl bg-white px-5 py-2 text-green-800 shadow-sm"
                        >
                            صفحه اصلی
                        </button>

                        <button
                            type="button"
                            onClick={onLogout}
                            className="rounded-xl bg-red-600 px-5 py-2 text-white"
                        >
                            خروج از حساب
                        </button>
                    </div>
                </header>

                <section className="mb-6 grid gap-4 overflow-hidden rounded-3xl bg-gradient-to-l from-green-950 via-green-800 to-green-700 p-6 text-white sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
                    <div>
                        <p className="text-sm text-green-100">مرکز مدیریت حساب</p>
                        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">خوش آمدید</h2>
                        <p className="mt-3 max-w-xl text-sm leading-7 text-green-100">
                            سفارش‌ها، پیشنهادهای مزایده و فعالیت‌های خرید را از یک صفحه مدیریت کنید.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onBack}
                        className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-green-950 transition hover:bg-amber-300"
                    >
                        فروشگاه را ببینید
                    </button>
                </section>

                <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                        ['🛒', 'سفارش‌ها', 'مدیریت خرید'],
                        ['💰', 'پیشنهادها', 'مزایده‌ها'],
                        ['🏷️', 'مزایده فعال', 'مشاهده بازار'],
                        ['🌿', 'وضعیت حساب', 'فعال'],
                    ].map(([icon, title, subtitle]) => (
                        <div key={title} className="rounded-2xl border border-green-100 bg-white p-4 shadow-sm">
                            <div className="text-2xl">{icon}</div>
                            <p className="mt-3 text-xs text-slate-500">{subtitle}</p>
                            <p className="mt-1 font-bold text-green-900">{title}</p>
                        </div>
                    ))}
                </section>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    <button
                        type="button"
                        onClick={() => setSection('my-orders')}
                        className="rounded-2xl bg-white p-7 text-right shadow-sm transition hover:-translate-y-1 hover:bg-green-50 hover:shadow-md"
                    >
                        <div className="text-4xl">🛒</div>
                        <h2 className="mt-4 text-lg font-bold">
                            سفارش‌های من
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            مشاهده سفارش‌ها و پیگیری وضعیت خریدها
                        </p>
                        <p className="mt-4 font-semibold text-green-700">
                            مشاهده سفارش‌ها ←
                        </p>
                    </button>

                    {roles.includes('SELLER') && (
                        <button
                            type="button"
                            onClick={() => setSection('seller-products')}
                            className="rounded-2xl bg-white p-7 text-right shadow-sm transition hover:-translate-y-1 hover:bg-green-50 hover:shadow-md"
                        >
                            <div className="text-4xl">🚜</div>
                            <h2 className="mt-4 text-lg font-bold">محصولات من</h2>
                            <p className="mt-2 text-sm text-slate-500">ثبت، ویرایش و مدیریت کالاهای فروشگاه</p>
                            <p className="mt-4 font-semibold text-green-700">مدیریت محصولات ←</p>
                        </button>
                    )}
                    {!roles.includes('SELLER') && (
                        <button
                            type="button"
                            onClick={() => setSection('seller-application')}
                            className="rounded-2xl bg-white p-7 text-right shadow-sm transition hover:-translate-y-1 hover:bg-green-50 hover:shadow-md"
                        >
                            <div className="text-4xl">🌱</div>
                            <h2 className="mt-4 text-lg font-bold">فروشنده شوید</h2>
                            <p className="mt-2 text-sm text-slate-500">درخواست فعال‌سازی حساب فروشنده</p>
                            <p className="mt-4 font-semibold text-green-700">ثبت درخواست ←</p>
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={() => setSection('auctions')}
                        className="rounded-2xl bg-white p-7 text-right shadow-sm transition hover:bg-green-100"
                    >
                        <div className="text-4xl">🏷️</div>
                        <h2 className="mt-4 text-lg font-bold">
                            مزایده‌ها
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            مشاهده مزایده‌های محصولات زراعتی
                        </p>
                        <p className="mt-4 font-semibold text-green-700">
                            مشاهده مزایده‌ها ←
                        </p>
                    </button>

                    <button
                        type="button"
                        onClick={() => setSection('my-bids')}
                        className="rounded-2xl bg-white p-7 text-right shadow-sm transition hover:bg-green-100"
                    >
                        <div className="text-4xl">💰</div>
                        <h2 className="mt-4 text-lg font-bold">
                            پیشنهادهای من
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            مشاهده پیشنهادهای ثبت‌شده در مزایده‌ها
                        </p>
                        <p className="mt-4 font-semibold text-green-700">
                            مشاهده پیشنهادها ←
                        </p>
                    </button>
                </div>
                {rolesError && (
                    <p role="alert" className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
                        {rolesError}
                    </p>
                )}
            </div>
        </div>
    )
}
