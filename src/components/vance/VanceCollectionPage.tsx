import React, { useEffect, useMemo, useState } from 'react';
import { Heart, ChevronDown, X } from 'lucide-react';
import {
  Product,
  CollectionCategory,
  CurrencyConfig,
  formatPrice,
} from '../../data/catalog';
import {
  VANCE_COLLECTION_META,
  VANCE_PRODUCT_META,
  getVanceProductImageProps,
} from '../../data/vanceCatalog';
import { VANCE_EDITORIAL_VISUALS } from '../../data/vanceVisuals';
import {
  VanceFilterDrawer,
  VanceFilterState,
  EMPTY_VANCE_FILTERS,
} from './VanceFilterDrawer';
import { VanceExclusiveServices } from './VanceExclusiveServices';
import { VanceFooter } from './VanceFooter';

interface VanceCollectionPageProps {
  category: CollectionCategory;
  products: Product[];
  currency: CurrencyConfig;
  lang?: 'en' | 'ar';
  savedIds: string[];
  onToggleSave: (productId: string) => void;
  onSelectProduct: (product: Product, swatchName?: string) => void;
  onSelectCategory: (cat: CollectionCategory) => void;
  onOpenModal: (modal: 'trade' | 'account' | 'materials') => void;
}

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'newest';

function deriveInitialFiltersFromCategory(cat: CollectionCategory): VanceFilterState {
  if (cat === 'Bean bags') {
    return { ...EMPTY_VANCE_FILTERS, categories: ['Hot Sauces'], heelHeights: ['Extreme'] };
  }
  if (cat === 'Hammocks') {
    return { ...EMPTY_VANCE_FILTERS, categories: ['Hot Sauces'], heelHeights: ['Mild'] };
  }
  if (cat === 'Loungers & Daybeds') {
    return { ...EMPTY_VANCE_FILTERS, categories: ['Hot Sauces'] };
  }
  if (cat === 'Outdoor lounge chairs') {
    return { ...EMPTY_VANCE_FILTERS, categories: ['Chili Olives'] };
  }
  if (cat === 'Ottomans & footstools') {
    return { ...EMPTY_VANCE_FILTERS, categories: ['Chilli Pastes'] };
  }
  if (cat === 'Side Tables') {
    return { ...EMPTY_VANCE_FILTERS, categories: ['Gift Sets'] };
  }
  return EMPTY_VANCE_FILTERS;
}

function applyVanceFilters(list: Product[], filters: VanceFilterState): Product[] {
  return list.filter((item) => {
    const meta = VANCE_PRODUCT_META[item.id];
    if (!meta) return true;
    if (filters.categories.length > 0 && !filters.categories.includes(meta.filterCategory)) {
      return false;
    }
    if (
      filters.colours.length > 0 &&
      !filters.colours.some((c) => meta.colours.includes(c))
    ) {
      return false;
    }
    if (
      filters.sizes.length > 0 &&
      !filters.sizes.some((sz) => meta.sizes.includes(sz))
    ) {
      return false;
    }
    if (
      filters.heelHeights.length > 0 &&
      !filters.heelHeights.includes(meta.heelHeight)
    ) {
      return false;
    }
    if (filters.materials.length > 0 && !filters.materials.includes(meta.material)) {
      return false;
    }
    return true;
  });
}

