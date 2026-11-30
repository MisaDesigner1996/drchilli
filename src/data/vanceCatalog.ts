import React from 'react';
import { Product, CollectionCategory, CollectionMeta, SwatchOption } from './catalog';
import { VANCE_PACKSHOTS, VANCE_EDITORIAL_VISUALS } from './vanceVisuals';

export type VanceFilterCategory =
  | 'Hot Sauces'
  | 'Chili Olives'
  | 'Chilli Pastes'
  | 'Gift Sets';

export type VanceFilterColour =
  | 'Smoky'
  | 'Garlic'
  | 'Citrus'
  | 'Fruity'
  | 'Herbal'
  | 'Fiery';

export type VanceHeelHeight = 'Mild' | 'Hot' | 'Extreme';
export type VanceMaterial = 'Habanero' | 'Ghost Pepper' | 'Piri Piri' | 'Olives' | 'Crushed Chilli';

export interface VanceImageFocus {
  objectPosition: string;
  transformOrigin: string;
  scale: number;
}

export interface VanceFilterMeta {
  filterCategory: VanceFilterCategory;
  colours: VanceFilterColour[];
  sizes: string[];
  heelHeight: VanceHeelHeight;
  material: VanceMaterial;
  arabicName: string;
  heatDots: number; // 1 to 5
  statusTag?: 'Best Seller' | 'Mild Heat' | 'Hot' | 'Extreme Heat' | 'Small Batch';
  subtitle: string;
  subtitleAr: string;
  galleryImages: string[];
  imageFocus?: VanceImageFocus;
}

export function getVanceProductImageProps(
  productId: string,
  imageSrc?: string
): { className: string; style?: React.CSSProperties } {
  const isRealLineup =
    imageSrc === VANCE_EDITORIAL_VISUALS.realSaucesLineup ||
    imageSrc === VANCE_EDITORIAL_VISUALS.realJarsLineup;
  const meta = VANCE_PRODUCT_META[productId];

  if (isRealLineup && meta?.imageFocus) {
    return {
      className: 'object-cover',
      style: {
        objectPosition: meta.imageFocus.objectPosition,
        transformOrigin: meta.imageFocus.transformOrigin,
        transform: `scale(${meta.imageFocus.scale})`,
      },
    };
  }

  if (isRealLineup) {
    return {
      className: 'object-cover object-center',
      style: {
        transformOrigin: '50% 50%',
        transform: 'scale(1.25)',
      },
    };
  }

  if (
    imageSrc === VANCE_PACKSHOTS.prodBottleStudio ||
    imageSrc === VANCE_EDITORIAL_VISUALS.headerBanner
  ) {
    return { className: 'object-contain' };
  }

  return { className: 'object-cover object-center' };
}

export const VANCE_COLLECTION_META: Record<CollectionCategory, CollectionMeta> = {
  All: {
    slug: 'All',
    title: 'All Prescriptions — Hot Sauces, Olives & Pastes',
    description:
      'Authentic Bahraini small-batch hot sauces (Lumi, Isbar Bahrini, Toot Baharain, Mango Tango, Tamr Hindi, Cayenne), Wanaseh chili olives, and Ala Kyfik & Maabooch Shagra pastes.',
  },
  'Bean bags': {
    slug: 'Bean bags',
    title: 'Extreme Collection',
    description:
      'Maabooch Shagra, Ghost, Cobra, and Volcano — high-voltage small-batch sauces and pastes with a reputation to match.',
  },
  Hammocks: {
    slug: 'Hammocks',
    title: 'Mild Collection',
    description:
      'Warm and friendly. Flavor first — Lumi, Isbar Bahrini, Toot Baharain, Mango Tango, and Tamr Hindi crafted for everyday drizzling.',
  },
  'Loungers & Daybeds': {
    slug: 'Loungers & Daybeds',
    title: 'Hot Sauces',
    description:
      'From signature Bahraini Mild infusions like Lumi & Isbar Bahrini to classic Cayenne, Red Habanero, and Piri Piri.',
  },
  'Outdoor lounge chairs': {
    slug: 'Outdoor lounge chairs',
    title: 'Chili Olives (Wanaseh)',
    description:
      'Briny, bold and addictive. Wanaseh hand-packed green olives marinated with sliced red chillies, garlic, and aromatic herbs.',
  },
  'Ottomans & footstools': {
    slug: 'Ottomans & footstools',
    title: 'Chilli Pastes (Ala Kyfik & Maabooch)',
    description:
      'The secret behind every great dish — Ala Kyfik crushed pepper relish and fiery Maabooch Shagra sealed under our red lid.',
  },
  'Side Tables': {
    slug: 'Side Tables',
    title: 'Gift Sets & Prescriptions',
    description:
      'Curated tasting boxes featuring our signature Dr. Chilli bottles and red-lid jars — ready to gift across Bahrain.',
  },
  Accessories: {
    slug: 'Accessories',
    title: 'Recipes & Pairings',
    description:
      'Chef-tested pairings from Bahraini grilled chicken & machboos to shawarma and spicy breakfast eggs.',
  },
};

