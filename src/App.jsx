import {useEffect, useMemo, useState} from 'react'
import Login from './Login'
import Dashboard from './Dashboard'
import Checkout from './Checkout'
import NotificationCenter from './NotificationCenter'
import ProductReviews from './ProductReviews'
import heroImage from './assets/hero.png'

function getProductIcon(name = '') {
    if (name.includes('برنج')) return '🍚'
    if (name.includes('گندم')) return '🌾'
    if (name.includes('سیب')) return '🍎'
    if (name.includes('انار')) return '🍎'
    if (name.includes('سیب‌زمینی') || name.includes('سیب زمینی')) return '🥔'
    if (name.includes('پیاز')) return '🧅'
    if (name.includes('زردآلو') || name.includes('میوه')) return '🍑'
    return '🌿'
}

function getProductCategory(name = '') {
    if (name.includes('برنج') || name.includes('گندم') || name.includes('جو')) return 'غلات'
    if (name.includes('سیب') || name.includes('انار') || name.includes('زردآلو') || name.includes('میوه')) return 'میوه‌ها'
    if (name.includes('پیاز') || name.includes('سیب‌زمینی') || name.includes('سیب زمینی')) return 'سبزیجات'
    return 'محصولات دیگر'
}

function getProductImage(product) {
    return product.images?.find((image) => image.primary)?.url ||
        product.images?.[0]?.url ||
        product.imageUrl
}

