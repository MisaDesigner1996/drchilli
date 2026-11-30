import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import {
  VanceFilterCategory,
  VanceFilterColour,
  VanceHeelHeight,
  VanceMaterial,
} from '../../data/vanceCatalog';

export interface VanceFilterState {
  categories: VanceFilterCategory[];
  colours: VanceFilterColour[];
  sizes: string[];
  heelHeights: VanceHeelHeight[];
  materials: VanceMaterial[];
}

export const EMPTY_VANCE_FILTERS: VanceFilterState = {
  categories: [],
  colours: [],
  sizes: [],
  heelHeights: [],
  materials: [],
};

interface VanceFilterDrawerProps {
  open: boolean;
  lang?: 'en' | 'ar';
  draftFilters: VanceFilterState;
  matchingCount: number;
  initialSection?: 'category' | 'colour' | 'size' | 'heel' | 'material';
  onChangeDraft: (next: VanceFilterState) => void;
  onClearAll: () => void;
  onApply: () => void;
  onClose: () => void;
}

const CATEGORIES: VanceFilterCategory[] = [
  'Hot Sauces',
  'Chili Olives',
  'Chilli Pastes',
  'Gift Sets',
];

const COLOURS: Array<{ label: VanceFilterColour; hex: string }> = [
  { label: 'Fiery', hex: '#D7191F' },
  { label: 'Smoky', hex: '#141010' },
  { label: 'Citrus', hex: '#C9A24B' },
  { label: 'Garlic', hex: '#DFD2BF' },
  { label: 'Herbal', hex: '#5D6E3A' },
  { label: 'Fruity', hex: '#FF5A1F' },
];

const SIZES = ['148ml', '250ml', '250g', '350g', '3-Pack'];
const HEAT_LEVELS: VanceHeelHeight[] = ['Mild', 'Hot', 'Extreme'];
const INGREDIENTS: VanceMaterial[] = [
  'Habanero',
  'Ghost Pepper',
  'Piri Piri',
  'Olives',
  'Crushed Chilli',
];

function toggleInList<T>(list: T[], val: T): T[] {
  return list.includes(val) ? list.filter((i) => i !== val) : [...list, val];
}