const SWATCH_HOT_RED: SwatchOption = {
  name: 'Hot · Red Band',
  hex: '#D7191F',
  mill: 'Source',
  textureNote: 'Serious kick, still delicious. Signature red cap and Chilli Red label band.',
};

const SWATCH_EXTREME_BLACK: SwatchOption = {
  name: 'Extreme · Black & Fire',
  hex: '#141010',
  mill: 'Ostuni',
  textureNote: 'Not for the faint-hearted. Matte black cap, warning label, and ember heat.',
};

const SWATCH_MILD_GOLD: SwatchOption = {
  name: 'Mild · Gold Band',
  hex: '#C9A24B',
  mill: 'Source',
  textureNote: 'Warm and friendly. Flavor first with gold cap and warm amber label band.',
};

const SWATCH_OLIVE_GREEN: SwatchOption = {
  name: 'Wanaseh · Herb Brine',
  hex: '#5D6E3A',
  mill: 'Ostuni',
  textureNote: 'Cold-pressed olive oil, rosemary, roasted garlic, and sliced chillies.',
};

const SWATCH_PASTE_CRIMSON: SwatchOption = {
  name: 'Red-Lid Chilli Jar',
  hex: '#9E0F14',
  mill: 'Ostuni',
  textureNote: 'Small-batch stone-crushed Bahraini chillies with warm spices and sea salt.',
};

const BOTTLE_SIZES = ['148ml', '250ml'];
const JAR_SIZES = ['250g', '350g'];
const GIFT_SIZES = ['Box Set'];

