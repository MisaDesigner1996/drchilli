import React, { useEffect, useState } from 'react';
import {
  Heart,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
} from 'lucide-react';
import {
  Product,
  CollectionCategory,
  CurrencyConfig,
  formatPrice,
} from '../../data/catalog';
import {
  VANCE_PRODUCT_META,
  getVanceProductImageProps,
} from '../../data/vanceCatalog';
import { VANCE_EDITORIAL_VISUALS } from '../../data/vanceVisuals';
import { VanceExclusiveServices } from './VanceExclusiveServices';
import { VanceFooter } from './VanceFooter';

interface VanceProductDetailPageProps {
  product: Product;
  products: Product[];
  initialSwatchName?: string;
  currency: CurrencyConfig;
  lang?: 'en' | 'ar';
  savedIds: string[];
  recentlyViewedIds: string[];
  onToggleSave: (productId: string) => void;
  onAddToCart: (
    product: Product,
    swatchName: string,
    variantName: string,
    quantity: number
  ) => void;
  onExpressCheckout: (
    product: Product,
    swatchName: string,
    variantName: string
  ) => void;
  onSelectProduct: (product: Product, swatchName?: string) => void;
  onSelectCollection: (cat: CollectionCategory) => void;
  onOpenModal: (modal: 'trade' | 'account' | 'materials') => void;
}