export const VanceFilterDrawer: React.FC<VanceFilterDrawerProps> = ({
  open,
  lang = 'en',
  draftFilters,
  matchingCount,
  onChangeDraft,
  onClearAll,
  onApply,
  onClose,
}) => {
  const isAr = lang === 'ar';
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-black/45 flex"
          onClick={onClose}
        >
          <motion.aside
            aria-label="Filter collection"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFFFF] text-[#111111] w-full max-w-[540px] h-full flex flex-col justify-between shadow-2xl"
          >
            {/* Top Sticky Header */}
            <div className="px-6 py-4 border-b border-[#EAEAEA] flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-4 md:gap-6 overflow-x-auto no-scrollbar text-[12px]">
                <span className="font-semibold text-[#111111] shrink-0">
                  {isAr ? 'تصفية حسب' : 'Filter by'}
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSection('mv-filter-category')}
                  className="text-[#333333] hover:text-[#111111] shrink-0 cursor-pointer"
                >
                  {isAr ? 'الفئة' : 'Category'}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('mv-filter-heel')}
                  className="text-[#333333] hover:text-[#111111] shrink-0 cursor-pointer"
                >
                  {isAr ? 'درجة الحرارة' : 'Heat Level'}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('mv-filter-colour')}
                  className="text-[#333333] hover:text-[#111111] shrink-0 cursor-pointer"
                >
                  {isAr ? 'النكهة' : 'Flavour'}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('mv-filter-size')}
                  className="text-[#333333] hover:text-[#111111] shrink-0 cursor-pointer"
                >
                  {isAr ? 'الحجم' : 'Size'}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('mv-filter-material')}
                  className="text-[#333333] hover:text-[#111111] shrink-0 cursor-pointer"
                >
                  {isAr ? 'المكونات' : 'Chilli Type'}
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close filters"
                className="p-1 text-[#111111] hover:opacity-65 shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[1.35]" />
              </button>
            </div>

            {/* Scrollable Filter Sections */}
            <div className="flex-1 overflow-y-auto px-6 py-7 space-y-9">
              {/* Category */}
              <section id="mv-filter-category" className="space-y-4">
                <h3 className="text-[13px] font-semibold text-[#111111]">
                  {isAr ? 'الفئة' : 'Category'}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {CATEGORIES.map((cat) => {
                    const active = draftFilters.categories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() =>
                          onChangeDraft({
                            ...draftFilters,
                            categories: toggleInList(draftFilters.categories, cat),
                          })
                        }
                        className={`h-[44px] px-2 text-[12px] border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#111111] font-semibold text-[#111111]'
                            : 'border-[#E0E0E0] font-normal text-[#333333] hover:border-[#999999]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Heat Level */}
              <section id="mv-filter-heel" className="space-y-4">
                <h3 className="text-[13px] font-semibold text-[#111111]">
                  {isAr ? 'درجة الحرارة' : 'Heat Level'}
                </h3>
                <div className="grid grid-cols-3 gap-2.5">
                  {HEAT_LEVELS.map((hh) => {
                    const active = draftFilters.heelHeights.includes(hh);
                    return (
                      <button
                        key={hh}
                        type="button"
                        onClick={() =>
                          onChangeDraft({
                            ...draftFilters,
                            heelHeights: toggleInList(draftFilters.heelHeights, hh),
                          })
                        }
                        className={`h-[44px] px-2 text-[12px] border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#111111] font-semibold text-[#111111]'
                            : 'border-[#E0E0E0] font-normal text-[#333333] hover:border-[#999999]'
                        }`}
                      >
                        {hh}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Flavour */}
              <section id="mv-filter-colour" className="space-y-4">
                <h3 className="text-[13px] font-semibold text-[#111111]">
                  {isAr ? 'ملف النكهة' : 'Flavour Profile'}
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {COLOURS.map((col) => {
                    const active = draftFilters.colours.includes(col.label);
                    return (
                      <button
                        key={col.label}
                        type="button"
                        onClick={() =>
                          onChangeDraft({
                            ...draftFilters,
                            colours: toggleInList(draftFilters.colours, col.label),
                          })
                        }
                        className={`h-[46px] px-3.5 flex items-center gap-3 text-[12px] border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#111111] font-semibold text-[#111111]'
                            : 'border-[#E0E0E0] font-normal text-[#333333] hover:border-[#999999]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/10"
                          style={{ backgroundColor: col.hex }}
                        />
                        <span>{col.label}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Size */}
              <section id="mv-filter-size" className="space-y-4">
                <h3 className="text-[13px] font-semibold text-[#111111]">
                  {isAr ? 'الحجم' : 'Size'}
                </h3>
                <div className="grid grid-cols-5 gap-2">
                  {SIZES.map((sz) => {
                    const active = draftFilters.sizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() =>
                          onChangeDraft({
                            ...draftFilters,
                            sizes: toggleInList(draftFilters.sizes, sz),
                          })
                        }
                        className={`h-[42px] px-1 text-[12px] border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#111111] font-semibold text-[#111111]'
                            : 'border-[#E0E0E0] font-normal text-[#333333] hover:border-[#999999]'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Base Chilli */}
              <section id="mv-filter-material" className="space-y-4">
                <h3 className="text-[13px] font-semibold text-[#111111]">
                  {isAr ? 'نوع الفلفل' : 'Chilli Base'}
                </h3>
                <div className="grid grid-cols-3 gap-2.5">
                  {INGREDIENTS.map((mat) => {
                    const active = draftFilters.materials.includes(mat);
                    return (
                      <button
                        key={mat}
                        type="button"
                        onClick={() =>
                          onChangeDraft({
                            ...draftFilters,
                            materials: toggleInList(draftFilters.materials, mat),
                          })
                        }
                        className={`h-[44px] px-2 text-[12px] border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#111111] font-semibold text-[#111111]'
                            : 'border-[#E0E0E0] font-normal text-[#333333] hover:border-[#999999]'
                        }`}
                      >
                        {mat}
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Sticky Bottom Dual Actions */}
            <div className="px-6 py-4 bg-white border-t border-[#EAEAEA] grid grid-cols-2 gap-3 shrink-0">
              <button
                type="button"
                onClick={onClearAll}
                className="h-[46px] bg-white border border-[#111111] text-[#111111] text-[12px] font-semibold tracking-[0.08em] uppercase hover:bg-[#F5F5F5] transition-colors cursor-pointer"
              >
                {isAr ? 'مسح' : 'CLEAR'}
              </button>
              <button
                type="button"
                onClick={onApply}
                className="h-[46px] bg-[#141010] text-white text-[12px] font-semibold tracking-[0.08em] uppercase hover:bg-[#D7191F] transition-colors cursor-pointer"
              >
                {isAr ? `تطبيق (${matchingCount})` : `APPLY (${matchingCount})`}
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