export const VANCE_PRODUCT_META: Record<string, VanceFilterMeta> = {
  'dc-lumi': {
    filterCategory: 'Hot Sauces',
    colours: ['Citrus', 'Fruity'],
    sizes: BOTTLE_SIZES,
    heelHeight: 'Mild',
    material: 'Habanero',
    arabicName: 'لومي',
    heatDots: 2,
    statusTag: 'Best Seller',
    subtitle: 'Mild · Bahraini Citrus & Tangy Chilli',
    subtitleAr: 'معتدل · نكهة اللومي البحريني المنعشة',
    galleryImages: [
      VANCE_PACKSHOTS.bottleLumi,
      VANCE_EDITORIAL_VISUALS.headerBanner,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    ],
  },
  'dc-isbar-bahrini': {
    filterCategory: 'Hot Sauces',
    colours: ['Fruity', 'Citrus'],
    sizes: BOTTLE_SIZES,
    heelHeight: 'Mild',
    material: 'Habanero',
    arabicName: 'إصبار بحريني',
    heatDots: 2,
    statusTag: 'Best Seller',
    subtitle: 'Mild · Tangy Bahraini Tamarind & Berry Infusion',
    subtitleAr: 'معتدل · إصبار بحريني حامض وحار بلطف',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realSaucesLineup,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
      VANCE_EDITORIAL_VISUALS.headerBanner,
    ],
    imageFocus: {
      objectPosition: '62% 28%',
      transformOrigin: '62% 28%',
      scale: 1.75,
    },
  },
  'dc-toot-bahrini': {
    filterCategory: 'Hot Sauces',
    colours: ['Fruity', 'Smoky'],
    sizes: BOTTLE_SIZES,
    heelHeight: 'Mild',
    material: 'Habanero',
    arabicName: 'توت بحريني',
    heatDots: 1,
    statusTag: 'Mild Heat',
    subtitle: 'Mild · Velvet Bahraini Mulberry & Gentle Spice',
    subtitleAr: 'معتدل · توت بحريني غني بلمسة فلفل لطيفة',
    galleryImages: [
      VANCE_PACKSHOTS.bottleTootBahrini,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
      VANCE_EDITORIAL_VISUALS.headerBanner,
    ],
  },
  'dc-mango-tango': {
    filterCategory: 'Hot Sauces',
    colours: ['Fruity', 'Citrus', 'Fiery'],
    sizes: BOTTLE_SIZES,
    heelHeight: 'Hot',
    material: 'Habanero',
    arabicName: 'مانجو تانجو',
    heatDots: 3,
    statusTag: 'Best Seller',
    subtitle: 'Hot · Mango Habanero Flavor',
    subtitleAr: 'حار · نكهة المانجو الاستوائي وفلفل الهابينيرو',
    galleryImages: [
      VANCE_PACKSHOTS.bottleMangoTango,
      VANCE_EDITORIAL_VISUALS.headerBanner,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    ],
  },
  'dc-tamr-hindi': {
    filterCategory: 'Hot Sauces',
    colours: ['Smoky', 'Fruity'],
    sizes: BOTTLE_SIZES,
    heelHeight: 'Mild',
    material: 'Habanero',
    arabicName: 'تمر هندي',
    heatDots: 2,
    statusTag: 'Small Batch',
    subtitle: 'Mild · Sweet & Tangy Tamarind Chilli Blend',
    subtitleAr: 'معتدل · تمر هندي أصيل بنكهة حارة خفيفة',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realSaucesLineup,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
      VANCE_EDITORIAL_VISUALS.headerBanner,
    ],
    imageFocus: {
      objectPosition: '68% 69%',
      transformOrigin: '68% 69%',
      scale: 1.7,
    },
  },
  'dc-cayenne': {
    filterCategory: 'Hot Sauces',
    colours: ['Fiery', 'Garlic'],
    sizes: BOTTLE_SIZES,
    heelHeight: 'Hot',
    material: 'Habanero',
    arabicName: 'كايين',
    heatDots: 3,
    statusTag: 'Hot',
    subtitle: 'Hot · Classic Crisp Red Cayenne Pepper Sauce',
    subtitleAr: 'حار · صلصة فلفل الكايين الأحمر الكلاسيكية',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realSaucesLineup,
      VANCE_PACKSHOTS.prodBottleStudio,
      VANCE_EDITORIAL_VISUALS.headerBanner,
    ],
    imageFocus: {
      objectPosition: '31% 71%',
      transformOrigin: '31% 71%',
      scale: 1.7,
    },
  },
  'dc-wanaseh': {
    filterCategory: 'Chili Olives',
    colours: ['Herbal', 'Garlic', 'Citrus'],
    sizes: JAR_SIZES,
    heelHeight: 'Hot',
    material: 'Olives',
    arabicName: 'وناسة',
    heatDots: 3,
    statusTag: 'Best Seller',
    subtitle: 'Chili Olives · Crushed Green Olives & Bahraini Spices',
    subtitleAr: 'وناسة · زيتون أخضر متبل بالثوم والفلفل الحار',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realJarsLineup,
      VANCE_EDITORIAL_VISUALS.edChiliOlives,
      VANCE_EDITORIAL_VISUALS.headerBanner,
    ],
    imageFocus: {
      objectPosition: '68% 30%',
      transformOrigin: '68% 30%',
      scale: 1.7,
    },
  },
  'dc-ala-kyfik': {
    filterCategory: 'Chilli Pastes',
    colours: ['Smoky', 'Garlic', 'Fiery'],
    sizes: JAR_SIZES,
    heelHeight: 'Hot',
    material: 'Crushed Chilli',
    arabicName: 'على كيفك',
    heatDots: 4,
    statusTag: 'Best Seller',
    subtitle: 'Chilli Paste · Chunky House-Spiced Chilli Relish',
    subtitleAr: 'على كيفك · معجون فلفل مجروش بالتوابل الغنية',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realJarsLineup,
      VANCE_EDITORIAL_VISUALS.edChilliPaste,
      VANCE_EDITORIAL_VISUALS.headerBanner,
    ],
    imageFocus: {
      objectPosition: '30% 51%',
      transformOrigin: '30% 51%',
      scale: 1.7,
    },
  },
  'dc-maabooch-shagra': {
    filterCategory: 'Chilli Pastes',
    colours: ['Fiery', 'Garlic', 'Smoky'],
    sizes: JAR_SIZES,
    heelHeight: 'Extreme',
    material: 'Crushed Chilli',
    arabicName: 'معبوج شقراء',
    heatDots: 5,
    statusTag: 'Extreme Heat',
    subtitle: 'Maabooch · Authentic Fiery Bahraini Shagra Chilli Jar',
    subtitleAr: 'معبوج شقراء · حرارة بحرينية أصلية لا تُقاوم',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realJarsLineup,
      VANCE_EDITORIAL_VISUALS.edChilliPaste,
      VANCE_EDITORIAL_VISUALS.headerBanner,
    ],
    imageFocus: {
      objectPosition: '62% 76%',
      transformOrigin: '62% 76%',
      scale: 1.7,
    },
  },
  'dc-red-habanero': {
    filterCategory: 'Hot Sauces',
    colours: ['Fiery', 'Citrus'],
    sizes: BOTTLE_SIZES,
    heelHeight: 'Hot',
    material: 'Habanero',
    arabicName: 'الحمر',
    heatDots: 4,
    statusTag: 'Best Seller',
    subtitle: 'Hot · Classic Crimson Red Habanero',
    subtitleAr: 'حار · فلفل الهابينيرو الأحمر الكلاسيكي',
    galleryImages: [
      VANCE_PACKSHOTS.bottleRedHabanero,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
      VANCE_PACKSHOTS.prodBottleStudio,
    ],
  },
  'dc-piri-piri': {
    filterCategory: 'Hot Sauces',
    colours: ['Garlic', 'Citrus', 'Herbal'],
    sizes: BOTTLE_SIZES,
    heelHeight: 'Hot',
    material: 'Piri Piri',
    arabicName: 'بيري بيري',
    heatDots: 3,
    statusTag: 'Hot',
    subtitle: 'Hot · Zesty Bird’s Eye & Roasted Garlic',
    subtitleAr: 'حار · فلفل بيري بيري والثوم المشوي',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
      VANCE_PACKSHOTS.prodBottleStudio,
      VANCE_EDITORIAL_VISUALS.edChilliPaste,
    ],
  },
  'dc-ghost': {
    filterCategory: 'Hot Sauces',
    colours: ['Fiery', 'Smoky'],
    sizes: BOTTLE_SIZES,
    heelHeight: 'Extreme',
    material: 'Ghost Pepper',
    arabicName: 'شبح الفلفل',
    heatDots: 5,
    statusTag: 'Extreme Heat',
    subtitle: 'Extreme · Smoked Bhut Jolokia Prescription',
    subtitleAr: 'حار جداً · وصفة فلفل الشبح المدخن',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.heroCampaign,
      VANCE_EDITORIAL_VISUALS.edExtremeLava,
      VANCE_PACKSHOTS.prodBottleStudio,
    ],
  },
  'dc-cobra': {
    filterCategory: 'Hot Sauces',
    colours: ['Fiery', 'Garlic'],
    sizes: BOTTLE_SIZES,
    heelHeight: 'Extreme',
    material: 'Ghost Pepper',
    arabicName: 'كوبرا',
    heatDots: 5,
    statusTag: 'Extreme Heat',
    subtitle: 'Extreme · Venomous Trinidad Scorpion Blend',
    subtitleAr: 'حار جداً · مزيج فلفل العقرب المركز',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edExtremeLava,
      VANCE_EDITORIAL_VISUALS.heroCampaign,
      VANCE_PACKSHOTS.prodBottleStudio,
    ],
  },
  'dc-volcano': {
    filterCategory: 'Hot Sauces',
    colours: ['Smoky', 'Fiery'],
    sizes: BOTTLE_SIZES,
    heelHeight: 'Extreme',
    material: 'Ghost Pepper',
    arabicName: 'بركان',
    heatDots: 5,
    statusTag: 'Extreme Heat',
    subtitle: 'Extreme · Handle With Care Reserve',
    subtitleAr: 'حار جداً · يُستخدم بحذر شديد',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edExtremeLava,
      VANCE_EDITORIAL_VISUALS.heroCampaign,
      VANCE_PACKSHOTS.prodBottleStudio,
    ],
  },
  'dc-prescription-trio': {
    filterCategory: 'Gift Sets',
    colours: ['Fiery', 'Smoky', 'Citrus'],
    sizes: GIFT_SIZES,
    heelHeight: 'Mild',
    material: 'Habanero',
    arabicName: 'مجموعة الصلصات البحرينية',
    heatDots: 2,
    statusTag: 'Best Seller',
    subtitle: 'Gift Set · Lumi, Isbar Bahrini, Toot Baharain, Mango Tango & Cayenne',
    subtitleAr: 'مجموعة هدايا · لومي، إصبار، توت، مانجو تانجو، وكايين',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realSaucesLineup,
      VANCE_EDITORIAL_VISUALS.headerBanner,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    ],
    imageFocus: {
      objectPosition: '50% 48%',
      transformOrigin: '50% 48%',
      scale: 1.24,
    },
  },
  'dc-extreme-dare-box': {
    filterCategory: 'Gift Sets',
    colours: ['Fiery', 'Herbal', 'Garlic'],
    sizes: GIFT_SIZES,
    heelHeight: 'Hot',
    material: 'Crushed Chilli',
    arabicName: 'مجموعة البرطمانات الثلاثية',
    heatDots: 4,
    statusTag: 'Best Seller',
    subtitle: 'Gift Set · Wanaseh, Ala Kyfik & Maabooch Shagra',
    subtitleAr: 'مجموعة هدايا · وناسة، على كيفك، ومعبوج شقراء',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realJarsLineup,
      VANCE_EDITORIAL_VISUALS.headerBanner,
      VANCE_EDITORIAL_VISUALS.edChilliPaste,
    ],
    imageFocus: {
      objectPosition: '50% 50%',
      transformOrigin: '50% 50%',
      scale: 1.24,
    },
  },
};