export const VanceCollectionPage: React.FC<VanceCollectionPageProps> = ({
  category,
  products,
  currency,
  lang = 'en',
  savedIds,
  onToggleSave,
  onSelectProduct,
  onSelectCategory,
  onOpenModal,
}) => {
  const isAr = lang === 'ar';
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<VanceFilterState>(() =>
    deriveInitialFiltersFromCategory(category)
  );
  const [draftFilters, setDraftFilters] = useState<VanceFilterState>(() =>
    deriveInitialFiltersFromCategory(category)
  );
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [activeSwatchById, setActiveSwatchById] = useState<Record<string, string>>({});

  useEffect(() => {
    const next = deriveInitialFiltersFromCategory(category);
    setAppliedFilters(next);
    setDraftFilters(next);
  }, [category]);

  const draftMatchCount = useMemo(
    () => applyVanceFilters(products, draftFilters).length,
    [products, draftFilters]
  );

  const filteredAndSorted = useMemo(() => {
    const base = applyVanceFilters(products, appliedFilters);
    if (sortBy === 'price-asc') {
      return [...base].sort((a, b) => a.priceUsd - b.priceUsd);
    }
    if (sortBy === 'price-desc') {
      return [...base].sort((a, b) => b.priceUsd - a.priceUsd);
    }
    if (sortBy === 'newest') {
      return [...base].reverse();
    }
    return base;
  }, [products, appliedFilters, sortBy]);

  const activeFilterCount =
    appliedFilters.categories.length +
    appliedFilters.colours.length +
    appliedFilters.sizes.length +
    appliedFilters.heelHeights.length +
    appliedFilters.materials.length;

  const metaHeading = VANCE_COLLECTION_META[category] || VANCE_COLLECTION_META.All;

  const openFilterAt = (section?: string) => {
    setDraftFilters(appliedFilters);
    setDrawerOpen(true);
    if (section) {
      setTimeout(() => {
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 260);
    }
  };

  const renderProductTile = (product: Product) => {
    const meta = VANCE_PRODUCT_META[product.id];
    const isSaved = savedIds.includes(product.id);
    const chosenSwatch = activeSwatchById[product.id] || product.swatches[0].name;
    const imgProps = getVanceProductImageProps(product.id, product.image);

    return (
      <div
        key={product.id}
        className="relative bg-[#F7F7F7] flex flex-col justify-between group overflow-hidden"
      >
        {/* Top Image Box: Uniform 3:4 Full-Bleed Frame */}
        <div className="relative w-full aspect-[3/4] bg-[#F5F5F5] overflow-hidden">
          {/* Top Row: Status label + Wishlist Heart */}
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between z-10 pointer-events-none">
            {meta?.statusTag || product.isNew ? (
              <span className="text-[10px] font-medium text-[#333333] tracking-[0.01em] bg-white/90 px-1.5 py-0.5 pointer-events-auto">
                {meta?.statusTag || 'Small Batch'}
              </span>
            ) : (
              <span />
            )}
            <button
              type="button"
              aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(product.id);
              }}
              className="p-1 bg-white/85 rounded-full text-[#333333] hover:text-[#D7191F] transition-opacity md:opacity-0 md:group-hover:opacity-100 data-[saved=true]:opacity-100 cursor-pointer pointer-events-auto"
              data-saved={isSaved}
            >
              <Heart
                className={`w-3.5 h-3.5 stroke-[1.5] ${
                  isSaved ? 'fill-[#D7191F] text-[#D7191F]' : ''
                }`}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(product, chosenSwatch)}
            className="w-full h-full block cursor-pointer"
          >
            <img
              src={product.image}
              alt={product.name}
              style={imgProps.style}
              className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${imgProps.className}`}
            />
          </button>
        </div>

        {/* Bottom Metadata Row: Name + Price Left / Heat Tier Swatch Dots Right */}
        <div className="flex items-end justify-between gap-2 z-10 px-3.5 py-3 bg-[#FFFFFF] border-t border-[#EFEFEF]">
          <button
            type="button"
            onClick={() => onSelectProduct(product, chosenSwatch)}
            className="text-left min-w-0 cursor-pointer"
          >
            <p className="text-[12px] font-semibold text-[#111111] truncate leading-[1.3]">
              {isAr && meta ? meta.arabicName : product.name}
              {!isAr && meta ? ` · ${meta.arabicName}` : ''}
            </p>
            <p className="text-[12px] text-[#D7191F] font-medium tabular-nums mt-0.5">
              {formatPrice(product.priceUsd, currency, false)}
            </p>
          </button>

          {product.swatches.length > 0 && (
            <div className="flex items-center gap-1.5 shrink-0 pb-0.5">
              {product.swatches.map((sw) => {
                const selected = sw.name === chosenSwatch;
                return (
                  <button
                    key={sw.name}
                    type="button"
                    title={sw.name}
                    aria-label={`Select ${sw.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSwatchById((prev) => ({ ...prev, [product.id]: sw.name }));
                    }}
                    className={`w-2.5 h-2.5 rounded-full border cursor-pointer transition-transform ${
                      selected
                        ? 'border-[#141010] scale-110 ring-1 ring-offset-1 ring-[#D7191F]'
                        : 'border-black/20 hover:scale-110'
                    }`}
                    style={{ backgroundColor: sw.hex }}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderEditorialBlock = (
    keyId: string,
    imgSrc: string,
    alt: string,
    targetCat: CollectionCategory,
    colPlacement: string
  ) => (
    <button
      key={keyId}
      type="button"
      onClick={() => onSelectCategory(targetCat)}
      className={`col-span-2 ${colPlacement} relative aspect-[4/5] lg:aspect-auto w-full h-full min-h-[340px] overflow-hidden bg-[#E6E6E6] group cursor-pointer`}
    >
      <img
        src={imgSrc}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
    </button>
  );

  const showEditorialInserts = filteredAndSorted.length >= 10;

  return (
    <div className="bg-[#FFFFFF] text-[#111111] min-h-screen">
      {/* Page Title */}
      <div className="py-5 md:py-6 px-5 text-center border-b border-[#EFEFEF]">
        <h1 className="text-[14px] md:text-[15px] font-semibold tracking-[0.01em] text-[#111111]">
          {metaHeading.title}
        </h1>
      </div>

      {/* Filter Toolbar Row */}
      <div className="sticky top-[86px] md:top-[90px] z-30 bg-[#FFFFFF] border-b border-[#ECECEC] px-4 md:px-7 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-5 md:gap-7 overflow-x-auto no-scrollbar text-[12px]">
          <button
            type="button"
            onClick={() => openFilterAt()}
            className="font-semibold text-[#111111] hover:opacity-70 shrink-0 cursor-pointer"
          >
            {isAr ? 'تصفية' : 'Filter by'}
            {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </button>
          <button
            type="button"
            onClick={() => openFilterAt('mv-filter-category')}
            className="hidden sm:inline-block text-[#333333] hover:text-[#111111] shrink-0 cursor-pointer"
          >
            {isAr ? 'الفئة' : 'Category'}
          </button>
          <button
            type="button"
            onClick={() => openFilterAt('mv-filter-heel')}
            className="hidden sm:inline-block text-[#333333] hover:text-[#111111] shrink-0 cursor-pointer"
          >
            {isAr ? 'درجة الحرارة' : 'Heat Level'}
          </button>
          <button
            type="button"
            onClick={() => openFilterAt('mv-filter-colour')}
            className="hidden md:inline-block text-[#333333] hover:text-[#111111] shrink-0 cursor-pointer"
          >
            {isAr ? 'النكهة' : 'Flavour'}
          </button>
          <button
            type="button"
            onClick={() => openFilterAt('mv-filter-size')}
            className="hidden md:inline-block text-[#333333] hover:text-[#111111] shrink-0 cursor-pointer"
          >
            {isAr ? 'الحجم' : 'Size'}
          </button>
          <button
            type="button"
            onClick={() => openFilterAt('mv-filter-material')}
            className="hidden md:inline-block text-[#333333] hover:text-[#111111] shrink-0 cursor-pointer"
          >
            {isAr ? 'نوع الفلفل' : 'Chilli Base'}
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setAppliedFilters(EMPTY_VANCE_FILTERS);
                setDraftFilters(EMPTY_VANCE_FILTERS);
              }}
              className="inline-flex items-center gap-1 text-[11px] text-[#767676] hover:text-[#111111] shrink-0 cursor-pointer"
            >
              <X className="w-3 h-3" />
              <span>{isAr ? 'مسح' : 'Clear'}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-5 shrink-0 text-[12px]">
          <span className="text-[#666666] tabular-nums hidden sm:inline">
            {filteredAndSorted.length} {isAr ? 'منتج' : 'Products'}
          </span>

          <div className="relative inline-flex items-center">
            <select
              aria-label="Sort collection products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="appearance-none bg-transparent pr-4 font-semibold text-[#111111] text-[12px] outline-none cursor-pointer"
            >
              <option value="featured">{isAr ? 'ترتيب حسب' : 'Sort By'}</option>
              <option value="price-asc">{isAr ? 'السعر: الأقل أولاً' : 'Price: Low to High'}</option>
              <option value="price-desc">{isAr ? 'السعر: الأعلى أولاً' : 'Price: High to Low'}</option>
              <option value="newest">{isAr ? 'الأحدث' : 'Newest Arrivals'}</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#111111] pointer-events-none absolute right-0" />
          </div>
        </div>
      </div>

      {/* Main 4-Col Desktop / 2-Col Mobile Grid with Interleaved 2x2 Campaign Tiles */}
      <div className="bg-white">
        {filteredAndSorted.length === 0 ? (
          <div className="py-24 px-6 text-center space-y-4">
            <p className="text-[15px] text-[#111111]">
              {isAr
                ? 'لا توجد منتجات مطابقة للتصفية المختارة.'
                : 'No Dr. Chilli prescriptions matched your selected filters.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setAppliedFilters(EMPTY_VANCE_FILTERS);
                setDraftFilters(EMPTY_VANCE_FILTERS);
                onSelectCategory('All');
              }}
              className="px-6 py-3 bg-[#1A1A1A] text-white text-[11px] font-semibold uppercase tracking-[0.08em] cursor-pointer"
            >
              {isAr ? 'عرض جميع المنتجات' : 'VIEW ALL PRESCRIPTIONS'}
            </button>
          </div>
        ) : showEditorialInserts ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0.5 bg-white">
            {/* Row 1 (4 tiles) */}
            {filteredAndSorted.slice(0, 4).map(renderProductTile)}

            {/* Rows 2-3: 4 products on left cols 1-2, 2x2 Editorial Extreme Lava on right cols 3-4 */}
            {filteredAndSorted.slice(4, 6).map(renderProductTile)}
            {renderEditorialBlock(
              'mv-editorial-1',
              VANCE_EDITORIAL_VISUALS.edExtremeLava,
              'Dr. Chilli Extreme Volcano Editorial',
              'Bean bags',
              'lg:row-span-2 lg:col-start-3'
            )}
            {filteredAndSorted.slice(6, 8).map(renderProductTile)}

            {/* Rows 4-5: 2x2 Editorial Mild/Hot Kitchen on left cols 1-2, 4 products on right cols 3-4 */}
            {renderEditorialBlock(
              'mv-editorial-2',
              VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
              'Dr. Chilli Mild and Hot Kitchen',
              'Loungers & Daybeds',
              'lg:row-span-2'
            )}
            {filteredAndSorted.slice(8, 12).map(renderProductTile)}

            {/* Rows 6+: Remaining products neatly aligned */}
            {filteredAndSorted.slice(12, 14).map(renderProductTile)}
            {renderEditorialBlock(
              'mv-editorial-3',
              VANCE_EDITORIAL_VISUALS.edChilliPaste,
              'Dr. Chilli Crushed Chilli Paste',
              'Ottomans & footstools',
              'lg:row-span-2 lg:col-start-3'
            )}
            {filteredAndSorted.slice(14, 16).map(renderProductTile)}
            {filteredAndSorted.slice(16).map(renderProductTile)}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0.5 bg-white">
            {filteredAndSorted.map(renderProductTile)}
          </div>
        )}
      </div>

      <VanceExclusiveServices lang={lang} onOpenModal={onOpenModal} />
      <VanceFooter lang={lang} onSelectCategory={onSelectCategory} onOpenModal={onOpenModal} />

      <VanceFilterDrawer
        open={drawerOpen}
        lang={lang}
        draftFilters={draftFilters}
        matchingCount={draftMatchCount}
        onChangeDraft={setDraftFilters}
        onClearAll={() => {
          setDraftFilters(EMPTY_VANCE_FILTERS);
        }}
        onApply={() => {
          setAppliedFilters(draftFilters);
          setDrawerOpen(false);
        }}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
};
