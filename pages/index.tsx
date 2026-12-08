import { useEffect, useState } from "react";
import Link from "next/link";
import Layout from "@/components/Layout";
import { FadeIn, StaggerGrid, StaggerItem, motion, AnimatePresence } from "@/components/Motion";
import { PageLoader } from "@/components/Loading";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import api, { getAssetUrl } from "@/lib/api";
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from "@/lib/fallbackData";
import {
  FiArrowRight,
  FiAward,
  FiChevronDown,
  FiChevronUp,
  FiShield,
  FiStar,
  FiGlobe,
  FiBox,
  FiCheckCircle,
  FiTrendingUp
} from "react-icons/fi";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

interface Product {
  id: number;
  name_en: string;
  name_ar: string;
  short_description_en: string;
  short_description_ar: string;
  image: string | null;
  category: {
    name_en: string;
    name_ar: string;
  };
}

const CATEGORY_IMAGES: Record<string, string> = {
  herbs: "/images/category/Herbs.png",
  spices: "/images/category/Spices.png",
  seeds: "/images/category/Seeds.png",
  "dried-flowers": "/images/product/Rose_Petals.jpg",
  "herbal-teas": "/images/product/Hibiscus.jpg",
  botanicals: "/images/product/Echnacia.jpg",
};

const fallbackProducts: Product[] = FALLBACK_PRODUCTS.slice(0, 6).map((p) => ({
  id: Number(p.id),
  name_en: p.name_en,
  name_ar: p.name_ar,
  short_description_en: p.short_description_en,
  short_description_ar: p.short_description_ar,
  image: p.image || null,
  category: {
    name_en: p.category?.name_en || "Botanicals",
    name_ar: p.category?.name_ar || "نباتات",
  },
}));

const HERO_SHOWCASE: Record<
  string,
  {
    num: string;
    nameEn: string;
    nameAr: string;
    latin: string;
    tagEn: string;
    tagAr: string;
    image: string;
    category: string;
    editorial?: boolean;
  }[]
> = {
  all: [
    {
      num: "01",
      nameEn: "PEPPERMINT",
      nameAr: "النعناع الفلفلي",
      latin: "Mentha piperita",
      tagEn: "Cooling • Refreshing",
      tagAr: "منعش • عطري",
      image: "/images/hero/peppermint.jpg",
      category: "herbs",
      editorial: true,
    },
    {
      num: "02",
      nameEn: "CHAMOMILE",
      nameAr: "البابونج المصري",
      latin: "Matricaria chamomilla",
      tagEn: "Calming • Floral",
      tagAr: "زهري • مهدئ",
      image: "/images/hero/chamomile.jpg",
      category: "dried-flowers",
      editorial: true,
    },
    {
      num: "03",
      nameEn: "ROSEMARY",
      nameAr: "إكليل الجبل",
      latin: "Salvia rosmarinus",
      tagEn: "Woody • Aromatic",
      tagAr: "خشبي • فواح",
      image: "/images/hero/rosemary.jpg",
      category: "herbs",
      editorial: true,
    },
  ],
  leaves: [
    {
      num: "01",
      nameEn: "PEPPERMINT",
      nameAr: "النعناع الفلفلي",
      latin: "Mentha piperita",
      tagEn: "Cooling • Refreshing",
      tagAr: "منعش • عطري",
      image: "/images/hero/peppermint.jpg",
      category: "herbs",
      editorial: true,
    },
    {
      num: "02",
      nameEn: "SWEET BASIL",
      nameAr: "الريحان الحلو",
      latin: "Ocimum basilicum",
      tagEn: "Sweet • Essential Oil",
      tagAr: "زيوت طيارة عالية",
      image: "/images/product/BASIL.jpg",
      category: "herbs",
      editorial: false,
    },
    {
      num: "03",
      nameEn: "MARJORAM",
      nameAr: "البردقوش",
      latin: "Origanum majorana",
      tagEn: "Herbaceous • Fine Cut",
      tagAr: "عشبي • مفروك",
      image: "/images/product/Marjoram.jpg",
      category: "herbs",
      editorial: false,
    },
  ],
  blossoms: [
    {
      num: "01",
      nameEn: "CHAMOMILE",
      nameAr: "البابونج المصري",
      latin: "Matricaria chamomilla",
      tagEn: "Calming • Floral",
      tagAr: "زهري • فواح",
      image: "/images/hero/chamomile.jpg",
      category: "dried-flowers",
      editorial: true,
    },
    {
      num: "02",
      nameEn: "HIBISCUS",
      nameAr: "كركديه أسواني",
      latin: "Hibiscus sabdariffa",
      tagEn: "Ruby • Rich Color",
      tagAr: "ياقوتي • مركز",
      image: "/images/product/Hibiscus.jpg",
      category: "dried-flowers",
      editorial: false,
    },
    {
      num: "03",
      nameEn: "ROSE PETALS",
      nameAr: "بتلات الورد",
      latin: "Rosa damascena",
      tagEn: "Velvet • Tea Grade",
      tagAr: "فاخر • للشاي",
      image: "/images/product/Rose_Petals.jpg",
      category: "dried-flowers",
      editorial: false,
    },
  ],
  seeds: [
    {
      num: "01",
      nameEn: "FENNEL",
      nameAr: "بذور الشمر",
      latin: "Foeniculum vulgare",
      tagEn: "Sweet • Sortex 99.5%",
      tagAr: "فرز إلكتروني • حلو",
      image: "/images/product/Fennel.jpg",
      category: "seeds",
      editorial: false,
    },
    {
      num: "02",
      nameEn: "ANISE SEEDS",
      nameAr: "بذور اليانسون",
      latin: "Pimpinella anisum",
      tagEn: "Soothing • Tea Grade",
      tagAr: "مهدئ • درجة شاي",
      image: "/images/product/Anise.jpg",
      category: "herbal-teas",
      editorial: false,
    },
    {
      num: "03",
      nameEn: "BLACK CUMIN",
      nameAr: "حبة البركة",
      latin: "Nigella sativa",
      tagEn: "Cold Press • Pure",
      tagAr: "عصر بارد • نقي",
      image: "/images/product/Black_Cumin.jpg",
      category: "seeds",
      editorial: false,
    },
  ],
};