interface VanceProductSeed {
  id: string;
  name: string;
  category: Exclude<CollectionCategory, 'All'>;
  collection: string;
  priceUsd: number;
  image: string;
  description: string;
  dimensions: string;
  materials: string[];
  variants: string[];
  swatches: SwatchOption[];
  pairsWithIds: string[];
}

const VANCE_SEEDS: VanceProductSeed[] = [
  {
    id: 'dc-lumi',
    name: 'Lumi',
    category: 'Hammocks',
    collection: 'Mild Collection',
    priceUsd: 10.61, // ~BHD 4.000
    image: VANCE_PACKSHOTS.bottleLumi,
    description:
      'Bright Bahraini citrus and zesty yellow chillies crafted into our signature golden Mild bottle. Warm, tangy, and uplifting over grilled fish, machboos, and fries.',
    dimensions: '148ml Gold-Band Bottle · Heat 2/5 (Mild)',
    materials: ['Bahraini Lime (Lumi)', 'Golden Chilli', 'Sea Salt & Garlic'],
    variants: BOTTLE_SIZES,
    swatches: [SWATCH_MILD_GOLD, SWATCH_HOT_RED],
    pairsWithIds: ['dc-wanaseh', 'dc-toot-bahrini'],
  },
  {
    id: 'dc-isbar-bahrini',
    name: 'Isbar Bahrini',
    category: 'Hammocks',
    collection: 'Mild Collection',
    priceUsd: 11.14, // ~BHD 4.200
    image: VANCE_EDITORIAL_VISUALS.realSaucesLineup,
    description:
      'Our ruby-crimson Bahraini specialty blending tangy tart isbar tamarind fruit with aromatic herbs and gentle pepper warmth.',
    dimensions: '148ml Gold-Band Bottle · Heat 2/5 (Mild)',
    materials: ['Bahraini Isbar Tamarind', 'Red Chilli', 'Aromatic Spices'],
    variants: BOTTLE_SIZES,
    swatches: [SWATCH_MILD_GOLD, SWATCH_HOT_RED],
    pairsWithIds: ['dc-lumi', 'dc-ala-kyfik'],
  },
  {
    id: 'dc-toot-bahrini',
    name: 'Toot Baharain',
    category: 'Hammocks',
    collection: 'Mild Collection',
    priceUsd: 11.14, // ~BHD 4.200
    image: VANCE_PACKSHOTS.bottleTootBahrini,
    description:
      'Deep, velvety Bahraini mulberry infused with mild chillies for a rich sweet-savory glaze that shines on grilled meats, halloumi, and wings.',
    dimensions: '148ml Gold-Band Bottle · Heat 1/5 (Mild)',
    materials: ['Bahraini Mulberry (Toot)', 'Mild Chilli', 'Balsamic Reduction'],
    variants: BOTTLE_SIZES,
    swatches: [SWATCH_MILD_GOLD],
    pairsWithIds: ['dc-mango-tango', 'dc-lumi'],
  },
  {
    id: 'dc-mango-tango',
    name: 'Mango Tango',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 11.14, // ~BHD 4.200
    image: VANCE_PACKSHOTS.bottleMangoTango,
    description:
      'Sun-ripened mango paired with vibrant orange habanero peppers for a fiery tropical rush — sweet upfront with a lively habanero finish.',
    dimensions: '148ml Hot-Band Bottle · Heat 3/5 (Hot)',
    materials: ['Ripe Mango', 'Orange Habanero', 'Fresh Citrus'],
    variants: BOTTLE_SIZES,
    swatches: [SWATCH_HOT_RED, SWATCH_MILD_GOLD],
    pairsWithIds: ['dc-lumi', 'dc-red-habanero'],
  },
  {
    id: 'dc-tamr-hindi',
    name: 'Tamr Hindi',
    category: 'Hammocks',
    collection: 'Mild Collection',
    priceUsd: 10.61, // ~BHD 4.000
    image: VANCE_EDITORIAL_VISUALS.realSaucesLineup,
    description:
      'Rich, dark roasted tamarind simmered with Bahraini cumin, coriander, and gentle chilli kick. Made for shawarma wraps, kebabs, and street-food favorites.',
    dimensions: '148ml Gold-Band Bottle · Heat 2/5 (Mild)',
    materials: ['Dark Tamarind Pulp', 'Toasted Cumin', 'Warm Red Chilli'],
    variants: BOTTLE_SIZES,
    swatches: [SWATCH_MILD_GOLD, SWATCH_EXTREME_BLACK],
    pairsWithIds: ['dc-ala-kyfik', 'dc-cayenne'],
  },
  {
    id: 'dc-cayenne',
    name: 'Cayenne',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 11.41, // ~BHD 4.300
    image: VANCE_EDITORIAL_VISUALS.realSaucesLineup,
    description:
      'Vibrant crimson red cayenne peppers slow-aged with crisp vinegar and roasted garlic. Clean, fiery kick with classic everyday versatility.',
    dimensions: '148ml Red-Cap Bottle · Heat 3/5 (Hot)',
    materials: ['Aged Red Cayenne Peppers', 'Roasted Garlic', 'Natural Vinegar'],
    variants: BOTTLE_SIZES,
    swatches: [SWATCH_HOT_RED, SWATCH_MILD_GOLD],
    pairsWithIds: ['dc-maabooch-shagra', 'dc-wanaseh'],
  },
  {
    id: 'dc-wanaseh',
    name: 'Wanaseh',
    category: 'Outdoor lounge chairs',
    collection: 'Chili Olives',
    priceUsd: 13.00, // ~BHD 4.900
    image: VANCE_EDITORIAL_VISUALS.realJarsLineup,
    description:
      'Briny, bold and addictive. Hand-crushed green olives marinated in extra virgin olive oil with green chillies, garlic, lemon zest, and thyme under our red lid.',
    dimensions: '350g Red-Lid Glass Jar · Heat 3/5 (Hot)',
    materials: ['Crushed Green Olives', 'Fresh Green Chilli', 'Cold-Pressed Olive Oil'],
    variants: JAR_SIZES,
    swatches: [SWATCH_OLIVE_GREEN, SWATCH_HOT_RED],
    pairsWithIds: ['dc-ala-kyfik', 'dc-maabooch-shagra'],
  },
  {
    id: 'dc-ala-kyfik',
    name: 'Ala Kyfik',
    category: 'Ottomans & footstools',
    collection: 'Chilli Pastes',
    priceUsd: 10.61, // ~BHD 4.000
    image: VANCE_EDITORIAL_VISUALS.realJarsLineup,
    description:
      'The secret behind every great dish — coarse-crushed red chillies, sun-dried spices, garlic confit, and toasted sesame/herbs. Spoon over eggs, grills, or warm bread.',
    dimensions: '250g Red-Lid Glass Jar · Heat 4/5 (Hot)',
    materials: ['Sun-Dried Crushed Chillies', 'Roasted Garlic', 'Bahraini Spice Blend'],
    variants: JAR_SIZES,
    swatches: [SWATCH_PASTE_CRIMSON, SWATCH_HOT_RED],
    pairsWithIds: ['dc-wanaseh', 'dc-maabooch-shagra'],
  },
  {
    id: 'dc-maabooch-shagra',
    name: 'Maabooch Shagra',
    category: 'Ottomans & footstools',
    collection: 'Chilli Pastes',
    priceUsd: 11.94, // ~BHD 4.500
    image: VANCE_EDITORIAL_VISUALS.realJarsLineup,
    description:
      'Fiery orange-red Bahraini shagra chilli maabooch prepared in small batches with pure oil, pickled aromatics, and bold heat.',
    dimensions: '250g Red-Lid Glass Jar · Heat 5/5 (Extreme)',
    materials: ['Shagra Red Chillies', 'Pure Olive Oil', 'Toasted Coriander & Garlic'],
    variants: JAR_SIZES,
    swatches: [SWATCH_PASTE_CRIMSON, SWATCH_EXTREME_BLACK],
    pairsWithIds: ['dc-wanaseh', 'dc-ala-kyfik'],
  },
  {
    id: 'dc-red-habanero',
    name: 'Red Habanero',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 11.94, // ~BHD 4.500
    image: VANCE_PACKSHOTS.bottleRedHabanero,
    description:
      'Small-batch red habanero (الحمر) blended with sun-dried chillies, crushed red pepper spice, and sea salt. Serious kick while keeping rich crimson flavor front and center.',
    dimensions: '148ml Red-Band Bottle · Heat 4/5 (Hot)',
    materials: ['Fresh Red Habanero', 'Sun-Dried Chillies', 'Apple Cider Vinegar'],
    variants: BOTTLE_SIZES,
    swatches: [SWATCH_HOT_RED, SWATCH_EXTREME_BLACK],
    pairsWithIds: ['dc-mango-tango', 'dc-lumi'],
  },
  {
    id: 'dc-piri-piri',
    name: 'Piri Piri',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 11.14, // ~BHD 4.200
    image: VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    description:
      'Vibrant crushed bird’s eye chillies blended with sun-ripened lemon juice, oregano, and toasted garlic. Made for charcoal-grilled chicken.',
    dimensions: '250ml Woozy Bottle · Heat 3/5 (Hot)',
    materials: ['African Bird’s Eye Chilli', 'Fresh Lemon', 'Oregano & Garlic'],
    variants: BOTTLE_SIZES,
    swatches: [SWATCH_HOT_RED, SWATCH_MILD_GOLD],
    pairsWithIds: ['dc-cayenne', 'dc-wanaseh'],
  },
  {
    id: 'dc-ghost',
    name: 'Ghost',
    category: 'Bean bags',
    collection: 'Extreme Collection',
    priceUsd: 14.59, // ~BHD 5.500
    image: VANCE_EDITORIAL_VISUALS.heroCampaign,
    description:
      'Crafted with slow-smoked Bhut Jolokia ghost peppers and dark molasses notes. Not for the faint-hearted — deep, lingering volcanic warmth.',
    dimensions: '148ml Woozy Bottle · Heat 5/5 (Extreme)',
    materials: ['Bhut Jolokia Ghost Pepper', 'Smoked Paprika', 'Charred Shallot'],
    variants: BOTTLE_SIZES,
    swatches: [SWATCH_EXTREME_BLACK, SWATCH_HOT_RED],
    pairsWithIds: ['dc-cobra', 'dc-volcano'],
  },
  {
    id: 'dc-cobra',
    name: 'Cobra',
    category: 'Bean bags',
    collection: 'Extreme Collection',
    priceUsd: 15.38, // ~BHD 5.800
    image: VANCE_EDITORIAL_VISUALS.edExtremeLava,
    description:
      'Fast-striking Trinidad Scorpion chilli balanced with black peppercorn and roasted cumin. Prescribed strictly for seasoned heat seekers.',
    dimensions: '148ml Woozy Bottle · Heat 5/5 (Extreme)',
    materials: ['Trinidad Scorpion Chilli', 'Cracked Black Pepper', 'Roasted Cumin'],
    variants: BOTTLE_SIZES,
    swatches: [SWATCH_EXTREME_BLACK],
    pairsWithIds: ['dc-ghost', 'dc-volcano'],
  },
  {
    id: 'dc-volcano',
    name: 'Volcano',
    category: 'Bean bags',
    collection: 'Extreme Collection',
    priceUsd: 16.45, // ~BHD 6.200
    image: VANCE_EDITORIAL_VISUALS.edExtremeLava,
    description:
      'Our flagship Extreme reserve. Handle with care — a triple-chilli eruption of Carolina Reaper, Ghost, and smoked habanero.',
    dimensions: '148ml Woozy Bottle · Heat 5/5 (Extreme)',
    materials: ['Carolina Reaper', 'Ghost Pepper', 'Smoked Habanero'],
    variants: BOTTLE_SIZES,
    swatches: [SWATCH_EXTREME_BLACK],
    pairsWithIds: ['dc-ghost', 'dc-maabooch-shagra'],
  },
  {
    id: 'dc-prescription-trio',
    name: 'Bahraini Sauces Box',
    category: 'Side Tables',
    collection: 'Gift Sets',
    priceUsd: 39.79, // ~BHD 15.000
    image: VANCE_EDITORIAL_VISUALS.realSaucesLineup,
    description:
      'Our signature Bahraini sauces gift box featuring Lumi, Isbar Bahrini, Toot Baharain, Mango Tango, Tamr Hindi, and Cayenne in a Dr. Chilli presentation sleeve.',
    dimensions: 'Collector Bottle Set · Mild & Hot',
    materials: ['Lumi', 'Isbar Bahrini', 'Mango Tango', 'Cayenne'],
    variants: GIFT_SIZES,
    swatches: [SWATCH_HOT_RED, SWATCH_MILD_GOLD],
    pairsWithIds: ['dc-extreme-dare-box', 'dc-wanaseh'],
  },
  {
    id: 'dc-extreme-dare-box',
    name: 'The Jars Trio Set',
    category: 'Side Tables',
    collection: 'Gift Sets',
    priceUsd: 31.83, // ~BHD 12.000
    image: VANCE_EDITORIAL_VISUALS.realJarsLineup,
    description:
      'All three signature red-lid pantry jars tied with twine — Wanaseh (Chili Olives), Ala Kyfik (Crushed Chilli Relish), and Maabooch Shagra.',
    dimensions: '3 × Artisan Red-Lid Jars',
    materials: ['Wanaseh', 'Ala Kyfik', 'Maabooch Shagra'],
    variants: GIFT_SIZES,
    swatches: [SWATCH_PASTE_CRIMSON, SWATCH_OLIVE_GREEN],
    pairsWithIds: ['dc-prescription-trio', 'dc-lumi'],
  },
];

