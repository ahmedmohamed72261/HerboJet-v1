import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import { FadeIn, StaggerGrid, StaggerItem } from '@/components/Motion';
import ProductCard from '@/components/ProductCard';
import { useAppStore } from '@/store';
import { translations } from '@/lib/translations';
import { FiPackage, FiRefreshCw, FiSearch, FiFilter } from 'react-icons/fi';
import { useApi, Product, Category } from '@/hooks/useApi';
import api from '@/lib/api';
import { FALLBACK_PRODUCTS } from '@/lib/fallbackData';

const Products = () => {
  const { language } = useAppStore();
  const router = useRouter();
  const t = translations[language];
  const page = t.productsPage;

  const { categories, loading: apiLoading, errors, fetchCategories } = useApi();

  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [errorProducts, setErrorProducts] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter((product) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      product.name_en.toLowerCase().includes(q) ||
      product.name_ar.toLowerCase().includes(q) ||
      product.short_description_en?.toLowerCase().includes(q) ||
      product.short_description_ar?.toLowerCase().includes(q)
    );
  });

  const loading = apiLoading.categories || loadingProducts;
  const error = errors.categories || errorProducts;

  useEffect(() => {
    if (!router.isReady) return;
    const cat = router.query.category as string;
    if (cat) {
      const matchedCat = categories.find((c) => c.slug === cat || c.id.toString() === cat);
      setSelectedCategory(matchedCat ? matchedCat.id.toString() : cat);
    } else {
      setSelectedCategory(null);
    }
  }, [router.isReady, router.query.category, categories]);

  useEffect(() => {
    if (categories.length === 0) fetchCategories();
  }, [categories.length]);

  const normalizeItem = (item: any) => item ? { ...item, id: item.id ?? item._id } : null;

  const fetchProducts = useCallback(async () => {
    setLoadingProducts(true);
    setErrorProducts(false);
    try {
      const params = selectedCategory ? { category_id: selectedCategory } : {};
      const response = await api.get('/products', { params, timeout: 2500 });
      const data = response.data?.data || response.data || [];
      const list = Array.isArray(data) ? data.map(normalizeItem).filter(Boolean) : [];
      if (list.length > 0) {
        setProducts(list);
      } else {
        const filtered = selectedCategory
          ? FALLBACK_PRODUCTS.filter((p) => p.category?.id?.toString() === selectedCategory)
          : FALLBACK_PRODUCTS;
        setProducts(filtered);
      }
    } catch {
      const filtered = selectedCategory
        ? FALLBACK_PRODUCTS.filter((p) => p.category?.id?.toString() === selectedCategory)
        : FALLBACK_PRODUCTS;
      setProducts(filtered);
    } finally {
      setLoadingProducts(false);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (router.isReady) {
      fetchProducts();
    }
  }, [fetchProducts, router.isReady]);

  const handleCategoryClick = useCallback((id: string | null) => {
    if (id) {
      const category = categories.find(c => c.id.toString() === id);
      if (category && category.slug) {
        router.push(`/products?category=${category.slug}`, undefined, { shallow: true });
      } else {
        router.push(`/products?category=${id}`, undefined, { shallow: true });
      }
    } else {
      router.push('/products', undefined, { shallow: true });
    }
  }, [router, categories]);

  const isCategoryActive = useCallback((cat: Category) => {
    if (!selectedCategory) return false;
    return cat.id?.toString() === selectedCategory;
  }, [selectedCategory]);

  return (
    <Layout title={t.products.title}>
      <div className={`w-full min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-black pt-32 pb-20 lg:pt-48 lg:pb-32">
          <img src="/images/breadcrumb.jpg" alt="Products" className="absolute inset-0 h-full w-full object-cover opacity-50" />

          <FadeIn className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin relative z-10 text-center text-white">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-white/10 text-white font-label-sm text-xs uppercase tracking-[0.2em] mb-6 border border-white/20">
              <span className="w-1.5 h-1.5 rounded-sm bg-secondary-fixed"></span>
              {page.heroBadge}
            </div>
            <h1 className="font-headline-lg text-[40px] md:text-[56px] leading-[1.1] font-bold text-white tracking-tight mb-space-sm">
              {t.products.title}
            </h1>
            <p className="font-body-lg text-body-lg text-white/80 max-w-2xl mx-auto leading-relaxed mt-4">
              {page.heroDescription}
            </p>
          </FadeIn>
        </section>

        {/* Products Catalog */}
        <section className="w-full py-space-xl lg:py-28">
          <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">

            {/* Glass Filter & Search Bar */}
            <div className="glass-panel p-5 sm:p-6 rounded-3xl mb-12 flex flex-col gap-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3 px-1">
                  <div className="w-10 h-10 rounded-full bg-secondary/15 text-secondary border border-secondary/20 flex items-center justify-center shrink-0">
                    <FiFilter className="text-lg" />
                  </div>
                  <span className="font-label-md text-sm text-on-surface font-bold uppercase tracking-widest">
                    {t.products.filterByCategory}
                  </span>
                </div>

                <div className="relative w-full md:w-80">
                  <FiSearch className={`absolute top-1/2 -translate-y-1/2 text-on-surface-variant ${language === 'ar' ? 'right-4' : 'left-4'}`} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={language === 'en' ? 'Search botanicals, herbs, seeds...' : 'ابحث عن الأعشاب والتوابل والبذور...'}
                    className={`w-full py-2.5 rounded-full bg-background/70 border border-outline-variant/60 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-secondary transition-colors ${language === 'ar' ? 'pr-11 pl-4' : 'pl-11 pr-4'}`}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2 border-t border-outline-variant/30">
                <button
                  onClick={() => handleCategoryClick(null)}
                  className={`px-5 py-2 rounded-full font-label-md text-xs uppercase tracking-widest transition-all duration-300 ${
                    !selectedCategory
                      ? 'bg-secondary text-on-secondary shadow-md'
                      : 'glass-pill text-on-surface hover:border-secondary hover:text-secondary font-medium'
                  }`}
                >
                  {t.products.allCategories}
                </button>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryClick(category.id.toString())}
                    className={`px-5 py-2 rounded-full font-label-md text-xs uppercase tracking-widest transition-all duration-300 ${
                      isCategoryActive(category)
                        ? 'bg-secondary text-on-secondary shadow-md'
                        : 'glass-pill text-on-surface hover:border-secondary hover:text-secondary font-medium'
                    }`}
                  >
                    {language === 'en' ? category.name_en : category.name_ar}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-60">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-surface-container-lowest rounded-2xl border border-outline-variant/30 h-[460px] flex flex-col overflow-hidden">
                    <div className="h-64 bg-surface-container animate-pulse w-full" />
                    <div className="p-8 flex flex-col flex-grow">
                      <div className="h-4 bg-surface-container rounded animate-pulse w-1/3 mb-6" />
                      <div className="h-6 bg-surface-container rounded animate-pulse w-3/4 mb-4" />
                      <div className="space-y-2 mb-8">
                        <div className="h-4 bg-surface-container rounded animate-pulse w-full" />
                        <div className="h-4 bg-surface-container rounded animate-pulse w-full" />
                        <div className="h-4 bg-surface-container rounded animate-pulse w-2/3" />
                      </div>
                      <div className="mt-auto pt-6 border-t border-outline-variant/20">
                        <div className="h-12 bg-surface-container rounded-xl animate-pulse w-full" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="bg-surface-container-lowest rounded-2xl max-w-lg mx-auto text-center p-space-xl border border-outline-variant/20 shadow-sm">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-error-container text-on-error-container flex items-center justify-center">
                  <FiPackage className="w-7 h-7" />
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-2">{t.common.error}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
                  {language === 'en' ? 'Unable to load products. Please try again.' : 'تعذر تحميل المنتجات. يرجى المحاولة مرة أخرى.'}
                </p>
                <button onClick={fetchProducts} className="inline-flex items-center gap-2 px-space-lg py-3 rounded-xl bg-primary text-on-primary font-label-md text-label-md hover:bg-primary/90 transition-colors">
                  <FiRefreshCw className="w-4 h-4" />
                  {language === 'en' ? 'Retry' : 'إعادة المحاولة'}
                </button>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="glass-panel rounded-3xl max-w-lg mx-auto text-center p-space-xl">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-surface-container text-outline-variant flex items-center justify-center">
                  <FiSearch className="w-7 h-7" />
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-2">{t.common.noData}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {language === 'en' ? 'No products matched your current filter.' : 'لم يتم العثور على منتجات مطابقة لبحثك.'}
                </p>
              </div>
            ) : (
              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <StaggerItem key={product.id}>
                    <ProductCard
                      id={product.id}
                      name={language === 'en' ? product.name_en : product.name_ar}
                      category={language === 'en' ? (product.category?.name_en || '') : (product.category?.name_ar || '')}
                      description={language === 'en' ? product.short_description_en : product.short_description_ar}
                      image={product.image ?? null}
                      isFeatured={Boolean((product as any).is_featured ?? true)}
                    />
                  </StaggerItem>
                ))}
              </StaggerGrid>
            )}

          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Products;