const Home = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const page = t.homePage;

  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [heroFilter, setHeroFilter] = useState<'all' | 'leaves' | 'blossoms' | 'seeds'>('all');
  const [navCategories, setNavCategories] = useState<{ order: number; slug: string; label: string; id: any }[]>([]);

  useEffect(() => {
    fetchFeaturedProducts();
    fetchTestimonials();
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [language]);

  const testimonialItems = testimonials.length > 0 ? testimonials : page.testimonialsItems;

  const fetchCategories = async () => {
    const slugToKey: Record<string, string> = {
      herbs: t.nav.herbs,
      spices: t.nav.spices,
      seeds: t.nav.seeds,
      "dried-flowers": t.nav.driedFlowers,
      "herbal-teas": t.nav.herbalTeas,
      botanicals: t.nav.botanicals,
    };
    const buildFallback = () =>
      FALLBACK_CATEGORIES.map((c, idx) => ({
        order: idx,
        slug: c.slug,
        id: c.id,
        label: slugToKey[c.slug] || (language === "en" ? c.name_en : c.name_ar),
      }));

    try {
      const res = await api.get("/categories", { timeout: 2500 });
      const data = res.data?.data || res.data || [];
      if (Array.isArray(data) && data.length > 0) {
        setNavCategories(
          data
            .filter((c: any) => c.is_active !== false)
            .map((c: any) => ({
              order: c.order ?? 0,
              slug: c.slug,
              id: c.id ?? c._id,
              label: slugToKey[c.slug] || (language === "en" ? c.name_en : c.name_ar),
            }))
            .sort((a: any, b: any) => a.order - b.order)
        );
      } else {
        setNavCategories(buildFallback());
      }
    } catch {
      setNavCategories(buildFallback());
    }
  };

  const fetchTestimonials = async () => {
    try {
      const response = await api.get("/testimonials", { timeout: 2500 });
      const data = response.data?.data || response.data || [];
      setTestimonials(Array.isArray(data) ? data : []);
    } catch {
      setTestimonials([]);
    }
  };

  const fetchFeaturedProducts = async () => {
    try {
      const response = await api.get("/products", { timeout: 2500 });
      const products = response.data.data?.slice(0, 6) || [];
      setFeaturedProducts(products.length ? products : fallbackProducts);
    } catch {
      setFeaturedProducts(fallbackProducts);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title={t.home.heroTitle}>
      <div className={`flex flex-col w-full ${language === 'ar' ? 'rtl' : ''}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>

        {/* HERO SECTION */}
        <section className="relative w-full min-h-[88vh] flex items-center bg-background overflow-hidden pt-28 lg:pt-32 pb-16 lg:pb-24">
          <div className="max-w-[1360px] w-full mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

              {/* Left Column: Editorial Headline + CTAs + Filter Pills */}
              <FadeIn className="lg:col-span-5 flex flex-col items-start">
                <div className="inline-flex items-center gap-2 text-secondary font-label-sm text-xs md:text-[13px] font-bold tracking-[0.16em] uppercase mb-5">
                  <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
                  </svg>
                  <span>
                    {language === 'en'
                      ? 'FARM-DIRECT • 100% PURE BOTANICALS'
                      : 'من المزرعة مباشرة • نباتات طبيعية 100٪'}
                  </span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] xl:text-[62px] font-bold tracking-tight text-on-background leading-[1.08] mb-6">
                  {language === 'en' ? (
                    <>
                      Sustainably Grown
                      <br />
                      Herbs, Harvested at
                      <br />
                      <span className="italic font-semibold text-secondary">
                        Peak Potency
                      </span>
                    </>
                  ) : (
                    <>
                      أعشاب مصرية مزروعة باستدامة،
                      <br />
                      ومحصودة في{' '}
                      <span className="italic font-bold text-secondary">
                        ذروة جودتها
                      </span>
                    </>
                  )}
                </h1>

                <p className="font-body-lg text-base lg:text-lg text-on-surface-variant max-w-lg mb-8 leading-relaxed">
                  {language === 'en'
                    ? 'Direct-from-farm whole leaf herbs, dried blossoms, and aromatic botanicals graded for exceptional aroma, color, and essential oil retention.'
                    : 'أوراق أعشاب كاملة وزهور مجففة ونباتات عطرية مباشرة من مزارع مصر، مفروزة بعناية لضمان أعلى تركيز للزيوت العطرية واللون والنقاء.'}
                </p>

                <div className="flex flex-wrap items-center gap-4 mb-10">
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center rounded-full bg-secondary hover:bg-secondary/90 text-on-secondary font-bold text-sm lg:text-base px-7 py-3.5 shadow-md shadow-secondary/20 transition-all duration-200 hover:scale-[1.02]"
                  >
                    {language === 'en' ? 'Browse All Herbs' : 'تصفح جميع الأعشاب'}
                  </Link>
                  <Link
                    href="/catalog"
                    className="inline-flex items-center justify-center rounded-full bg-transparent text-on-background border border-outline-variant/90 hover:border-primary hover:bg-primary hover:text-on-primary font-bold text-sm lg:text-base px-7 py-3.5 transition-all duration-200"
                  >
                    {language === 'en' ? 'Request Catalog' : 'طلب الكتالوج'}
                  </Link>
                </div>

                {/* Filter by Type Strip */}
                <div className="pt-6 border-t border-outline-variant/40 flex flex-wrap items-center gap-2 w-full max-w-xl">
                  <span className="text-xs sm:text-sm font-medium text-on-surface-variant me-1">
                    {language === 'en' ? 'Filter by Type:' : 'تصفية حسب النوع:'}
                  </span>
                  {(
                    [
                      { id: 'all', en: 'All Herbs', ar: 'جميع الأعشاب' },
                      { id: 'leaves', en: 'Whole Leaves', ar: 'الأوراق الكاملة' },
                      { id: 'blossoms', en: 'Dried Blossoms', ar: 'الزهور المجففة' },
                      { id: 'seeds', en: 'Seeds & Spices', ar: 'البذور والتوابل' },
                    ] as const
                  ).map((tab) => {
                    const active = heroFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setHeroFilter(tab.id)}
                        className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors duration-200 ${
                          active
                            ? 'text-on-primary border-transparent'
                            : 'bg-surface-container-lowest/90 text-on-surface-variant border-outline-variant/60 hover:border-secondary hover:text-secondary'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="activeHeroFilterPill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-primary shadow-sm -z-0"
                          />
                        )}
                        <span className="relative z-10">{language === 'en' ? tab.en : tab.ar}</span>
                      </button>
                    );
                  })}
                </div>
              </FadeIn>

              {/* Right Column: Staggered Botanical Triptych Cards + Purity Capsule */}
              <div className="lg:col-span-7 w-full relative">
                {/* Soft ambient glow behind the triptych */}
                <div className="absolute -inset-4 -z-10 pointer-events-none">
                  <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-secondary/12 blur-[85px]" />
                  <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-primary/10 blur-[95px]" />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={heroFilter}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6 items-end pt-6 sm:pt-12"
                  >
                    {HERO_SHOWCASE[heroFilter].map((card, idx) => (
                      <div
                        key={`${heroFilter}-${card.num}`}
                        className={idx === 1 ? '-translate-y-2.5 sm:-translate-y-7' : ''}
                      >
                        <motion.div
                          initial={{ opacity: 0, y: 20, scale: 0.96 }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                          }}
                          transition={{
                            duration: 0.5,
                            delay: idx * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          whileHover={{
                            y: -8,
                            transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
                          }}
                          className="will-change-transform"
                        >
                          <Link
                            href={`/products?category=${card.category}`}
                            className={`group relative block bg-surface-container-lowest rounded-xl sm:rounded-[1.35rem] overflow-hidden border transition-shadow duration-500 ${
                              idx === 1
                                ? 'border-secondary/40 shadow-[0_18px_42px_-12px_rgba(23,44,33,0.16)] dark:shadow-[0_24px_56px_-12px_rgba(0,0,0,0.7)]'
                                : 'border-outline-variant/70 shadow-[0_14px_34px_-14px_rgba(23,44,33,0.12)] dark:shadow-[0_18px_42px_-14px_rgba(0,0,0,0.55)]'
                            } hover:border-secondary/60`}
                          >
                            <div
                              className={`relative aspect-[3/3.45] sm:aspect-[3/3.65] w-full overflow-hidden ${
                                card.editorial === false
                                  ? 'bg-[#efeae0] dark:bg-[#ddd5c4] p-2 sm:p-3 flex items-center justify-center'
                                  : 'bg-surface-container-low'
                              }`}
                            >
                              <img
                                src={card.image}
                                alt={language === 'en' ? card.nameEn : card.nameAr}
                                className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
                                  card.editorial === false
                                    ? 'object-contain mix-blend-multiply'
                                    : 'object-cover'
                                }`}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                            </div>
                            <div className="p-2 sm:p-4 lg:p-5 text-start bg-surface-container-lowest border-t border-outline-variant/25">
                              <h3 className="font-serif text-[10px] sm:text-sm lg:text-[15px] font-bold text-on-background tracking-wide group-hover:text-secondary transition-colors flex items-baseline gap-1 sm:gap-1.5 leading-tight">
                                <span className="font-sans text-[9px] sm:text-[13px] font-bold tabular-nums text-secondary shrink-0">
                                  {card.num}
                                </span>
                                <span className="font-sans text-[9px] sm:text-xs text-outline shrink-0">/</span>
                                <span className="truncate">{language === 'en' ? card.nameEn : card.nameAr}</span>
                              </h3>
                              <p className="text-[9px] sm:text-xs italic text-on-surface-variant mt-0.5 sm:mt-1 mb-1.5 sm:mb-3 truncate">
                                {card.latin}
                              </p>
                              <span className="inline-flex items-center max-w-full truncate px-1.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-surface-container-low text-[8px] sm:text-[11px] font-medium text-on-surface-variant border border-outline-variant/60 group-hover:border-secondary/45 transition-colors">
                                {language === 'en' ? card.tagEn : card.tagAr}
                              </span>
                            </div>
                          </Link>
                        </motion.div>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4 sm:mt-2 flex justify-center"
                >
                  <div className="inline-flex items-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-surface-container-lowest/95 backdrop-blur-md border border-outline-variant/60 shadow-[0_10px_28px_-6px_rgba(23,44,33,0.08)] dark:shadow-[0_10px_28px_-6px_rgba(0,0,0,0.45)] text-[11px] sm:text-sm font-medium text-on-surface-variant text-center">
                    <span className="w-2 h-2 rounded-full bg-secondary animate-pulse shrink-0" />
                    <span>
                      {language === 'en'
                        ? 'Current Harvest • 99.6% Purity Certified • Non-GMO'
                        : 'حصاد الموسم الحالي • نقاء معتمد 99.6٪ • غير معدل وراثياً'}
                    </span>
                  </div>
                </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* TRUST BENTO STRIP: Floating Glassmorphic Cards */}
        <section className="w-full relative z-20 -mt-4 lg:-mt-8 pb-10">
          <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {page.featureCards.map((feature, index) => (
                <div key={index} className="glass-card rounded-3xl flex items-start gap-4 p-6 group hover:-translate-y-1.5 cursor-pointer">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/12 border border-secondary/20 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-on-secondary group-hover:scale-110 transition-all duration-300 shrink-0 shadow-sm">
                    {index === 0 ? <FiCheckCircle className="text-xl" /> : index === 1 ? <FiGlobe className="text-xl" /> : <FiTrendingUp className="text-xl" />}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-on-surface mb-1 text-base lg:text-lg group-hover:text-secondary transition-colors">{feature.title}</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant line-clamp-2 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
              <div className="glass-card rounded-3xl flex items-start gap-4 p-6 group hover:-translate-y-1.5 cursor-pointer">
                <div className="w-12 h-12 rounded-2xl bg-secondary/12 border border-secondary/20 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-on-secondary group-hover:scale-110 transition-all duration-300 shrink-0 shadow-sm">
                  <FiBox className="text-xl" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-on-surface mb-1 text-base lg:text-lg group-hover:text-secondary transition-colors">
                    {language === 'en' ? 'Global Logistics' : 'شحن عالمي'}
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant line-clamp-2 leading-relaxed">
                    {language === 'en' ? 'FCL & LCL from major Egyptian ports.' : 'شحن كلي وجزئي من موانئ مصر.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES MOSAIC: Glassmorphic Botanical Showcase */}
        <section className="relative w-full bg-background py-20 lg:py-28 overflow-hidden">
          <div className="pointer-events-none absolute top-0 left-1/3 w-[520px] h-[520px] rounded-full bg-secondary/8 blur-[120px]" />
          <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="glass-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-secondary font-bold tracking-[0.18em] uppercase text-xs mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                {page.promoTitleBefore} {page.promoTitleHighlight}
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-on-background tracking-tight mb-5 leading-tight">
                {page.promoDescription}
              </h2>
              <p className="text-base lg:text-lg text-on-surface-variant">
                {language === 'en' ? 'Curated from the finest Egyptian soils, processed in our state-of-the-art facilities.' : 'منتقاة من أفضل الأراضي المصرية، ومعالجة في منشآتنا المتطورة.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
              {navCategories.slice(0, 5).map((cat, idx) => (
                <Link
                  href={`/products?category=${cat.id}`}
                  key={cat.slug}
                  className={`group relative rounded-[2rem] overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 border border-outline-variant/40 ${idx === 0 ? 'lg:col-span-2 lg:row-span-2' : ''}`}
                >
                  <img
                    src={CATEGORY_IMAGES[cat.slug] || "/images/category/all.jpeg"}
                    alt={cat.label}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081710]/90 via-[#081710]/30 to-transparent group-hover:from-[#0c261a]/95 transition-colors duration-700" />

                  <div className="absolute bottom-4 left-4 right-4 p-5 rounded-2xl bg-black/35 backdrop-blur-xl border border-white/15 flex items-center justify-between gap-4 z-10">
                    <div>
                      <span className="text-[#f7ba88] font-bold tracking-widest uppercase text-[11px] mb-1 block">
                        {language === 'en' ? 'Category' : 'فئة'} 0{idx + 1}
                      </span>
                      <h3 className="font-serif text-xl lg:text-2xl font-bold text-white">{cat.label}</h3>
                    </div>
                    <div className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white group-hover:bg-secondary group-hover:border-secondary group-hover:scale-110 shadow-lg transition-all duration-300 shrink-0">
                      <FiArrowRight className={`text-lg ${language === 'ar' ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED PRODUCTS: Frosted Studio Staging */}
        <section className="relative w-full bg-surface-container-low/70 py-24 lg:py-32 border-y border-outline-variant/30 overflow-hidden" id="featured-products">
          <div className="pointer-events-none absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/8 blur-[130px]" />
          <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin relative z-10">

            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <span className="text-secondary font-bold tracking-[0.18em] uppercase text-xs mb-3 block">
                  {language === 'en' ? 'Export Portfolio' : 'محفظة التصدير'}
                </span>
                <h2 className="font-serif text-4xl lg:text-5xl font-bold text-on-background tracking-tight mb-4">
                  {t.home.featuredProducts}
                </h2>
                <p className="text-base lg:text-lg text-on-surface-variant max-w-md">
                  {language === 'en' ? 'Discover our highest-grade exports, ready for immediate global shipment.' : 'اكتشف أعلى صادراتنا جودة، جاهزة للشحن العالمي الفوري.'}
                </p>
              </div>
              <Link href="/products" className="glass-pill inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-on-background font-bold hover:bg-secondary hover:text-on-secondary hover:border-secondary transition-all">
                <span>{t.common.viewAll}</span>
                <FiArrowRight className={language === 'ar' ? 'rotate-180' : ''} />
              </Link>
            </div>

            {loading ? (
              <PageLoader className="min-h-[320px]" />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {featuredProducts.map((product) => (
                  <Link href={`/products/${product.id}`} key={product.id} className="glass-card rounded-3xl p-4 sm:p-5 flex flex-col relative overflow-hidden group hover:-translate-y-2.5">
                    <div className="relative h-60 rounded-2xl product-stage p-3 flex items-center justify-center mb-5">
                      {product.image ? (
                        <img
                          src={getAssetUrl(product.image)}
                          alt={language === "en" ? product.name_en : product.name_ar}
                          loading="lazy"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = "/images/category/all.jpeg";
                          }}
                          className="w-full h-full object-contain product-stage-img group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <FiAward className="h-16 w-16 text-outline-variant group-hover:text-secondary transition-colors duration-500" />
                        </div>
                      )}
                      <div className="absolute top-3.5 left-3.5 glass-pill px-3.5 py-1.5 rounded-full text-[11px] font-bold text-primary group-hover:bg-secondary group-hover:text-on-secondary group-hover:border-secondary transition-colors duration-300">
                        {language === "en" ? product.category.name_en : product.category.name_ar}
                      </div>
                    </div>

                    <div className="px-1.5 flex flex-col flex-grow">
                      <h3 className="font-serif text-xl lg:text-2xl font-bold text-on-background mb-2.5 line-clamp-2 group-hover:text-secondary transition-colors duration-300">
                        {language === "en" ? product.name_en : product.name_ar}
                      </h3>
                      <p className="text-sm md:text-base text-on-surface-variant mb-6 line-clamp-2 flex-grow leading-relaxed">
                        {language === "en" ? product.short_description_en : product.short_description_ar}
                      </p>

                      <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between mt-auto">
                        <span className="font-bold text-xs text-secondary uppercase tracking-widest group-hover:text-primary transition-colors duration-300">
                          {language === 'en' ? 'View Specifications' : 'عرض المواصفات'}
                        </span>
                        <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-secondary group-hover:text-on-secondary transition-all duration-300">
                          <FiArrowRight className={`text-base transition-transform ${language === 'ar' ? 'group-hover:-translate-x-1 rotate-180' : 'group-hover:translate-x-1'}`} />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* TESTIMONIALS: Glassmorphic Carousel */}
        <section className="relative overflow-hidden bg-background py-24 lg:py-32">
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] rounded-full bg-secondary/8 blur-[130px]" />
          <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin relative z-10">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <span className="glass-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-label-sm text-xs uppercase tracking-[0.18em] text-secondary font-bold mb-5">
                {page.testimonialsBadge}
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-on-background tracking-tight mb-5">
                {page.testimonialsTitle}
              </h2>
              <p className="text-base lg:text-lg text-on-surface-variant max-w-xl mx-auto">
                {page.testimonialsDescription}
              </p>
            </div>

            <Swiper
              key={language}
              modules={[Autoplay, Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              loop
              dir={language === 'ar' ? 'rtl' : 'ltr'}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              pagination={{ clickable: true, bulletClass: "swiper-pagination-bullet !w-3 !h-3 !bg-outline-variant !opacity-100", bulletActiveClass: "!bg-secondary !w-8" }}
              className="!pb-20"
            >
              {testimonialItems.map((item: any, idx: number) => (
                <SwiperSlide key={idx} className="h-auto py-3 px-1">
                  <div className="glass-card rounded-3xl p-8 md:p-9 h-full flex flex-col justify-between hover:-translate-y-2 group">
                    <div>
                      <div className="flex items-center gap-1 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <FiStar key={i} className={`w-4 h-4 ${i < (item?.rating || 5) ? "text-secondary fill-secondary" : "text-surface-container-highest"}`} />
                        ))}
                      </div>
                      <p className="text-lg font-serif text-on-background leading-relaxed mb-8 italic">
                        "{item?.text_en ? (language === "en" ? item.text_en : item.text_ar) : item?.text}"
                      </p>
                    </div>
                    <div className="flex items-center gap-4 pt-6 border-t border-outline-variant/30">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center font-bold text-lg shrink-0 shadow-sm">
                        {item?.name?.charAt(0) || "C"}
                      </div>
                      <div>
                        <p className="font-bold text-on-background text-sm md:text-base">{item?.name}</p>
                        <p className="text-xs md:text-sm text-on-surface-variant">{item?.role}</p>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>

        {/* FAQ: Frosted Side-by-Side Layout */}
        <section className="relative w-full bg-surface-container-low/80 py-24 lg:py-32 border-t border-outline-variant/25 overflow-hidden">
          <div className="pointer-events-none absolute top-0 right-1/4 w-96 h-96 rounded-full bg-secondary/8 blur-[120px]" />
          <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

              <div className="lg:col-span-4 lg:sticky lg:top-32">
                <span className="glass-pill inline-flex items-center px-3.5 py-1.5 rounded-full font-label-sm text-xs uppercase tracking-[0.18em] text-secondary font-bold mb-5">
                  {page.faqBadge || 'B2B Export FAQ'}
                </span>
                <h2 className="font-serif text-4xl lg:text-5xl font-bold text-on-background tracking-tight mb-6 leading-tight">
                  {page.faqTitle}
                </h2>
                <p className="text-base lg:text-lg text-on-surface-variant mb-10 leading-relaxed">
                  {page.faqDescription}
                </p>

                <div className="glass-panel p-8 rounded-3xl">
                  <div className="w-12 h-12 bg-secondary/15 text-secondary border border-secondary/20 rounded-2xl flex items-center justify-center mb-6">
                    <FiShield className="text-2xl" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-on-background mb-2">{page.faqCardTitle}</h3>
                  <p className="text-on-surface-variant mb-6 text-sm leading-relaxed">{page.faqCardDescription}</p>
                  <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 w-full justify-center bg-secondary text-on-secondary font-bold rounded-full hover:bg-secondary/90 transition-all shadow-md shadow-secondary/20">
                    {page.faqCardCta}
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="flex flex-col gap-4">
                  {page.faqs.map((faq, index) => (
                    <div
                      key={index}
                      className={`glass-card rounded-3xl px-6 md:px-8 transition-all duration-300 ${faqOpen === index ? 'border-secondary/50 shadow-lg' : ''}`}
                    >
                      <button
                        className="flex w-full items-center justify-between gap-5 py-6 text-start font-bold text-lg md:text-xl text-on-background hover:text-secondary transition-colors group"
                        onClick={() => setFaqOpen(faqOpen === index ? null : index)}
                      >
                        <span className="pe-4 leading-snug">{faq.question}</span>
                        <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${faqOpen === index ? 'bg-secondary text-on-secondary rotate-180 shadow-sm' : 'bg-surface-container text-on-surface-variant group-hover:bg-secondary/15 group-hover:text-secondary'}`}>
                          <FiChevronDown className="text-xl" />
                        </div>
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-500 ease-in-out ${faqOpen === index ? 'max-h-96 opacity-100 pb-7' : 'max-h-0 opacity-0'}`}
                      >
                        <p className="text-base md:text-lg text-on-surface-variant leading-relaxed max-w-3xl">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </Layout>
  );
};

export default Home;