export const VANCE_PRODUCTS: Product[] = VANCE_SEEDS.map((seed) => {
  const meta = VANCE_PRODUCT_META[seed.id];
  return {
    id: seed.id,
    name: seed.name,
    collection: seed.collection,
    fabricMill: 'Dr. Chilli Bahrain',
    category: seed.category,
    subType: meta?.filterCategory || 'Hot Sauces',
    usage: 'Indoor',
    texture: 'Woven Linen',
    loungeStyle: 'Structured',
    priceUsd: seed.priceUsd,
    isNew: meta?.statusTag === 'Best Seller' || meta?.statusTag === 'Extreme Heat',
    image: seed.image,
    gallery: meta?.galleryImages || [seed.image],
    swatches: seed.swatches,
    extraSwatchesCount: 0,
    variants: seed.variants,
    dimensionsFront: { width: seed.dimensions, height: meta?.heelHeight || 'Hot' },
    dimensionsSide: { length: meta?.material || 'Real Chillies', height: meta?.subtitle || seed.collection },
    bullets: [
      meta?.subtitle || seed.collection,
      'Small-batch crafted in Bahrain with 100% real chillies',
      'Same-day & next-day local delivery across Bahrain',
    ],
    headlineDescription: meta?.subtitle || seed.collection,
    extendedDescription: seed.description,
    description: seed.description,
    materials: seed.materials,
    pairsWithIds: seed.pairsWithIds,
  };
});