export default function App() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [pageNumber, setPageNumber] = useState(0)
    const [totalPages, setTotalPages] = useState(0)
    const [totalProducts, setTotalProducts] = useState(0)
    const [refreshProducts, setRefreshProducts] = useState(0)
    const [page, setPage] = useState('home')
    const [detailProduct, setDetailProduct] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [minPrice, setMinPrice] = useState('')
    const [maxPrice, setMaxPrice] = useState('')
    const [availability, setAvailability] = useState('all')
    const [category, setCategory] = useState('همه')
    const [sortBy, setSortBy] = useState('featured')
    const [cartOpen, setCartOpen] = useState(false)
    const [checkoutOpen, setCheckoutOpen] = useState(false)
    const [cartError, setCartError] = useState('')
    const [cart, setCart] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('marketplaceCart') || '[]')
        } catch {
            return []
        }
    })
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const [token, setToken] = useState(
        () => sessionStorage.getItem('authToken') || ''
    )
    const [userRoles, setUserRoles] = useState(() => {
        if (!sessionStorage.getItem('authToken')) return []
        try {
            return JSON.parse(sessionStorage.getItem('userRoles') || '[]')
        } catch {
            return []
        }
    })
    const [rolesError, setRolesError] = useState('')
    const [authError, setAuthError] = useState('')

    useEffect(() => {
        if (!token) {
            sessionStorage.removeItem('userRoles')
            return
        }

        const controller = new AbortController()
        async function loadRoles() {
            try {
                const response = await fetch('/api/users/me/roles', {
                    signal: controller.signal,
                    headers: {Authorization: `Bearer ${token}`},
                })
                if (!response.ok) {
                    throw new Error(`دریافت نقش‌های حساب ناموفق بود. کد: ${response.status}`)
                }
                const data = await response.json()
                const roles = Array.isArray(data)
                    ? data.map((role) => String(role.name || '').toUpperCase()).filter(Boolean)
                    : []
                setUserRoles(roles)
                sessionStorage.setItem('userRoles', JSON.stringify(roles))
                setRolesError('')
            } catch (requestError) {
                if (requestError.name !== 'AbortError') {
                    setRolesError(requestError.message || 'خطا در دریافت نقش‌های حساب')
                }
            }
        }
        loadRoles()
        return () => controller.abort()
    }, [token])

    useEffect(() => {
        const controller = new AbortController()
        const timer = window.setTimeout(() => {
            loadProducts()
        }, 250)

        async function loadProducts() {
            try {
                const params = new URLSearchParams({
                    page: String(pageNumber),
                    size: '12',
                    language: 'fa-AF',
                })
                const query = searchQuery.trim()
                if (query) params.set('search', query)
                const validPriceRange = !(minPrice !== '' && maxPrice !== '' && Number(minPrice) > Number(maxPrice))
                if (validPriceRange && minPrice !== '') params.set('minPrice', minPrice)
                if (validPriceRange && maxPrice !== '') params.set('maxPrice', maxPrice)

                const response = await fetch(`/api/products?${params.toString()}`, {
                    signal: controller.signal,
                })

                if (!response.ok) {
                    throw new Error('دریافت محصولات ناموفق بود')
                }

                const data = await response.json()
                const content = Array.isArray(data) ? data : (data.content ?? [])
                setProducts(content)
                setTotalPages(Number(data.totalPages) || 0)
                setTotalProducts(Number(data.totalElements) || content.length)
                setError('')
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setProducts([])
                    setTotalPages(0)
                    setTotalProducts(0)
                    setError('خطا در دریافت محصولات از سرور')
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }
        return () => {
            window.clearTimeout(timer)
            controller.abort()
        }
    }, [maxPrice, minPrice, pageNumber, refreshProducts, searchQuery])

    useEffect(() => {
        localStorage.setItem('marketplaceCart', JSON.stringify(cart))
    }, [cart])

    const categories = useMemo(
        () => ['همه', ...new Set(products.map((product) => getProductCategory(product.name)))],
        [products]
    )

    const filteredProducts = useMemo(() => {
        if (minPrice !== '' && maxPrice !== '' && Number(minPrice) > Number(maxPrice)) {
            return []
        }
        const query = searchQuery.trim().toLocaleLowerCase()

        const filtered = products.filter((product) => {
            const matchesQuery =
                !query ||
                product.name?.toLocaleLowerCase().includes(query) ||
                product.description?.toLocaleLowerCase().includes(query)

            const quantity = Number(product.quantityAvailable)
            const matchesAvailability =
                availability === 'all' ||
                (availability === 'available' && quantity > 0) ||
                (availability === 'sold-out' && quantity <= 0)
            const matchesCategory =
                category === 'همه' ||
                getProductCategory(product.name) === category
            const price = Number(product.basePrice)
            const matchesMinPrice = minPrice === '' || price >= Number(minPrice)
            const matchesMaxPrice = maxPrice === '' || price <= Number(maxPrice)

            return matchesQuery && matchesAvailability && matchesCategory &&
                matchesMinPrice && matchesMaxPrice
        })

        if (sortBy === 'price-low') {
            return [...filtered].sort((a, b) => Number(a.basePrice) - Number(b.basePrice))
        }
        if (sortBy === 'price-high') {
            return [...filtered].sort((a, b) => Number(b.basePrice) - Number(a.basePrice))
        }
        if (sortBy === 'name') {
            return [...filtered].sort((a, b) => (a.name || '').localeCompare(b.name || '', 'fa'))
        }
        return filtered
    }, [availability, category, maxPrice, minPrice, products, searchQuery, sortBy])

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
    const cartTotal = cart.reduce(
        (total, item) => total + Number(item.basePrice) * item.quantity,
        0
    )

    function addToCart(product) {
        const minimumQuantity = Number(product.minimumOrderQuantity) || 1
        const maximumQuantity = Number(product.quantityAvailable) || 0
        if (cart.length >= 20 && !cart.some((item) => item.id === product.id)) {
            setCartError('در هر ثبت سفارش حداکثر ۲۰ نوع محصول می‌توانید انتخاب کنید.')
            setCartOpen(true)
            return
        }
        setCartError('')
        setCart((current) => {
            const existing = current.find((item) => item.id === product.id)
            if (existing) {
                return current.map((item) =>
                    item.id === product.id
                        ? {...item, quantity: Math.min(item.quantity + minimumQuantity, maximumQuantity)}
                        : item
                )
            }
            return [...current, {...product, quantity: Math.min(minimumQuantity, maximumQuantity)}]
        })
        setCartOpen(true)
    }

    function updateCartQuantity(productId, quantity) {
        setCart((current) =>
            current
                .map((item) => {
                    if (item.id !== productId) return item
                    const minimum = Number(item.minimumOrderQuantity) || 1
                    const maximum = Number(item.quantityAvailable) || minimum
                    return {...item, quantity: Math.max(minimum, Math.min(quantity, maximum))}
                })
                .filter((item) => item.quantity > 0)
        )
    }

    function handleLogin(newToken, roles = []) {
        sessionStorage.setItem('authToken', newToken)
        sessionStorage.setItem('userRoles', JSON.stringify(roles))
        setToken(newToken)
        setUserRoles(roles)
        setAuthError('')
        setPage('home')
    }

    async function handleLogout() {
        const activeToken = sessionStorage.getItem('authToken')
        sessionStorage.removeItem('authToken')
        sessionStorage.removeItem('userRoles')
        setToken('')
        setUserRoles([])
        setPage('home')
        setAuthError('')
        if (activeToken) {
            try {
                const response = await fetch('/api/auth/logout', {
                    method: 'POST',
                    headers: {Authorization: `Bearer ${activeToken}`},
                })
                if (!response.ok) {
                    throw new Error(`خروج از نشست سرور ناموفق بود. کد: ${response.status}`)
                }
            } catch (requestError) {
                setAuthError(`از این دستگاه خارج شدید، اما نشست سرور باطل نشد: ${requestError.message || 'خطای ارتباط'}`)
            }
        }
    }

    if (page === 'login' && !token) {
        return (
            <Login
                onLogin={handleLogin}
                onBack={() => setPage('home')}
            />
        )
    }

    if (page === 'dashboard' && token) {
        return (
            <Dashboard
                onBack={() => setPage('home')}
                onLogout={handleLogout}
                roles={userRoles}
                rolesError={rolesError}
                token={token}
            />
        )
    }
    if (checkoutOpen) {
        return (
            <Checkout
                items={cart}
                onBack={() => setCheckoutOpen(false)}
                onOrdersCreated={(productIds) => {
                    setCart((current) => current.filter((item) => !productIds.includes(item.id)))
                }}
                onRequestLogin={() => {
                    setCheckoutOpen(false)
                    setPage('login')
                }}
            />
        )
    }
    return (
        <div
            dir="rtl"
            className="min-h-screen bg-[#f8faf7] text-slate-800"
        >
            {/* Header */}
            <header className="sticky top-0 z-40 border-b border-green-100/90 bg-white/95 backdrop-blur">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-5">
                    <a href="#home" className="text-lg font-extrabold text-green-800 sm:text-xl">
                        <span aria-hidden="true">🌿</span> بازار زراعتی افغانستان
                    </a>

                    <nav className="hidden gap-6 text-sm font-medium md:flex">
                        <a className="transition hover:text-green-700" href="#home">خانه</a>
                        <a className="transition hover:text-green-700" href="#products">محصولات</a>
                        <a className="transition hover:text-green-700" href="#features">خدمات</a>
                    </nav>

                    <div className="hidden items-center gap-2 sm:flex">
                        {token && <NotificationCenter token={token} />}
                        <button
                            type="button"
                            onClick={() => setCartOpen(true)}
                            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-green-100 bg-white text-lg transition hover:border-green-300 hover:bg-green-50"
                            aria-label={`سبد خرید، ${cartCount} کالا`}
                        >
                            🛒
                            {cartCount > 0 && (
                                <span className="absolute -left-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-xs font-bold text-green-950">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        {token ? (
                            <>
                                <button
                                    type="button"
                                    onClick={() => setPage('dashboard')}
                                    className="rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
                                >
                                    حساب کاربری
                                </button>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-50"
                                >
                                    خروج
                                </button>
                            </>
                        ) : (
                            <button
                                type="button"
                                onClick={() => setPage('login')}
                                className="rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
                            >
                                ورود / ثبت‌نام
                            </button>
                        )}
                    </div>

                    <button
                        type="button"
                        aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
                        aria-expanded={mobileMenuOpen}
                        onClick={() => setMobileMenuOpen((open) => !open)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-green-100 text-xl text-green-800 sm:hidden"
                    >
                        {mobileMenuOpen ? '✕' : '☰'}
                    </button>
                </div>

                {mobileMenuOpen && (
                    <div className="border-t border-green-100 bg-white px-4 py-4 sm:hidden">
                        <nav className="flex flex-col gap-3 text-sm font-semibold">
                            <a onClick={() => setMobileMenuOpen(false)} href="#home">خانه</a>
                            <a onClick={() => setMobileMenuOpen(false)} href="#products">محصولات</a>
                            <a onClick={() => setMobileMenuOpen(false)} href="#features">خدمات</a>
                            <button
                                type="button"
                                onClick={() => {setMobileMenuOpen(false); setCartOpen(true)}}
                                className="flex items-center justify-between rounded-xl border border-green-100 px-4 py-3 text-green-800"
                            >
                                <span>سبد خرید</span>
                                <span className="rounded-full bg-amber-400 px-2.5 py-1 text-xs text-green-950">{cartCount}</span>
                            </button>
                            {token ? (
                                <>
                                    <NotificationCenter token={token} />
                                    <button type="button" onClick={() => {setMobileMenuOpen(false); setPage('dashboard')}} className="rounded-xl bg-green-700 px-4 py-3 text-white">
                                        حساب کاربری
                                    </button>
                                    <button type="button" onClick={handleLogout} className="rounded-xl border border-red-200 px-4 py-3 text-red-700">
                                        خروج
                                    </button>
                                </>
                            ) : (
                                <button type="button" onClick={() => {setMobileMenuOpen(false); setPage('login')}} className="rounded-xl bg-green-700 px-4 py-3 text-white">
                                    ورود / ثبت‌نام
                                </button>
                            )}
                        </nav>
                    </div>
                )}
            </header>

            <main>
                {authError && (
                    <p role="alert" className="mx-auto max-w-6xl px-5 pt-4 text-sm text-amber-900">
                        {authError}
                    </p>
                )}
                {/* Hero */}
                <section
                    id="home"
                    className="overflow-hidden bg-gradient-to-l from-green-950 via-green-800 to-green-700 px-5 py-14 text-white sm:py-20"
                >
                    <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                        <div>
                            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
                                بازار آنلاین محصولات زراعتی
                            </span>

                            <h2 className="mt-7 max-w-2xl text-3xl font-extrabold leading-[1.55] sm:text-5xl sm:leading-[1.35]">
                                پیوند مستقیم دهقانان و خریداران افغانستان
                            </h2>

                            <p className="mt-5 max-w-xl leading-8 text-green-50">
                                محصولات تازه و باکیفیت زراعتی را به‌آسانی
                                پیدا کنید، قیمت‌ها را مقایسه کنید و از
                                فروشندگان خرید نمایید.
                            </p>

                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <a
                                    href="#products"
                                    className="rounded-xl bg-amber-400 px-7 py-3 text-center font-bold text-green-950 transition hover:bg-amber-300"
                                >
                                    مشاهده محصولات
                                </a>
                                <a
                                    href="#features"
                                    className="rounded-xl border border-white/30 px-7 py-3 text-center font-bold transition hover:bg-white/10"
                                >
                                    آشنایی با خدمات
                                </a>
                            </div>
                        </div>

                        <div className="relative hidden justify-end lg:flex">
                            <div className="absolute -inset-5 rounded-[2.5rem] bg-amber-300/10 blur-2xl" />
                            <img
                                src={heroImage}
                                alt="محصولات زراعتی افغانستان"
                                className="relative max-h-[390px] w-full object-contain drop-shadow-2xl"
                            />
                        </div>
                    </div>
                </section>

                {/* Products */}
                <section
                    id="products"
                    className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-16"
                >
                    <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="mb-2 text-sm font-bold text-green-700">بازار تازه‌ها</p>
                            <h2 className="text-2xl font-extrabold sm:text-3xl">
                                محصولات زراعتی
                            </h2>
                        </div>

                        <span className="rounded-full bg-green-50 px-4 py-2 text-sm text-green-800">
                            {totalProducts.toLocaleString('fa-AF')} محصول در بازار
                        </span>
                    </div>

                    <div className="mb-6 grid gap-3 rounded-2xl border border-green-100 bg-white p-3 shadow-sm md:grid-cols-2 lg:grid-cols-3">
                        <label className="relative md:col-span-2 lg:col-span-3">
                            <span className="sr-only">جستجوی محصول</span>
                            <span aria-hidden="true" className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">⌕</span>
                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(event) => {setSearchQuery(event.target.value); setPageNumber(0); setLoading(true)}}
                                placeholder="جستجوی نام یا توضیح محصول..."
                                className="w-full rounded-xl border border-slate-200 py-3 pr-11 pl-4 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                            />
                        </label>
                        <select
                            value={availability}
                            onChange={(event) => setAvailability(event.target.value)}
                            className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-green-600"
                        >
                            <option value="all">همه وضعیت‌ها</option>
                            <option value="available">موجود</option>
                            <option value="sold-out">ناموجود</option>
                        </select>
                        <select
                            value={sortBy}
                            onChange={(event) => setSortBy(event.target.value)}
                            className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-green-600"
                        >
                            <option value="featured">پیشنهاد ویژه</option>
                            <option value="price-low">ارزان‌ترین</option>
                            <option value="price-high">گران‌ترین</option>
                            <option value="name">نام محصول</option>
                        </select>
                        <label className="text-xs font-semibold text-slate-600">
                            حداقل قیمت
                            <input
                                type="number"
                                min="0"
                                value={minPrice}
                                onChange={(event) => {setMinPrice(event.target.value); setPageNumber(0); setLoading(true)}}
                                placeholder="از"
                                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                            />
                        </label>
                        <label className="text-xs font-semibold text-slate-600">
                            حداکثر قیمت
                            <input
                                type="number"
                                min="0"
                                value={maxPrice}
                                onChange={(event) => {setMaxPrice(event.target.value); setPageNumber(0); setLoading(true)}}
                                placeholder="تا"
                                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                            />
                        </label>
                    </div>

                    <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
                        {categories.map((item) => (
                            <button
                                type="button"
                                key={item}
                                onClick={() => setCategory(item)}
                                className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition ${
                                    category === item
                                        ? 'bg-green-800 text-white shadow-sm'
                                        : 'border border-green-100 bg-white text-green-800 hover:bg-green-50'
                                }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                    {minPrice !== '' && maxPrice !== '' && Number(minPrice) > Number(maxPrice) && (
                        <p role="alert" className="mb-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
                            حداقل قیمت نباید از حداکثر قیمت بیشتر باشد.
                        </p>
                    )}

                    {loading && (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label="در حال بارگذاری">
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="h-80 animate-pulse rounded-2xl bg-green-100/70" />
                            ))}
                        </div>
                    )}

                    {error && (
                        <div className="rounded-2xl border border-red-100 bg-red-50 p-5 text-red-700">
                            <p>{error}</p>
                            <button
                                type="button"
                                onClick={() => {setLoading(true); setRefreshProducts((current) => current + 1)}}
                                className="mt-4 rounded-xl bg-red-700 px-5 py-2 text-sm font-semibold text-white"
                            >
                                تلاش دوباره
                            </button>
                        </div>
                    )}

                    {!loading && !error && filteredProducts.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-green-200 bg-green-50 p-8 text-center">
                            <div className="text-4xl">🔎</div>
                            <p className="mt-3 font-bold text-green-900">محصولی با این مشخصات پیدا نشد.</p>
                            <button
                                type="button"
                                onClick={() => {setSearchQuery(''); setAvailability('all'); setCategory('همه'); setSortBy('featured'); setMinPrice(''); setMaxPrice(''); setPageNumber(0); setLoading(true)}}
                                className="mt-4 text-sm font-bold text-green-700"
                            >
                                پاک کردن فیلترها
                            </button>
                        </div>
                    )}

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredProducts.map((product) => (
                            <article
                                key={product.id}
                                className="group overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-green-50 to-amber-50 text-7xl">
                                    <span className="transition duration-300 group-hover:scale-110">{getProductIcon(product.name)}</span>
                                    {getProductImage(product) && (
                                        <img
                                            src={getProductImage(product)}
                                            alt={product.name}
                                            loading="lazy"
                                            onError={(event) => {
                                                event.currentTarget.hidden = true
                                            }}
                                            className="absolute inset-0 h-full w-full object-cover"
                                        />
                                    )}
                                    {Number(product.quantityAvailable) < Number(product.minimumOrderQuantity || 0) && (
                                        <span className="absolute left-4 top-4 rounded-full bg-slate-800 px-3 py-1 text-xs text-white">ناموجود</span>
                                    )}
                                </div>

                                <div className="space-y-3 p-5">
                                    <p className="text-sm text-slate-500">
                                        محصول افغانستان
                                    </p>

                                    <h3 className="text-lg font-bold">
                                        {product.name}
                                    </h3>

                                    <p className="font-bold text-green-800">
                                        {Number(
                                            product.basePrice
                                        ).toLocaleString('fa-AF')}{' '}
                                        افغانی
                                    </p>

                                    <p className="text-sm text-slate-500">
                                        موجودی:{' '}
                                        {product.quantityAvailable}{' '}
                                        کیلوگرام
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => setDetailProduct(product)}
                                        className="w-full rounded-xl border border-green-700 py-2 font-semibold text-green-800 hover:bg-green-50"
                                    >
                                        مشاهده جزئیات
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => addToCart(product)}
                                        disabled={Number(product.quantityAvailable) < Number(product.minimumOrderQuantity || 0)}
                                        className="w-full rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                                    >
                                        🛒 افزودن و خرید
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => addToCart(product)}
                                        disabled={Number(product.quantityAvailable) < Number(product.minimumOrderQuantity || 0)}
                                        className="w-full rounded-xl bg-amber-400 px-5 py-2.5 font-semibold text-green-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
                                    >
                                        افزودن به سبد
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                    {!loading && !error && totalPages > 1 && (
                        <nav aria-label="صفحه‌بندی محصولات" className="mt-8 flex items-center justify-center gap-4">
                            <button
                                type="button"
                                disabled={pageNumber === 0}
                                onClick={() => {setLoading(true); setPageNumber((current) => Math.max(0, current - 1))}}
                                className="rounded-xl border border-green-200 bg-white px-4 py-2.5 text-sm font-bold text-green-800 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                قبلی
                            </button>
                            <span className="text-sm text-slate-600">
                                صفحه { (pageNumber + 1).toLocaleString('fa-AF') } از {totalPages.toLocaleString('fa-AF')}
                            </span>
                            <button
                                type="button"
                                disabled={pageNumber + 1 >= totalPages}
                                onClick={() => {setLoading(true); setPageNumber((current) => Math.min(totalPages - 1, current + 1))}}
                                className="rounded-xl border border-green-200 bg-white px-4 py-2.5 text-sm font-bold text-green-800 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                بعدی
                            </button>
                        </nav>
                    )}
                </section>

                {cartOpen && (
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label="سبد خرید"
                        className="fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-sm"
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget) setCartOpen(false)
                        }}
                    >
                        <aside className="mr-auto flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
                            <header className="flex items-center justify-between border-b border-green-100 px-5 py-5">
                                <div>
                                    <p className="text-xs font-bold text-green-700">خرید آسان</p>
                                    <h2 className="mt-1 text-xl font-extrabold">سبد خرید</h2>
                                </div>
                                <button
                                    type="button"
                                    aria-label="بستن سبد خرید"
                                    onClick={() => setCartOpen(false)}
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100"
                                >
                                    ✕
                                </button>
                            </header>

                            <div className="flex-1 overflow-y-auto p-5">
                                {cart.length === 0 ? (
                                    <div className="flex h-full flex-col items-center justify-center text-center">
                                        <div className="text-6xl">🧺</div>
                                        <h3 className="mt-5 font-bold">سبد خرید شما خالی است</h3>
                                        <p className="mt-2 text-sm text-slate-500">محصول موردنظر را به سبد اضافه کنید.</p>
                                        <button
                                            type="button"
                                            onClick={() => setCartOpen(false)}
                                            className="mt-5 rounded-xl bg-green-700 px-5 py-3 font-bold text-white"
                                        >
                                            مشاهده محصولات
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {cart.map((item) => (
                                            <article key={item.id} className="flex gap-3 rounded-2xl border border-green-100 p-3">
                                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-green-50 text-3xl">
                                                    {getProductIcon(item.name)}
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <h3 className="truncate font-bold">{item.name}</h3>
                                                    <p className="mt-1 text-sm text-green-800">
                                                        {Number(item.basePrice).toLocaleString('fa-AF')} افغانی
                                                    </p>
                                                    <div className="mt-3 flex items-center justify-between">
                                                        <div className="flex items-center gap-2">
                                                            <button
                                                                type="button"
                                                                onClick={() => updateCartQuantity(item.id, item.quantity - (Number(item.minimumOrderQuantity) || 1))}
                                                                className="h-8 w-8 rounded-lg border border-slate-200"
                                                            >
                                                                −
                                                            </button>
                                                            <span className="min-w-6 text-center text-sm font-bold">{item.quantity}</span>
                                                            <button
                                                                type="button"
                                                                onClick={() => updateCartQuantity(item.id, item.quantity + (Number(item.minimumOrderQuantity) || 1))}
                                                                className="h-8 w-8 rounded-lg border border-slate-200"
                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={() => setCart((current) => current.filter((cartItem) => cartItem.id !== item.id))}
                                                            className="text-xs font-bold text-red-600"
                                                        >
                                                            حذف
                                                        </button>
                                                    </div>
                                                </div>
                                            </article>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {cart.length > 0 && (
                                <footer className="border-t border-green-100 bg-white p-5">
                                    {cartError && (
                                        <p role="alert" className="mb-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
                                            {cartError}
                                        </p>
                                    )}
                                    <div className="mb-4 flex items-center justify-between">
                                        <span className="text-sm text-slate-500">جمع تقریبی</span>
                                        <strong className="text-lg text-green-800">
                                            {cartTotal.toLocaleString('fa-AF')} افغانی
                                        </strong>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setCartOpen(false)
                                            setCheckoutOpen(true)
                                        }}
                                        disabled={cart.length > 20}
                                        className="w-full rounded-xl bg-green-700 px-5 py-3 font-bold text-white transition hover:bg-green-800"
                                    >
                                        ادامه به ثبت سفارش
                                    </button>
                                </footer>
                            )}
                        </aside>
                    </div>
                )}

                {detailProduct && (
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="product-detail-title"
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget) setDetailProduct(null)
                        }}
                        className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-5"
                    >
                        <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-green-50 text-4xl">
                                        {getProductIcon(detailProduct.name)}
                                        {getProductImage(detailProduct) && (
                                            <img
                                                src={getProductImage(detailProduct)}
                                                alt={detailProduct.name}
                                                className="absolute inset-0 h-full w-full object-cover"
                                            />
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-green-700">جزئیات محصول</p>
                                        <h2 id="product-detail-title" className="mt-1 text-xl font-extrabold">
                                            {detailProduct.name}
                                        </h2>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    aria-label="بستن"
                                    onClick={() => setDetailProduct(null)}
                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100"
                                >
                                    ✕
                                </button>
                            </div>

                            <p className="mt-6 leading-8 text-slate-600">
                                {detailProduct.description || 'توضیحی برای این محصول ثبت نشده است.'}
                            </p>

                            <div className="mt-6 grid grid-cols-2 gap-3">
                                <div className="rounded-xl bg-green-50 p-4">
                                    <p className="text-xs text-slate-500">قیمت واحد</p>
                                    <p className="mt-1 font-bold text-green-800">
                                        {Number(detailProduct.basePrice).toLocaleString('fa-AF')} افغانی
                                    </p>
                                </div>
                                <div className="rounded-xl bg-amber-50 p-4">
                                    <p className="text-xs text-slate-500">موجودی</p>
                                    <p className="mt-1 font-bold text-amber-900">
                                        {detailProduct.quantityAvailable ?? 'نامشخص'} کیلوگرام
                                    </p>
                                </div>
                            </div>

                            <ProductReviews productId={detailProduct.id} token={token} roles={userRoles} />

                            <div className="mt-6 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => {setDetailProduct(null); addToCart(detailProduct)}}
                                    disabled={Number(detailProduct.quantityAvailable) <= 0}
                                    className="flex-1 rounded-xl bg-green-700 px-5 py-3 font-bold text-white disabled:bg-slate-300"
                                >
                                    خرید محصول
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setDetailProduct(null)}
                                    className="rounded-xl border border-slate-200 px-5 py-3"
                                >
                                    بستن
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Features */}
                <section
                    id="features"
                    className="bg-green-50 px-5 py-16"
                >
                    <div className="mx-auto grid max-w-6xl gap-6 text-center md:grid-cols-3">
                        {[
                            [
                                '🚜',
                                'فروش مستقیم',
                                'ارتباط دهقانان و خریداران',
                            ],
                            [
                                '🔒',
                                'خرید مطمئن',
                                'مدیریت سفارش‌ها و تحویل',
                            ],
                            [
                                '🏷️',
                                'مزایده محصولات',
                                'رقابت شفاف برای قیمت بهتر',
                            ],
                        ].map(([icon, title, description]) => (
                            <div
                                key={title}
                                className="rounded-2xl bg-white p-8 shadow-sm"
                            >
                                <div className="text-4xl">
                                    {icon}
                                </div>

                                <h3 className="mt-4 text-lg font-bold">
                                    {title}
                                </h3>

                                <p className="mt-2 text-sm text-slate-500">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-green-950 px-5 py-8 text-center text-sm text-green-100">
                © ۲۰۲۶ بازار زراعتی افغانستان — تمامی حقوق محفوظ است.
            </footer>
        </div>
    )
}
