import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight,
  ChevronLeft,
  Pause,
  Play,
  Instagram,
  Heart,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import {
  Product,
  CurrencyConfig,
  CollectionCategory,
  formatPrice,
} from '../../data/catalog';
import { VANCE_EDITORIAL_VISUALS } from '../../data/vanceVisuals';
import { VANCE_PRODUCT_META, getVanceProductImageProps } from '../../data/vanceCatalog';
import { VanceFooter } from './VanceFooter';

interface VanceHomePageProps {
  products: Product[];
  currency: CurrencyConfig;
  lang?: 'en' | 'ar';
  onSelectProduct: (product: Product, swatchName?: string) => void;
  onSelectCollection: (cat: CollectionCategory) => void;
  onOpenModal: (modal: 'trade' | 'account' | 'materials') => void;
}

const HERO_EASE = [0.22, 1, 0.36, 1] as const;
const SLIDE_DURATION_MS = 6000;

interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrowEn: string;
  eyebrowAr: string;
  titleEn: string;
  titleAr: string;
  ctaPrimaryEn: string;
  ctaPrimaryAr: string;
  ctaPrimaryCol: CollectionCategory;
  ctaSecondaryEn: string;
  ctaSecondaryAr: string;
  ctaSecondaryCol: CollectionCategory;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-signature',
    image: VANCE_EDITORIAL_VISUALS.headerBanner,
    alt: 'Dr. Chilli — The Hottest Sauce — Add a Touch of Heat to Your Life',
    eyebrowEn: 'BAHRAIN SMALL-BATCH CRAFT',
    eyebrowAr: 'صناعة بحرينية بمكونات طبيعية',
    titleEn: 'Spice Up Your Life',
    titleAr: 'أضف نكهة التوابل لحياتك',
    ctaPrimaryEn: 'SHOP THE COLLECTION',
    ctaPrimaryAr: 'تسوّق المجموعة',
    ctaPrimaryCol: 'All',
    ctaSecondaryEn: 'FIND YOUR HEAT',
    ctaSecondaryAr: 'اختر درجة الحرارة',
    ctaSecondaryCol: 'Bean bags',
  },
  {
    id: 'slide-premium-collection',
    image: VANCE_EDITORIAL_VISUALS.heroCollectionBanner,
    alt: 'Dr. Chilli — The Hottest Sauce Premium Sauce & Red-Lid Jar Collection',
    eyebrowEn: 'SAUCES · CHILI OLIVES · PASTES',
    eyebrowAr: 'صلصات · زيتون حار · معبوج بحريني',
    titleEn: 'The Hottest Sauce Collection',
    titleAr: 'مجموعة الصلصات والأطباق الحارة',
    ctaPrimaryEn: 'SHOP SAUCES & JARS',
    ctaPrimaryAr: 'تسوّق الصلصات والبرطمانات',
    ctaPrimaryCol: 'Loungers & Daybeds',
    ctaSecondaryEn: 'CHILI OLIVES & PASTES',
    ctaSecondaryAr: 'الزيتون الحار والمعبوج',
    ctaSecondaryCol: 'Outdoor lounge chairs',
  },
];

interface InstagramTile {
  id: string;
  image: string;
  productId: string;
  handleTag: string;
  captionEn: string;
  captionAr: string;
  likes: string;
  comments: string;
}

