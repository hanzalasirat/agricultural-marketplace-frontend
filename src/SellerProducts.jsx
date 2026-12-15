import {useEffect, useState} from 'react'

const EMPTY_FORM = {
    name: '',
    description: '',
    origin: '',
    sku: '',
    basePrice: '',
    minimumOrderQuantity: '1',
    quantityOnHand: '',
    categoryId: '',
    unitId: '',
    provinceId: '',
    districtId: '',
}

function authHeaders() {
    const token = sessionStorage.getItem('authToken')
    return token ? {Authorization: `Bearer ${token}`} : {}
}

export default function SellerProducts({onBack}) {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [selectedProduct, setSelectedProduct] = useState(null)
    const [form, setForm] = useState(EMPTY_FORM)
    const [imageFile, setImageFile] = useState(null)

    async function loadProducts(signal) {
        const response = await fetch('/api/seller/products', {
            signal,
            headers: authHeaders(),
        })
        if (!response.ok) {
            throw new Error(`دریافت محصولات فروشنده ناموفق بود. کد: ${response.status}`)
        }
        const data = await response.json()
        setProducts(Array.isArray(data) ? data : [])
    }

    useEffect(() => {
        const controller = new AbortController()
        Promise.resolve()
            .then(() => loadProducts(controller.signal))
            .catch((requestError) => {
                if (requestError.name !== 'AbortError') {
                    setError(requestError.message || 'خطا در دریافت محصولات')
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false)
            })
        return () => controller.abort()
    }, [])

    async function editProduct(product) {
        setError('')
        try {
            const response = await fetch(`/api/seller/products/${product.id}`, {
                headers: authHeaders(),
            })
            if (!response.ok) {
                throw new Error(`دریافت جزئیات محصول ناموفق بود. کد: ${response.status}`)
            }
            const detail = await response.json()
            const translation = detail.translations?.find((item) => item.languageCode === 'fa-AF')
                || detail.translations?.[0]
                || {}
            setSelectedProduct(detail)
            setForm({
                ...EMPTY_FORM,
                name: translation.name || '',
                description: translation.description || '',
                origin: translation.origin || '',
                sku: detail.sku || '',
                basePrice: detail.basePrice ?? '',
                minimumOrderQuantity: detail.minimumOrderQuantity ?? '1',
                quantityOnHand: detail.quantityOnHand ?? '',
                categoryId: detail.categoryId ?? '',
                unitId: detail.unitId ?? '',
                provinceId: detail.provinceId ?? '',
                districtId: detail.districtId ?? '',
            })
            setImageFile(null)
        } catch (requestError) {
            setError(requestError.message || 'خطا در دریافت جزئیات محصول')
        }
    }

    function startCreate() {
        setSelectedProduct(null)
        setForm({...EMPTY_FORM, sku: `AGRI-${Date.now()}`})
        setImageFile(null)
        setError('')
    }

    async function submitProduct(event) {
        event.preventDefault()
        if (saving) return
        setSaving(true)
        setError('')

        const translations = [{
            languageCode: 'fa-AF',
            name: form.name.trim(),
            description: form.description.trim(),
            origin: form.origin.trim(),
        }]
        const body = selectedProduct
            ? {
                basePrice: Number(form.basePrice),
                minimumOrderQuantity: Number(form.minimumOrderQuantity),
                translations,
            }
            : {
                categoryId: Number(form.categoryId),
                unitId: Number(form.unitId),
                provinceId: Number(form.provinceId),
                districtId: form.districtId ? Number(form.districtId) : null,
                sku: form.sku.trim(),
                basePrice: Number(form.basePrice),
                minimumOrderQuantity: Number(form.minimumOrderQuantity),
                quantityOnHand: Number(form.quantityOnHand),
                translations,
            }

        try {
            const response = await fetch(
                selectedProduct ? `/api/seller/products/${selectedProduct.id}` : '/api/seller/products',
                {
                    method: selectedProduct ? 'PUT' : 'POST',
                    headers: {'Content-Type': 'application/json', ...authHeaders()},
                    body: JSON.stringify(body),
                }
            )
            if (!response.ok) {
                let message = ''
                try {
                    const data = await response.json()
                    message = data.message || data.detail || ''
                } catch {
                    message = ''
                }
                throw new Error(message || `ذخیره محصول ناموفق بود. کد: ${response.status}`)
            }

            const savedProduct = await response.json()
            setSelectedProduct(null)
            setForm(EMPTY_FORM)
            setImageFile(null)
            let imageError = ''
            if (imageFile) {
                const imageForm = new FormData()
                imageForm.append('file', imageFile)
                try {
                    const imageResponse = await fetch(
                        `/api/seller/products/${savedProduct.id}/images`,
                        {
                            method: 'POST',
                            headers: authHeaders(),
                            body: imageForm,
                        }
                    )
                    if (!imageResponse.ok) {
                        throw new Error(`بارگذاری تصویر ناموفق بود. کد: ${imageResponse.status}`)
                    }
                } catch (uploadError) {
                    imageError = uploadError.message || 'بارگذاری تصویر ناموفق بود.'
                }
            }

            await loadProducts()
            if (imageError) {
                setError(`محصول ذخیره شد، اما ${imageError}`)
            }
        } catch (requestError) {
            setError(requestError.message || 'خطا در ذخیره محصول')
        } finally {
            setSaving(false)
        }
    }

    return (
        <main dir="rtl" className="min-h-screen bg-[#f3f7f1] px-4 py-8 sm:px-6">
            <div className="mx-auto max-w-6xl">
                <header className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-5 shadow-sm">
                    <div>
                        <button type="button" onClick={onBack} className="text-sm font-bold text-green-700">← بازگشت به داشبورد</button>
                        <h1 className="mt-3 text-2xl font-extrabold text-green-900">مدیریت محصولات من</h1>
                    </div>
                    <button
                        type="button"
                        onClick={startCreate}
                        className="rounded-xl bg-green-700 px-5 py-3 font-bold text-white"
                    >
                        افزودن محصول جدید
                    </button>
                </header>

                {error && <p role="alert" className="mb-5 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}

                {selectedProduct !== null || form.sku ? (
                    <form onSubmit={submitProduct} className="mb-7 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
                        <h2 className="text-xl font-extrabold">{selectedProduct ? 'ویرایش محصول' : 'ثبت محصول جدید'}</h2>
                        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <label className="text-sm font-semibold">نام محصول
                                <input required maxLength={200} value={form.name} onChange={(event) => setForm({...form, name: event.target.value})} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" />
                            </label>
                            <label className="text-sm font-semibold">قیمت واحد (افغانی)
                                <input required type="number" min="0.0001" step="0.0001" value={form.basePrice} onChange={(event) => setForm({...form, basePrice: event.target.value})} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" />
                            </label>
                            <label className="text-sm font-semibold">حداقل مقدار سفارش
                                <input required type="number" min="0.0001" step="0.0001" value={form.minimumOrderQuantity} onChange={(event) => setForm({...form, minimumOrderQuantity: event.target.value})} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" />
                            </label>
                            {!selectedProduct && (
                                <>
                                    <label className="text-sm font-semibold">موجودی (کیلوگرام)
                                        <input required type="number" min="0" step="0.0001" value={form.quantityOnHand} onChange={(event) => setForm({...form, quantityOnHand: event.target.value})} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" />
                                    </label>
                                    <label className="text-sm font-semibold">شناسه دسته‌بندی
                                        <input required type="number" min="1" value={form.categoryId} onChange={(event) => setForm({...form, categoryId: event.target.value})} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" />
                                    </label>
                                    <label className="text-sm font-semibold">شناسه واحد اندازه‌گیری
                                        <input required type="number" min="1" value={form.unitId} onChange={(event) => setForm({...form, unitId: event.target.value})} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" />
                                    </label>
                                    <label className="text-sm font-semibold">شناسه ولایت
                                        <input required type="number" min="1" value={form.provinceId} onChange={(event) => setForm({...form, provinceId: event.target.value})} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" />
                                    </label>
                                    <label className="text-sm font-semibold">شناسه ولسوالی (اختیاری)
                                        <input type="number" min="1" value={form.districtId} onChange={(event) => setForm({...form, districtId: event.target.value})} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" />
                                    </label>
                                    <label className="text-sm font-semibold">کد محصول (SKU)
                                        <input required maxLength={80} value={form.sku} onChange={(event) => setForm({...form, sku: event.target.value})} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" dir="ltr" />
                                    </label>
                                </>
                            )}
                            <label className="text-sm font-semibold">خاستگاه
                                <input value={form.origin} onChange={(event) => setForm({...form, origin: event.target.value})} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" />
                            </label>
                            <label className="text-sm font-semibold sm:col-span-2">تصویر محصول
                                <input type="file" accept="image/*" onChange={(event) => setImageFile(event.target.files?.[0] || null)} className="mt-2 block w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" />
                            </label>
                            <label className="text-sm font-semibold sm:col-span-2 lg:col-span-3">توضیحات
                                <textarea rows={3} value={form.description} onChange={(event) => setForm({...form, description: event.target.value})} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" />
                            </label>
                        </div>
                        {!selectedProduct && (
                            <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm leading-6 text-amber-900">
                                شناسه دسته‌بندی، واحد و ولایت باید مطابق داده‌های ثبت‌شده در سرور باشند.
                            </p>
                        )}
                        <div className="mt-5 flex flex-wrap gap-3">
                            <button type="submit" disabled={saving} className="rounded-xl bg-green-700 px-6 py-3 font-bold text-white disabled:opacity-50">
                                {saving ? 'در حال ذخیره...' : 'ذخیره محصول'}
                            </button>
                            <button type="button" onClick={() => {setSelectedProduct(null); setForm(EMPTY_FORM); setError('')}} className="rounded-xl border border-slate-200 px-6 py-3 font-semibold">
                                انصراف
                            </button>
                        </div>
                    </form>
                ) : null}

                <section>
                    <h2 className="mb-4 text-lg font-extrabold">محصولات ثبت‌شده</h2>
                    {loading && <p className="rounded-xl bg-white p-5">در حال دریافت محصولات...</p>}
                    {!loading && products.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-green-200 bg-white p-8 text-center text-slate-600">
                            هنوز محصولی ثبت نکرده‌اید.
                        </div>
                    )}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {products.map((product) => (
                            <article key={product.id} className="rounded-2xl bg-white p-5 shadow-sm">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h3 className="font-bold">محصول #{product.id}</h3>
                                        <p className="mt-1 text-xs text-slate-500">SKU: {product.sku}</p>
                                    </div>
                                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-800">{product.status}</span>
                                </div>
                                <p className="mt-4 font-bold text-green-800">
                                    {Number(product.basePrice).toLocaleString('fa-AF')} {product.currency || 'AFN'}
                                </p>
                                <p className="mt-1 text-sm text-slate-500">موجودی: {product.quantityOnHand ?? 'نامشخص'}</p>
                                <button type="button" onClick={() => editProduct(product)} className="mt-4 w-full rounded-xl border border-green-700 py-2.5 font-bold text-green-800 hover:bg-green-50">
                                    ویرایش محصول
                                </button>
                            </article>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    )
}
