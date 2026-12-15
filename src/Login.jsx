import {useState} from 'react'

export default function Login({onLogin, onBack}) {
    const [isRegister, setIsRegister] = useState(false)
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    async function handleSubmit(event) {
        event.preventDefault()
        setError('')
        if (isRegister && !email.trim() && !phone.trim()) {
            setError('برای ثبت‌نام ایمیل یا شماره تماس وارد کنید.')
            return
        }
        setLoading(true)

        try {
            const response = await fetch(isRegister ? '/api/auth/register' : '/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(isRegister
                    ? {
                        fullName: fullName.trim(),
                        email: email.trim() || null,
                        phone: phone.trim() || null,
                        password,
                        preferredLanguage: 'fa-AF',
                    }
                    : {identifier: email.trim(), password}),
            })

            if (!response.ok) {
                let message = ''
                try {
                    const data = await response.json()
                    message = data.message || data.detail || ''
                } catch {
                    message = ''
                }
                throw new Error(message || (isRegister ? 'ثبت‌نام ناموفق بود.' : 'ایمیل یا رمز عبور نادرست است.'))
            }

            const data = await response.json()

            if (!data.token && !data.accessToken) {
                throw new Error('توکن ورود از سرور دریافت نشد.')
            }

            onLogin(data.token || data.accessToken, data.roles || [])
        } catch (err) {
            setError(err.message || 'خطا در ارتباط با سرور')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div dir="rtl" className="flex min-h-screen items-center justify-center bg-green-50 px-4">
            <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg">
                <h1 className="text-center text-2xl font-extrabold text-green-800">
                    {isRegister ? 'ساخت حساب در بازار زراعتی' : 'ورود به بازار زراعتی'}
                </h1>

                <p className="mt-3 text-center text-sm text-slate-500">
                    {isRegister
                        ? 'با ایجاد حساب خریدار می‌توانید سفارش و مزایده ثبت کنید.'
                        : 'برای مدیریت سفارش‌ها و محصولات وارد حساب خود شوید.'}
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    {isRegister && (
                        <div>
                            <label className="mb-2 block text-sm font-semibold">نام کامل</label>
                            <input
                                type="text"
                                value={fullName}
                                onChange={(event) => setFullName(event.target.value)}
                                required
                                autoComplete="name"
                                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-green-600"
                                placeholder="نام و نام خانوادگی"
                            />
                        </div>
                    )}
                    <div>
                        <label className="mb-2 block text-sm font-semibold">
                            {isRegister ? 'ایمیل (اختیاری)' : 'ایمیل یا شماره تماس'}
                        </label>
                        <input
                            type={isRegister ? 'email' : 'text'}
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required={!isRegister}
                            autoComplete="username"
                            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-green-600"
                            placeholder={isRegister ? 'example@email.com' : 'ایمیل یا شماره تماس'}
                            dir="ltr"
                        />
                    </div>

                    {isRegister && (
                        <div>
                            <label className="mb-2 block text-sm font-semibold">شماره تماس (اختیاری)</label>
                            <input
                                type="tel"
                                value={phone}
                                onChange={(event) => setPhone(event.target.value)}
                                autoComplete="tel"
                                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-green-600"
                                placeholder="+93..."
                                dir="ltr"
                            />
                        </div>
                    )}

                    <div>
                        <label className="mb-2 block text-sm font-semibold">رمز عبور</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                            autoComplete="current-password"
                            minLength={isRegister ? 8 : undefined}
                            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-green-600"
                            placeholder="رمز عبور"
                            dir="ltr"
                        />
                    </div>

                    {error && (
                        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                            {error}
                        </p>
                    )}

                    <button
                        disabled={loading}
                        type="submit"
                        className="w-full rounded-xl bg-green-700 py-3 font-bold text-white disabled:opacity-60"
                    >
                        {loading
                            ? (isRegister ? 'در حال ایجاد حساب...' : 'در حال ورود...')
                            : (isRegister ? 'ثبت‌نام' : 'ورود به حساب')}
                    </button>
                </form>

                <button
                    type="button"
                    onClick={() => {setIsRegister((current) => !current); setError('')}}
                    className="mt-5 w-full text-center text-sm font-semibold text-green-700"
                >
                    {isRegister ? 'قبلاً حساب ساخته‌اید؟ ورود' : 'حساب ندارید؟ ثبت‌نام کنید'}
                </button>

                <button
                    type="button"
                    onClick={onBack}
                    className="mt-3 w-full text-center text-sm font-semibold text-slate-500"
                >
                    بازگشت به صفحه اصلی
                </button>
            </div>
        </div>
    )
}