const INSTAGRAM_POSTS: InstagramTile[] = [
  {
    id: 'ig-lineup',
    image: VANCE_EDITORIAL_VISUALS.realSaucesLineup,
    productId: 'dc-prescription-trio',
    handleTag: '@dr.chilli.bh',
    captionEn: 'Our full Bahraini lineup — Lumi, Isbar Bahrini, Toot Baharain & Mango Tango.',
    captionAr: 'تشكيلتنا البحرينية الكاملة — لومي، إصبار، توت بحريني ومانجو تانجو.',
    likes: '1.4k',
    comments: '68',
  },
  {
    id: 'ig-lumi',
    image: VANCE_EDITORIAL_VISUALS.bottleLumi,
    productId: 'dc-lumi',
    handleTag: 'Lumi · لومي',
    captionEn: 'Sun-ripened Bahraini lime with a gentle golden kick. Everyday favorite.',
    captionAr: 'نكهة الليمون البحريني المنعش بحرارة معتدلة لكل يوم.',
    likes: '982',
    comments: '41',
  },
  {
    id: 'ig-olives',
    image: VANCE_EDITORIAL_VISUALS.edChiliOlives,
    productId: 'dc-wanaseh',
    handleTag: 'Wanaseh · وناسة',
    captionEn: 'Hand-packed red-lid Wanaseh Chili Olives with fresh red chillies & herbs.',
    captionAr: 'زيتون وناسة الحار المعبأ يدوياً مع الفلفل الأحمر والأعشاب.',
    likes: '1.2k',
    comments: '53',
  },
  {
    id: 'ig-toot',
    image: VANCE_EDITORIAL_VISUALS.bottleTootBahrini,
    productId: 'dc-toot-bahrini',
    handleTag: 'Toot Baharain · توت بحريني',
    captionEn: 'Deep Bahraini mulberry sweetness balanced with slow-building chilli warmth.',
    captionAr: 'حلاوة التوت البحريني الأصيل مع لمسة فلفل دافئة.',
    likes: '864',
    comments: '39',
  },
  {
    id: 'ig-jars',
    image: VANCE_EDITORIAL_VISUALS.realJarsLineup,
    productId: 'dc-ala-kyfik',
    handleTag: 'Ala Kyfik · على كيفك',
    captionEn: 'Crushed chilli relishes & Maabooch Shagra sealed fresh under our red lid.',
    captionAr: 'خلطة على كيفك ومعبوج شقراء البحريني بالغطاء الأحمر.',
    likes: '1.1k',
    comments: '47',
  },
  {
    id: 'ig-mango',
    image: VANCE_EDITORIAL_VISUALS.bottleMangoTango,
    productId: 'dc-mango-tango',
    handleTag: 'Mango Tango · مانجو تانجو',
    captionEn: 'Tropical ripe mango meets habanero fire. Sweet upfront, bold heat finish.',
    captionAr: 'مانجو استوائي حلو مع حرارة الهبانيرو المتوازنة.',
    likes: '1.3k',
    comments: '62',
  },
];