export const VanceProductDetailPage: React.FC<VanceProductDetailPageProps> = ({
  product,
  products,
  initialSwatchName,
  currency,
  lang = 'en',
  savedIds,
  recentlyViewedIds,
  onToggleSave,
  onAddToCart,
  onExpressCheckout,
  onSelectProduct,
  onSelectCollection,
  onOpenModal,
}) => {
  const isAr = lang === 'ar';
  const meta = VANCE_PRODUCT_META[product.id];
  const [selectedSwatch, setSelectedSwatch] = useState(
    initialSwatchName || product.swatches[0].name
  );
  const [selectedSize, setSelectedSize] = useState(product.variants[0]);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [recTab, setRecTab] = useState<'like' | 'recent'>('like');
  const [recOffset, setRecOffset] = useState(0);
  const [mobileSlide, setMobileSlide] = useState(0);

  useEffect(() => {
    setSelectedSwatch(initialSwatchName || product.swatches[0].name);
    setSelectedSize(product.variants[0]);
    setExpandedRow(null);
    setMobileSlide(0);
  }, [product, initialSwatchName]);

  const gallery = meta?.galleryImages || product.gallery || [product.image];
  const isSaved = savedIds.includes(product.id);
  const heatDots = meta?.heatDots ?? 3;

  const infoRows = [
    {
      key: 'details',
      title: isAr ? 'المكونات والتفاصيل' : 'Ingredients & Prescription Details',
      body: `${product.description} ${product.dimensionsFront.width}. Crafted from ${product.materials.join(' · ')}.`,
    },
    {
      key: 'heat',
      title: isAr ? 'درجة الحرارة والنكهة' : 'Heat Level & Flavor Profile',
      body: `Rated ${heatDots}/5 on the Dr. Chilli heat scale (${meta?.heelHeight || 'Hot'}). Balanced with real chillies so heat never hides flavor.`,
    },
    {
      key: 'pairings',
      title: isAr ? 'أفكار للتقديم والوصفات' : 'Pair It With & Recipes',
      body: 'Ideal over charcoal-grilled chicken, shawarma wraps, crispy breakfast eggs, machboos, and warm mezze platters.',
    },
    {
      key: 'delivery',
      title: isAr ? 'التوصيل في البحرين' : 'Bahrain Local Delivery',
      body: 'Same-day and next-day chilled/ambient courier delivery across Manama, Riffa, Muharraq, Saar, Amwaj & all of Bahrain.',
    },
    {
      key: 'stockists',
      title: isAr ? 'مواقع البيع في البحرين' : 'Find In Bahrain Stockists',
      body: 'Available at select gourmet markets, specialty spice counters, and our Seef & Adliya partner kitchen.',
    },
    {
      key: 'contact',
      title: isAr ? 'تواصل معنا' : 'Contact Dr. Chilli',
      body: isAr
        ? 'للاستفسارات، توريد المطاعم، أو طلبات الهدايا: hello@drchilli.bh · الموبايل: 37727227 973+ · الهاتف الثابت: 77989999 973+.'
        : 'Questions on wholesale, restaurant supply, or custom gift boxes? Reach us at hello@drchilli.bh · Mobile: +973 37727227 · Landline: +973 77989999.',
    },
  ];

  const recommendationSource =
    recTab === 'recent'
      ? recentlyViewedIds
          .map((id) => products.find((p) => p.id === id))
          .filter((p): p is Product => Boolean(p))
          .filter((p) => p.id !== product.id)
      : products.filter((p) => p.id !== product.id);

  const fallbackList =
    recommendationSource.length > 0
      ? recommendationSource
      : products.filter((p) => p.id !== product.id);

  const maxOffset = Math.max(0, fallbackList.length - 4);
  const visibleRecs = fallbackList.slice(recOffset, recOffset + 4);

  return (
    <div className="bg-[#FFFFFF] text-[#111111]">
      {/* Breadcrumb Bar */}
      <nav
        aria-label="Breadcrumb"
        className="px-5 md:px-7 py-3.5 text-[11px] text-[#555555] flex items-center gap-2 border-b border-[#F2F2F2]"
      >
        <button
          type="button"
          onClick={() => onSelectCollection('All')}
          className="hover:text-[#111111] cursor-pointer"
        >
          {isAr ? 'الرئيسية' : 'Home'}
        </button>
        <span className="text-[#BBBBBB]">|</span>
        <button
          type="button"
          onClick={() => onSelectCollection('All')}
          className="hover:text-[#111111] cursor-pointer"
        >
          {isAr ? 'المتجر' : 'Shop'}
        </button>
        <span className="text-[#BBBBBB]">|</span>
        <button
          type="button"
          onClick={() => onSelectCollection(product.category)}
          className="hover:text-[#111111] cursor-pointer"
        >
          {product.collection}
        </button>
        <span className="text-[#BBBBBB]">|</span>
        <span className="text-[#111111]">
          {isAr && meta ? meta.arabicName : product.name}
        </span>
      </nav>

      {/* Main Two-Column PDP Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Vertical Stacked Studio Gallery on Desktop / Swipeable Strip on Mobile */}
        <div className="lg:col-span-6">
          {/* Desktop Vertical Stack */}
          <div className="hidden lg:flex flex-col gap-1 bg-white">
            {gallery.map((imgSrc, idx) => {
              const imgProps = getVanceProductImageProps(product.id, imgSrc);
              return (
                <div
                  key={`${product.id}-gal-${idx}`}
                  className="w-full bg-[#F5F5F5] aspect-[3/4] flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={imgSrc}
                    alt={`${product.name} view ${idx + 1}`}
                    style={imgProps.style}
                    className={`w-full h-full ${imgProps.className}`}
                  />
                </div>
              );
            })}
          </div>

          {/* Mobile Horizontal Carousel */}
          <div className="lg:hidden relative bg-[#F5F5F5] aspect-[3/4] overflow-hidden">
            {(() => {
              const activeImg = gallery[mobileSlide % gallery.length];
              const imgProps = getVanceProductImageProps(product.id, activeImg);
              return (
                <img
                  src={activeImg}
                  alt={product.name}
                  style={imgProps.style}
                  className={`w-full h-full ${imgProps.className}`}
                />
              );
            })()}
            <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-1.5">
              {gallery.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`View angle ${idx + 1}`}
                  onClick={() => setMobileSlide(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    mobileSlide === idx ? 'w-5 bg-[#111111]' : 'w-1.5 bg-black/25'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Sticky Purchase Module + Details + Mini Carousel */}
        <div className="lg:col-span-6 px-5 sm:px-10 lg:px-16 py-6 lg:py-8">
          <div className="lg:sticky lg:top-[104px] max-w-[500px] mx-auto space-y-5">
            {/* Status Tag & 5-Dot Heat Meter */}
            <div className="flex items-center justify-between gap-4">
              {meta?.statusTag ? (
                <span className="inline-block bg-[#F3F3F3] text-[#333333] text-[10px] px-2 py-0.5 tracking-[0.02em]">
                  {meta.statusTag}
                </span>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-1.5" aria-label={`Heat rating ${heatDots} out of 5`}>
                <span className="text-[10px] uppercase tracking-[0.06em] text-[#555555] mr-1">
                  {meta?.heelHeight || 'Hot'}
                </span>
                {[1, 2, 3, 4, 5].map((dot) => (
                  <span
                    key={dot}
                    className={`w-2 h-2 rounded-full ${
                      dot <= heatDots
                        ? meta?.heelHeight === 'Extreme'
                          ? 'bg-[#FF5A1F]'
                          : meta?.heelHeight === 'Mild'
                          ? 'bg-[#C9A24B]'
                          : 'bg-[#D7191F]'
                        : 'bg-[#DCDCDC]'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Title & Wishlist Heart */}
            <div className="space-y-1">
              <div className="flex items-start justify-between gap-4">
                <h1 className="text-[19px] font-semibold tracking-[0.01em] text-[#111111]">
                  {product.name}
                  {meta ? ` · ${meta.arabicName}` : ''}
                </h1>
                <button
                  type="button"
                  onClick={() => onToggleSave(product.id)}
                  aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
                  className="p-1 text-[#111111] hover:opacity-65 cursor-pointer"
                >
                  <Heart
                    className={`w-[18px] h-[18px] stroke-[1.5] ${
                      isSaved ? 'fill-[#D7191F] text-[#D7191F]' : ''
                    }`}
                  />
                </button>
              </div>
              <p className="text-[13px] text-[#333333]">
                {isAr && meta ? meta.subtitleAr : meta?.subtitle || product.collection}
              </p>
              <p className="text-[13px] font-medium text-[#111111] tabular-nums pt-0.5">
                {formatPrice(product.priceUsd, currency, false)}
              </p>
            </div>

            {/* Heat Tier / Edition Thumbnails */}
            <div className="pt-2 space-y-2.5">
              <p className="text-[12px] text-[#333333]">
                <span className="font-semibold text-[#111111] mr-2">
                  {isAr ? 'الفئة' : 'Heat Tier'}
                </span>
                {selectedSwatch}
              </p>
              <div className="flex items-center gap-2.5">
                {product.swatches.map((sw, idx) => {
                  const isActive = sw.name === selectedSwatch;
                  const thumbImg =
                    idx === 0
                      ? product.image
                      : gallery[idx % gallery.length] || product.image;
                  const thumbProps = getVanceProductImageProps(product.id, thumbImg);
                  return (
                    <button
                      key={sw.name}
                      type="button"
                      onClick={() => setSelectedSwatch(sw.name)}
                      className={`w-[58px] h-[70px] bg-[#EAEAEA] p-1 flex items-center justify-center border transition-colors overflow-hidden cursor-pointer ${
                        isActive
                          ? 'border-[#D7191F]'
                          : 'border-transparent hover:border-[#AAAAAA]'
                      }`}
                    >
                      <img
                        src={thumbImg}
                        alt={sw.name}
                        style={thumbProps.style}
                        className={`w-full h-full ${thumbProps.className}`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottle / Jar Size Selector */}
            {product.variants.length > 1 && (
              <div className="pt-1 space-y-2">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-[#111111]">
                    {isAr ? 'الحجم' : 'Bottle / Jar Size'}
                  </span>
                  <span className="text-[#666666]">
                    {isAr ? 'إنتاج البحرين' : 'Small Batch Bahrain'}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {product.variants.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setSelectedSize(v)}
                      className={`h-[36px] text-[12px] border transition-colors cursor-pointer ${
                        selectedSize === v
                          ? 'border-[#111111] bg-[#111111] text-white font-semibold'
                          : 'border-[#DCDCDC] bg-white text-[#111111] hover:border-[#888888]'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Discover More From This Collection */}
            <button
              type="button"
              onClick={() => onSelectCollection(product.category)}
              className="w-full py-2.5 flex items-center justify-between text-[12px] font-semibold text-[#111111] hover:opacity-70 border-b border-[#EFEFEF] cursor-pointer"
            >
              <span>
                {isAr ? 'اكتشف المزيد من هذه المجموعة' : 'Explore More From This Heat Range'}
              </span>
              <ChevronRight className={`w-4 h-4 stroke-[1.4] ${isAr ? 'rotate-180' : ''}`} />
            </button>

            {/* Packaging Note & Dual CTAs */}
            <div className="space-y-2.5 pt-1">
              <p className="text-center text-[11px] text-[#333333]">
                {isAr
                  ? 'توصيل سريع إلى جميع مناطق البحرين.'
                  : 'Delivered across Bahrain · Small batch crafted.'}
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onAddToCart(product, selectedSwatch, selectedSize, 1)}
                  className="h-[44px] bg-[#D7191F] text-white text-[11px] font-semibold uppercase tracking-[0.09em] hover:bg-[#9E0F14] transition-colors cursor-pointer"
                >
                  {isAr ? 'أضف إلى الحقيبة' : 'ADD TO BAG'}
                </button>
                <button
                  type="button"
                  onClick={() => onExpressCheckout(product, selectedSwatch, selectedSize)}
                  className="h-[44px] bg-white border border-[#111111] text-[#111111] flex items-center justify-center gap-1 text-[13px] font-semibold hover:bg-[#F7F7F7] transition-colors cursor-pointer"
                >
                  <span>{isAr ? 'شراء سريع' : 'EXPRESS CHECKOUT'}</span>
                </button>
              </div>
            </div>

            {/* 6 Expandable Info & Service Rows */}
            <div className="pt-2 divide-y divide-[#EFEFEF] border-t border-b border-[#EFEFEF]">
              {infoRows.map((row) => {
                const isOpen = expandedRow === row.key;
                return (
                  <div key={row.key}>
                    <button
                      type="button"
                      onClick={() => setExpandedRow(isOpen ? null : row.key)}
                      className="w-full py-3 flex items-center justify-between text-left text-[12px] text-[#111111] hover:opacity-75 cursor-pointer"
                    >
                      <span>{row.title}</span>
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 stroke-[1.5]" />
                      ) : (
                        <ChevronRight className={`w-3.5 h-3.5 stroke-[1.5] ${isAr ? 'rotate-180' : ''}`} />
                      )}
                    </button>
                    {isOpen && (
                      <p className="pb-3 text-[12px] leading-[1.6] text-[#555555]">
                        {row.body}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Embedded "Pair It With / Recently viewed" Mini Carousel */}
            <div className="pt-2">
              <div className="flex items-center gap-6 border-b border-[#EFEFEF] pb-2">
                <button
                  type="button"
                  onClick={() => {
                    setRecTab('like');
                    setRecOffset(0);
                  }}
                  className={`text-[12px] pb-2 -mb-[9px] border-b-2 transition-colors cursor-pointer ${
                    recTab === 'like'
                      ? 'border-[#111111] font-semibold text-[#111111]'
                      : 'border-transparent text-[#666666] hover:text-[#111111]'
                  }`}
                >
                  {isAr ? 'قد يعجبك أيضاً' : 'Pair It With'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRecTab('recent');
                    setRecOffset(0);
                  }}
                  className={`text-[12px] pb-2 -mb-[9px] border-b-2 transition-colors cursor-pointer ${
                    recTab === 'recent'
                      ? 'border-[#111111] font-semibold text-[#111111]'
                      : 'border-transparent text-[#666666] hover:text-[#111111]'
                  }`}
                >
                  {isAr ? 'شاهدت مؤخراً' : 'Recently viewed'}
                </button>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-1.5">
                {visibleRecs.map((item) => {
                  const recImgProps = getVanceProductImageProps(item.id, item.image);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectProduct(item, item.swatches[0].name)}
                      className="text-left group cursor-pointer"
                    >
                      <div className="aspect-[3/4] bg-[#F5F5F5] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          style={recImgProps.style}
                          className={`w-full h-full transition-transform duration-300 ${recImgProps.className}`}
                        />
                      </div>
                    <p className="mt-1.5 text-[11px] font-semibold text-[#111111] truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#444444] tabular-nums">
                      {formatPrice(item.priceUsd, currency, false)}
                    </p>
                  </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-end gap-4">
                <button
                  type="button"
                  aria-label="Previous recommendations"
                  disabled={recOffset === 0}
                  onClick={() => setRecOffset((prev) => Math.max(0, prev - 1))}
                  className="p-0.5 text-[#111111] disabled:text-[#CCCCCC] cursor-pointer disabled:cursor-default"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Next recommendations"
                  disabled={recOffset >= maxOffset}
                  onClick={() => setRecOffset((prev) => Math.min(maxOffset, prev + 1))}
                  className="p-0.5 text-[#111111] disabled:text-[#CCCCCC] cursor-pointer disabled:cursor-default"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Below Fold: "Discover More" 2-Banner Editorial Showcase */}
      <section className="pt-14 pb-2 bg-white">
        <h2 className="text-center text-[13px] font-semibold tracking-[0.02em] text-[#111111] mb-4">
          {isAr ? 'اكتشف المزيد' : 'Discover More'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <button
            type="button"
            onClick={() => onSelectCollection('Bean bags')}
            className="relative aspect-[4/3] w-full overflow-hidden bg-[#141010] group cursor-pointer"
          >
            <img
              src={VANCE_EDITORIAL_VISUALS.edExtremeLava}
              alt="Shop Extreme Collection"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[#111111] bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] underline underline-offset-4">
              {isAr ? 'مجموعة الحرارة القصوى' : 'SHOP EXTREME HEAT'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectCollection('Outdoor lounge chairs')}
            className="relative aspect-[4/3] w-full overflow-hidden bg-[#D5CDC1] group cursor-pointer"
          >
            <img
              src={VANCE_EDITORIAL_VISUALS.edChiliOlives}
              alt="Shop Chili Olives"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white bg-black/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] underline underline-offset-4">
              {isAr ? 'تسوّق الزيتون الحار' : 'SHOP CHILI OLIVES'}
            </span>
          </button>
        </div>
      </section>

      <VanceExclusiveServices lang={lang} onOpenModal={onOpenModal} />
      <VanceFooter lang={lang} onSelectCategory={onSelectCollection} onOpenModal={onOpenModal} />
    </div>
  );
};