export const VanceHomePage: React.FC<VanceHomePageProps> = ({
  products,
  currency,
  lang = 'en',
  onSelectProduct,
  onSelectCollection,
  onOpenModal,
}) => {
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroDir, setHeroDir] = useState(1);
  const [heroPlaying, setHeroPlaying] = useState(true);
  const [heroHovered, setHeroHovered] = useState(false);

  const [stripIdx, setStripIdx] = useState(0);
  const [newArrivalIdx, setNewArrivalIdx] = useState(0);
  const isAr = lang === 'ar';

  const goToHeroSlide = useCallback(
    (nextIndex: number, direction?: number) => {
      const normalized = (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
      setHeroDir(direction ?? (normalized >= heroIdx ? 1 : -1));
      setHeroIdx(normalized);
    },
    [heroIdx]
  );

  useEffect(() => {
    if (!heroPlaying || heroHovered) return;
    const timer = window.setInterval(() => {
      setHeroDir(1);
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [heroPlaying, heroHovered]);

  const activeSlide = HERO_SLIDES[heroIdx];

  const stripProducts = [
    products.find((p) => p.id === 'dc-lumi'),
    products.find((p) => p.id === 'dc-toot-bahrini'),
    products.find((p) => p.id === 'dc-mango-tango'),
    products.find((p) => p.id === 'dc-red-habanero'),
  ].filter((p): p is Product => Boolean(p));

  const visibleStrip = [
    stripProducts[stripIdx % stripProducts.length],
    stripProducts[(stripIdx + 1) % stripProducts.length],
    stripProducts[(stripIdx + 2) % stripProducts.length],
    stripProducts[(stripIdx + 3) % stripProducts.length],
  ];

  const newArrivalShowcase = [
    products.find((p) => p.id === 'dc-lumi'),
    products.find((p) => p.id === 'dc-toot-bahrini'),
    products.find((p) => p.id === 'dc-mango-tango'),
    products.find((p) => p.id === 'dc-red-habanero'),
    products.find((p) => p.id === 'dc-wanaseh'),
    products.find((p) => p.id === 'dc-ala-kyfik'),
    products.find((p) => p.id === 'dc-maabooch-shagra'),
  ].filter((p): p is Product => Boolean(p));

  const currentNewArrival = newArrivalShowcase[newArrivalIdx % newArrivalShowcase.length];
  const currentMeta = currentNewArrival ? VANCE_PRODUCT_META[currentNewArrival.id] : undefined;
  const currentImgProps = currentNewArrival
    ? getVanceProductImageProps(currentNewArrival.id, currentNewArrival.image)
    : { className: 'object-cover' };

  const handleOpenProductById = (productId: string) => {
    const found = products.find((p) => p.id === productId);
    if (found) {
      onSelectProduct(found, found.swatches[0].name);
    } else {
      onSelectCollection('All');
    }
  };

  return (
    <div className="bg-[#FFFFFF] text-[#141010] overflow-x-clip">
      {/* 1. Full-Bleed Animated Multi-Slide Hero Banner Slider */}
      <section
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[760px] overflow-hidden bg-[#FAF2E4]"
        onMouseEnter={() => setHeroHovered(true)}
        onMouseLeave={() => setHeroHovered(false)}
      >
        <AnimatePresence initial={false} custom={heroDir} mode="sync">
          <motion.div
            key={activeSlide.id}
            custom={heroDir}
            initial={{ opacity: 0, x: heroDir > 0 ? 48 : -48, scale: 1.04 }}
            animate={{ opacity: 1, x: 0, scale: heroPlaying && !heroHovered ? 1.02 : 1 }}
            exit={{ opacity: 0, x: heroDir > 0 ? -48 : 48, scale: 0.99 }}
            transition={{
              opacity: { duration: 0.75, ease: HERO_EASE },
              x: { duration: 0.85, ease: HERO_EASE },
              scale: { duration: 6.2, ease: 'easeOut' },
            }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={activeSlide.image}
              alt={activeSlide.alt}
              className="w-full h-full object-cover object-center select-none"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle luxury gradient veil for legibility without covering artwork */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 md:h-52 bg-gradient-to-t from-[#141010]/80 via-[#141010]/35 to-transparent pointer-events-none z-10"
        />

        {/* Prev / Next Hero Arrows */}
        <button
          type="button"
          aria-label="Previous hero slide"
          onClick={() => goToHeroSlide(heroIdx - 1, -1)}
          className="hidden sm:flex items-center justify-center w-10 h-10 bg-white/85 hover:bg-[#D7191F] text-[#141010] hover:text-white transition-all duration-300 absolute start-4 top-1/2 -translate-y-1/2 z-20 shadow-sm cursor-pointer"
        >
          <ChevronLeft className={`w-4 h-4 stroke-[1.6] ${isAr ? 'rotate-180' : ''}`} />
        </button>

        <button
          type="button"
          aria-label="Next hero slide"
          onClick={() => goToHeroSlide(heroIdx + 1, 1)}
          className="hidden sm:flex items-center justify-center w-10 h-10 bg-white/85 hover:bg-[#D7191F] text-[#141010] hover:text-white transition-all duration-300 absolute end-4 top-1/2 -translate-y-1/2 z-20 shadow-sm cursor-pointer"
        >
          <ChevronRight className={`w-4 h-4 stroke-[1.6] ${isAr ? 'rotate-180' : ''}`} />
        </button>

        {/* Staggered Overlay Typography & Controls */}
        <div className="absolute bottom-4 start-5 end-5 md:bottom-8 md:start-9 md:end-9 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeSlide.id}-copy`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: HERO_EASE }}
              className="text-[#FFF8F2] space-y-2"
            >
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06, ease: HERO_EASE }}
                className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C9A24B]"
              >
                {isAr ? activeSlide.eyebrowAr : activeSlide.eyebrowEn}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: HERO_EASE }}
                className="text-[20px] sm:text-[24px] md:text-[30px] font-semibold tracking-[0.01em] text-[#FFF8F2] leading-tight"
              >
                {isAr ? activeSlide.titleAr : activeSlide.titleEn}
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18, ease: HERO_EASE }}
                className="flex flex-wrap items-center gap-5 md:gap-6 text-[11px] font-semibold uppercase tracking-[0.08em] pt-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectCollection(activeSlide.ctaPrimaryCol)}
                  className="underline decoration-[#D7191F] decoration-2 underline-offset-4 hover:text-[#FFD6D8] transition-colors cursor-pointer"
                >
                  {isAr ? activeSlide.ctaPrimaryAr : activeSlide.ctaPrimaryEn}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCollection(activeSlide.ctaSecondaryCol)}
                  className="underline decoration-white/75 underline-offset-4 hover:text-[#C9A24B] transition-colors cursor-pointer"
                >
                  {isAr ? activeSlide.ctaSecondaryAr : activeSlide.ctaSecondaryEn}
                </button>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom-Right Slider Progress Bars + Play/Pause & EQ Rhythm */}
          <div className="flex items-center gap-4 text-white/90">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero banner slides">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === heroIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => goToHeroSlide(idx)}
                    className="group py-2 cursor-pointer"
                  >
                    <span className="block relative w-10 md:w-14 h-[3px] bg-white/30 overflow-hidden">
                      {isActive && (
                        <motion.span
                          key={`${slide.id}-${heroPlaying ? 'play' : 'pause'}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: heroPlaying && !heroHovered ? 1 : 0.45 }}
                          transition={{
                            duration: heroPlaying && !heroHovered ? SLIDE_DURATION_MS / 1000 : 0.3,
                            ease: 'linear',
                          }}
                          style={{ transformOrigin: isAr ? '100% 50%' : '0% 50%' }}
                          className="absolute inset-0 bg-[#D7191F]"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setHeroPlaying((prev) => !prev)}
              aria-label={heroPlaying ? 'Pause hero slider' : 'Play hero slider'}
              className="p-1.5 rounded-full bg-white/15 hover:bg-[#D7191F] transition-colors cursor-pointer"
            >
              {heroPlaying ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
            </button>

            <span className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
              <motion.span
                animate={heroPlaying ? { height: ['6px', '12px', '5px'] } : { height: '8px' }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[2px] bg-[#D7191F]"
              />
              <motion.span
                animate={heroPlaying ? { height: ['12px', '5px', '13px'] } : { height: '12px' }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[2px] bg-white/90"
              />
              <motion.span
                animate={heroPlaying ? { height: ['4px', '11px', '6px'] } : { height: '6px' }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[2px] bg-[#D7191F]"
              />
              <motion.span
                animate={heroPlaying ? { height: ['10px', '6px', '12px'] } : { height: '10px' }}
                transition={{ duration: 1.0, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[2px] bg-white/90"
              />
            </span>
          </div>
        </div>
      </section>

      {/* 2. 4-Card Product Showcase Carousel Strip */}
      <section className="relative bg-white py-1">
        <button
          type="button"
          aria-label="Previous showcase items"
          onClick={() =>
            setStripIdx((prev) => (prev - 1 + stripProducts.length) % stripProducts.length)
          }
          className="hidden md:flex items-center justify-center w-9 h-9 bg-white/95 hover:bg-[#D7191F] hover:text-white text-[#141010] absolute left-2 top-1/2 -translate-y-1/2 z-10 shadow-sm transition-all duration-300 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
        </button>

        <button
          type="button"
          aria-label="Next showcase items"
          onClick={() => setStripIdx((prev) => (prev + 1) % stripProducts.length)}
          className="hidden md:flex items-center justify-center w-9 h-9 bg-white/95 hover:bg-[#D7191F] hover:text-white text-[#141010] absolute right-2 top-1/2 -translate-y-1/2 z-10 shadow-sm transition-all duration-300 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 stroke-[1.5]" />
        </button>

        {/* Horizontal scroll snap on mobile, exact 4-col grid on desktop with smooth staggered entrance */}
        <div className="flex md:grid md:grid-cols-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-1 bg-white px-0.5 no-scrollbar">
          {visibleStrip.map((item, idx) => {
            const meta = VANCE_PRODUCT_META[item.id];
            const imgProps = getVanceProductImageProps(item.id, item.image);
            return (
              <motion.button
                key={`${item.id}-${stripIdx}`}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: HERO_EASE }}
                onClick={() => onSelectProduct(item, item.swatches[0].name)}
                className="w-[62vw] sm:w-[46vw] md:w-auto shrink-0 snap-start bg-[#F7F7F7] flex flex-col group cursor-pointer overflow-hidden text-left"
              >
                <div className="w-full aspect-[3/4] bg-[#F5F5F5] overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    style={imgProps.style}
                    className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.06] ${imgProps.className}`}
                  />
                  {meta?.heelHeight && (
                    <span
                      className={`absolute top-2.5 start-2.5 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ${
                        meta.heelHeight === 'Mild'
                          ? 'bg-[#C9A24B] text-[#141010]'
                          : meta.heelHeight === 'Extreme'
                          ? 'bg-[#141010] text-[#FF5A1F]'
                          : 'bg-[#D7191F] text-white'
                      }`}
                    >
                      {meta.heelHeight}
                    </span>
                  )}
                </div>
                <div className="w-full bg-white group-hover:bg-[#141010] group-hover:text-white transition-colors duration-300 px-3 py-2.5 flex items-center justify-between text-[11px] text-[#141010] border-t border-[#EFEFEF]">
                  <span className="font-semibold truncate">
                    {isAr && meta ? meta.arabicName : item.name}
                    {!isAr && meta ? ` · ${meta.arabicName}` : ''}
                  </span>
                  <span className="tabular-nums font-medium shrink-0 ms-2">
                    {formatPrice(item.priceUsd, currency, false)}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* 3. Editorial Split Banner Row 1: SHOP HOT SAUCES / SHOP CHILI OLIVES */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-0">
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: HERO_EASE }}
          onClick={() => onSelectCollection('Loungers & Daybeds')}
          className="relative aspect-[4/5] w-full overflow-hidden bg-[#FFF8F2] group text-left cursor-pointer"
        >
          <img
            src={VANCE_EDITORIAL_VISUALS.edHotSaucesFort}
            alt="Dr. Chilli — Spice Up Your Life — Bahraini Small-Batch Hot Sauces"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141010]/75 to-transparent transition-opacity duration-300" />
          <span className="absolute bottom-5 start-5 md:bottom-7 md:start-7 text-white text-[11px] font-semibold uppercase tracking-[0.08em] underline decoration-[#D7191F] decoration-2 underline-offset-4 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-300">
            {isAr ? 'تسوّق الصلصات الحارة' : 'SHOP HOT SAUCES'}
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100" />
          </span>
        </motion.button>

        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.1, ease: HERO_EASE }}
          onClick={() => onSelectCollection('Outdoor lounge chairs')}
          className="relative aspect-[4/5] w-full overflow-hidden bg-[#D5CDC1] group text-left cursor-pointer"
        >
          <img
            src={VANCE_EDITORIAL_VISUALS.edChiliOlives}
            alt="Dr. Chilli Wanaseh Chili Olives"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141010]/70 to-transparent" />
          <span className="absolute bottom-5 start-5 md:bottom-7 md:start-7 text-white text-[11px] font-semibold uppercase tracking-[0.08em] underline decoration-[#D7191F] decoration-2 underline-offset-4 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-300">
            {isAr ? 'تسوّق زيتون وناسة الحار' : 'SHOP WANASEH CHILI OLIVES'}
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100" />
          </span>
        </motion.button>
      </section>

      {/* 4. 50/50 "Best Sellers" Centered Spotlight + Extreme Collection Banner */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-0">
        {/* Left: Centered Animated Carousel Card on Pale Warm Surface */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: HERO_EASE }}
          className="bg-[#FFF8F2] aspect-[4/5] flex flex-col items-center justify-center px-8 py-12 relative overflow-hidden"
        >
          <div className="text-center space-y-2 mb-6">
            <h2 className="text-[20px] md:text-[22px] font-semibold tracking-[0.01em] text-[#141010]">
              {isAr ? 'الأكثر مبيعاً' : 'Best Sellers'}
            </h2>
            <p className="text-[12px] text-[#555555]">
              {isAr
                ? 'وصفات د. تشيلي البحرينية — لومي، إصبار، مانجو تانجو، وناسة، ومعبوج شقراء.'
                : 'Prescribed by Dr. Chilli — authentic Bahraini sauces & red-lid jars.'}
            </p>
          </div>

          <div className="w-full max-w-[360px] flex items-center justify-between gap-2">
            <button
              type="button"
              aria-label="Previous best seller"
              onClick={() =>
                setNewArrivalIdx(
                  (prev) => (prev - 1 + newArrivalShowcase.length) % newArrivalShowcase.length
                )
              }
              className="p-2 text-[#555555] hover:text-[#D7191F] hover:scale-110 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 stroke-[1.25]" />
            </button>

            <div className="flex-1 min-h-[340px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                {currentNewArrival && (
                  <motion.button
                    key={currentNewArrival.id}
                    type="button"
                    initial={{ opacity: 0, y: 14, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -14, scale: 0.97 }}
                    transition={{ duration: 0.38, ease: HERO_EASE }}
                    onClick={() =>
                      onSelectProduct(currentNewArrival, currentNewArrival.swatches[0].name)
                    }
                    className="w-full flex flex-col items-center text-center group cursor-pointer"
                  >
                    <div className="w-[190px] md:w-[220px] aspect-[3/4] flex items-center justify-center overflow-hidden bg-white shadow-sm group-hover:shadow-md transition-shadow duration-300">
                      <img
                        src={currentNewArrival.image}
                        alt={currentNewArrival.name}
                        style={currentImgProps.style}
                        className={`w-full h-full transition-transform duration-700 group-hover:scale-[1.05] ${currentImgProps.className}`}
                      />
                    </div>
                    <p className="mt-4 text-[12px] font-semibold text-[#141010] group-hover:text-[#D7191F] transition-colors">
                      {currentNewArrival.name}
                      {currentMeta ? ` · ${currentMeta.arabicName}` : ''}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#555555]">
                      {isAr && currentMeta ? currentMeta.subtitleAr : currentMeta?.subtitle}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#D7191F] font-medium tabular-nums">
                      {formatPrice(currentNewArrival.priceUsd, currency, false)}
                    </p>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              aria-label="Next best seller"
              onClick={() =>
                setNewArrivalIdx((prev) => (prev + 1) % newArrivalShowcase.length)
              }
              className="p-2 text-[#555555] hover:text-[#D7191F] hover:scale-110 transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 stroke-[1.25]" />
            </button>
          </div>

          {/* Dash Pagination Indicators */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {newArrivalShowcase.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View slide ${idx + 1}`}
                onClick={() => setNewArrivalIdx(idx)}
                className={`h-[2.5px] transition-all duration-300 cursor-pointer ${
                  idx === newArrivalIdx ? 'w-6 bg-[#D7191F]' : 'w-3 bg-[#CCCCCC] hover:bg-[#9E0F14]/50'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Right: Extreme Collection Full-Bleed */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.1, ease: HERO_EASE }}
          onClick={() => onSelectCollection('Bean bags')}
          className="relative aspect-[4/5] w-full overflow-hidden bg-[#141010] group text-left cursor-pointer"
        >
          <img
            src={VANCE_EDITORIAL_VISUALS.edExtremeLava}
            alt="Dr. Chilli Extreme Collection — Maabooch Shagra, Ghost, Cobra, Volcano"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141010]/80 to-transparent" />
          <span className="absolute bottom-5 start-5 md:bottom-7 md:start-7 text-white text-[11px] font-semibold uppercase tracking-[0.08em] underline decoration-[#FF5A1F] decoration-2 underline-offset-4 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-300">
            {isAr ? 'اكتشف مجموعة الحرارة القصوى' : 'MEET THE EXTREME COLLECTION'}
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100" />
          </span>
        </motion.button>
      </section>

      {/* 5. Editorial Split Banner Row 2: SHOP CHILLI PASTES / SHOP GIFT SETS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-0">
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: HERO_EASE }}
          onClick={() => onSelectCollection('Ottomans & footstools')}
          className="relative aspect-[4/5] w-full overflow-hidden bg-[#9E0F14] group text-left cursor-pointer"
        >
          <img
            src={VANCE_EDITORIAL_VISUALS.realJarsLineup}
            alt="Dr. Chilli Red-Lid Jars: Wanaseh, Ala Kyfik & Maabooch Shagra"
            className="w-full h-full object-cover object-center scale-[1.22] transition-transform duration-700 ease-out group-hover:scale-[1.27]"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141010]/75 to-transparent" />
          <span className="absolute bottom-5 start-5 md:bottom-7 md:start-7 text-white text-[11px] font-semibold uppercase tracking-[0.08em] underline decoration-[#D7191F] decoration-2 underline-offset-4 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-300">
            {isAr ? 'تسوّق على كيفك ومعبوج شقراء' : 'SHOP ALA KYFIK & MAABOOCH PASTES'}
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100" />
          </span>
        </motion.button>

        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.1, ease: HERO_EASE }}
          onClick={() => onSelectCollection('Side Tables')}
          className="relative aspect-[4/5] w-full overflow-hidden bg-[#DCD8CF] group text-left cursor-pointer"
        >
          <img
            src={VANCE_EDITORIAL_VISUALS.edMildHotKitchen}
            alt="Dr. Chilli Prescription Gift Sets and Mild Sauces"
            className="w-full h-full object-cover object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141010]/70 to-transparent" />
          <span className="absolute bottom-5 start-5 md:bottom-7 md:start-7 text-white text-[11px] font-semibold uppercase tracking-[0.08em] underline decoration-[#C9A24B] decoration-2 underline-offset-4 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-300">
            {isAr ? 'تسوّق مجموعات الهدايا' : 'SHOP GIFT SETS'}
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100" />
          </span>
        </motion.button>
      </section>

      {/* 6. Instagram Community Section (@dr.chilli.bh) */}
      <section
        id="dr-chilli-instagram"
        className="bg-[#FFF8F2] border-t border-[#ECE4D8] py-12 md:py-16 px-5 md:px-9"
      >
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: HERO_EASE }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
          >
            <div className="space-y-1.5">
              <p className="font-script-chilli text-[20px] md:text-[22px] text-[#D7191F] leading-none">
                {isAr ? 'شاركنا لحظاتك الحارة' : 'Spice Up Your Feed'}
              </p>
              <h2 className="text-[20px] md:text-[26px] font-semibold tracking-[0.01em] text-[#141010] flex items-center gap-2.5">
                <Instagram className="w-5 h-5 text-[#D7191F] stroke-[1.75]" />
                <span>
                  {isAr ? 'على إنستغرام @dr.chilli.bh' : 'AS SEEN ON @DR.CHILLI.BH'}
                </span>
              </h2>
              <p className="text-[12px] text-[#555555]">
                {isAr
                  ? 'اضغط على أي صورة لاكتشاف النكهة وتسوّق المنتج مباشرة.'
                  : 'Tag @dr.chilli.bh in Bahrain — tap any post to shop the featured sauce or red-lid jar.'}
              </p>
            </div>

            <a
              href="https://www.instagram.com/dr.chilli.bh/"
              target="_blank"
              rel="noreferrer"
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 bg-[#141010] text-[#FFF8F2] hover:bg-[#D7191F] transition-colors duration-300 text-[11px] font-semibold uppercase tracking-[0.12em]"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{isAr ? 'تابع @dr.chilli.bh' : 'FOLLOW @DR.CHILLI.BH'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-2.5">
            {INSTAGRAM_POSTS.map((post, idx) => (
              <motion.button
                key={post.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: HERO_EASE }}
                onClick={() => handleOpenProductById(post.productId)}
                className="group relative aspect-[4/5] w-full overflow-hidden bg-[#141010] text-left cursor-pointer"
              >
                <img
                  src={post.image}
                  alt={post.captionEn}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Top-right subtle Instagram badge */}
                <span className="absolute top-2.5 end-2.5 w-6 h-6 rounded-full bg-[#141010]/60 backdrop-blur-xs text-white flex items-center justify-center group-hover:bg-[#D7191F] transition-colors duration-300">
                  <Instagram className="w-3 h-3" />
                </span>

                {/* Bottom Tag Bar (visible cleanly on hover & mobile) */}
                <div className="absolute inset-0 bg-[#141010]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5 text-[#FFF8F2]">
                  <div className="flex items-center gap-3 text-[11px] font-medium">
                    <span className="inline-flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-[#D7191F] fill-[#D7191F]" />
                      {post.likes}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageCircle className="w-3.5 h-3.5" />
                      {post.comments}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] leading-[1.4] line-clamp-3 text-[#FFF8F2]/95">
                      {isAr ? post.captionAr : post.captionEn}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#C9A24B]">
                      {isAr ? 'تسوّق المنتج' : 'SHOP POST'}
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <VanceFooter
        lang={lang}
        onSelectCategory={onSelectCollection}
        onOpenModal={onOpenModal}
      />
    </div>
  );
};
