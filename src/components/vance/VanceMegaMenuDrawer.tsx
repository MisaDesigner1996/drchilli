import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { CollectionCategory } from '../../data/catalog';
import { VANCE_EDITORIAL_VISUALS } from '../../data/vanceVisuals';

interface VanceMegaMenuDrawerProps {
  open: boolean;
  lang?: 'en' | 'ar';
  onClose: () => void;
  onNavigateCollection: (cat: CollectionCategory) => void;
  onOpenAppointment: () => void;
}

type PrimarySectionKey = 'shop' | 'heat' | 'olives' | 'pastes' | 'recipes' | 'story';

interface SubLinkItem {
  label: string;
  labelAr: string;
  italic?: boolean;
  category: CollectionCategory;
}

const PRIMARY_ITEMS: Array<{
  key: PrimarySectionKey;
  label: string;
  labelAr: string;
  isRed?: boolean;
}> = [
  { key: 'heat', label: 'Extreme Heat', labelAr: 'الحرارة القصوى', isRed: true },
  { key: 'shop', label: 'Hot Sauces', labelAr: 'الصلصات الحارة' },
  { key: 'olives', label: 'Chili Olives', labelAr: 'الزيتون الحار' },
  { key: 'pastes', label: 'Chilli Pastes', labelAr: 'معجون الفلفل' },
  { key: 'recipes', label: 'Recipes', labelAr: 'الوصفات' },
  { key: 'story', label: 'Our Story', labelAr: 'قصتنا' },
];

const SUB_MENU_MAP: Record<PrimarySectionKey, SubLinkItem[]> = {
  heat: [
    { label: 'Meet the Extreme Collection', labelAr: 'مجموعة الحرارة القصوى', italic: true, category: 'Bean bags' },
    { label: 'Maabooch Shagra · Fiery Jar', labelAr: 'معبوج شقراء · حار جداً', category: 'Bean bags' },
    { label: 'Ghost · Black Band', labelAr: 'شبح الفلفل · حار جداً', category: 'Bean bags' },
    { label: 'Cobra · Trinidad Scorpion', labelAr: 'كوبرا · فلفل العقرب', category: 'Bean bags' },
    { label: 'Volcano · Handle With Care', labelAr: 'بركان · يُستخدم بحذر', category: 'Bean bags' },
  ],
  shop: [
    { label: 'All Prescriptions', labelAr: 'جميع المنتجات', category: 'All' },
    { label: 'Lumi · Mango Tango · Tamr Hindi', labelAr: 'لومي · مانجو تانجو · تمر هندي', italic: true, category: 'Hammocks' },
    { label: 'Isbar Bahrini & Toot Baharain', labelAr: 'إصبار بحريني وتوت بحريني', category: 'Hammocks' },
    { label: 'Cayenne · Red Habanero · Piri Piri', labelAr: 'كايين · هابينيرو · بيري بيري', category: 'Loungers & Daybeds' },
    { label: 'Bahraini Sauces Gift Box', labelAr: 'صندوق الصلصات البحرينية', category: 'Side Tables' },
  ],
  olives: [
    { label: 'All Chili Olives', labelAr: 'جميع أنواع الزيتون الحار', category: 'Outdoor lounge chairs' },
    { label: 'Wanaseh · Crushed Chili Olives', labelAr: 'وناسة · زيتون بالفلفل الحار', italic: true, category: 'Outdoor lounge chairs' },
    { label: 'The Jars Trio Set', labelAr: 'مجموعة البرطمانات الثلاثية', category: 'Side Tables' },
  ],
  pastes: [
    { label: 'All Chilli Pastes', labelAr: 'جميع أنواع معجون الفلفل', category: 'Ottomans & footstools' },
    { label: 'Ala Kyfik · Crushed Chilli Jar', labelAr: 'على كيفك · معجون فلفل مجروش', italic: true, category: 'Ottomans & footstools' },
    { label: 'Maabooch Shagra · Extreme Jar', labelAr: 'معبوج شقراء · حار جداً', category: 'Ottomans & footstools' },
  ],
  recipes: [
    { label: 'Grilled Chicken & Piri Piri', labelAr: 'دجاج مشوي مع بيري بيري', italic: true, category: 'Loungers & Daybeds' },
    { label: 'Shawarma with Tamr Hindi & Cayenne', labelAr: 'شاورما مع تمر هندي وكايين', category: 'Hammocks' },
    { label: 'Machboos with Maabooch Shagra', labelAr: 'مجبوس مع معبوج شقراء', category: 'Ottomans & footstools' },
    { label: 'Bahraini Mezze & Wanaseh Olives', labelAr: 'تقديمات المزة مع زيتون وناسة', category: 'Outdoor lounge chairs' },
  ],
  story: [
    { label: 'Flavor Is the Best Medicine', labelAr: 'النكهة هي أفضل دواء', italic: true, category: 'All' },
    { label: 'Small-Batch Craft in Bahrain', labelAr: 'صناعة يدوية في البحرين', category: 'All' },
    { label: 'Bahrain Stockists & Contact', labelAr: 'مواقعنا في البحرين', category: 'All' },
  ],
};

export const VanceMegaMenuDrawer: React.FC<VanceMegaMenuDrawerProps> = ({
  open,
  lang = 'en',
  onClose,
  onNavigateCollection,
  onOpenAppointment,
}) => {
  const isAr = lang === 'ar';
  const [activeKey, setActiveKey] = useState<PrimarySectionKey>('shop');
  const [mobileSubView, setMobileSubView] = useState(false);

  const activeSubLinks = SUB_MENU_MAP[activeKey];

  const handleLinkClick = (cat: CollectionCategory, label: string) => {
    if (label === 'Bahrain Stockists & Contact') {
      onClose();
      onOpenAppointment();
      return;
    }
    onClose();
    onNavigateCollection(cat);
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
            aria-label="Navigation menu"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFFFF] text-[#111111] w-full md:w-[680px] h-full flex shadow-2xl overflow-hidden"
          >
            {/* Column 1: Featured Card + Primary Categories */}
            <div
              className={`w-full md:w-[300px] shrink-0 h-full overflow-y-auto border-r border-[#EAEAEA] flex flex-col justify-between ${
                mobileSubView ? 'hidden md:flex' : 'flex'
              }`}
            >
              <div>
                <div className="px-5 pt-4 pb-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close navigation menu"
                    className="p-1 text-[#111111] hover:opacity-65 cursor-pointer"
                  >
                    <X className="w-5 h-5 stroke-[1.35]" />
                  </button>
                </div>

                {/* Editorial Featured Card */}
                <div className="px-5 pb-6">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateCollection('All');
                    }}
                    className="w-full text-left group cursor-pointer"
                  >
                    <div className="w-full aspect-[4/3] overflow-hidden bg-[#EAEAEA]">
                      <img
                        src={VANCE_EDITORIAL_VISUALS.edHotSaucesFort}
                        alt="Dr. Chilli Bahraini Sauces"
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-2.5 text-[12px] font-semibold tracking-[0.01em] text-[#111111]">
                      {isAr ? 'وصفات د. تشيلي — البحرين' : 'Dr. Chilli — Spice Up Your Life'}
                    </p>
                  </button>
                </div>

                {/* Primary Navigation List */}
                <nav className="px-5 pb-8 space-y-5">
                  {PRIMARY_ITEMS.map((item) => {
                    const isActive = activeKey === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onMouseEnter={() => setActiveKey(item.key)}
                        onClick={() => {
                          setActiveKey(item.key);
                          setMobileSubView(true);
                        }}
                        className={`w-full flex items-center justify-between text-left text-[14px] transition-opacity hover:opacity-70 cursor-pointer ${
                          item.isRed
                            ? 'text-[#D7191F] font-normal'
                            : isActive
                            ? 'text-[#111111] font-semibold'
                            : 'text-[#111111] font-normal'
                        }`}
                      >
                        <span>{isAr ? item.labelAr : item.label}</span>
                        {isActive && (
                          <ChevronRight className={`w-4 h-4 stroke-[1.5] text-[#111111] ${isAr ? 'rotate-180' : ''}`} />
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Column 2: Contextual Sub-Categories + Editorial Insert */}
            <div
              className={`flex-1 h-full overflow-y-auto px-7 md:px-9 py-5 flex flex-col justify-between ${
                mobileSubView ? 'flex' : 'hidden md:flex'
              }`}
            >
              <div>
                {/* Mobile Back Bar */}
                <div className="md:hidden flex items-center justify-between pb-4 mb-4 border-b border-[#EAEAEA]">
                  <button
                    type="button"
                    onClick={() => setMobileSubView(false)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#111111] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="capitalize">{activeKey}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close navigation menu"
                    className="p-1 text-[#111111]"
                  >
                    <X className="w-5 h-5 stroke-[1.35]" />
                  </button>
                </div>

                <ul className="space-y-4 pt-1">
                  {activeSubLinks.map((sub) => (
                    <li key={sub.label}>
                      <button
                        type="button"
                        onClick={() => handleLinkClick(sub.category, sub.label)}
                        className={`text-left text-[13px] text-[#111111] hover:underline underline-offset-4 cursor-pointer ${
                          sub.italic ? 'italic' : ''
                        }`}
                      >
                        {isAr ? sub.labelAr : sub.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Editorial Visual */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateCollection('Bean bags');
                }}
                className="mt-8 block w-full aspect-[4/3] overflow-hidden bg-[#141010] group cursor-pointer shrink-0"
              >
                <img
                  src={VANCE_EDITORIAL_VISUALS.realJarsLineup}
                  alt="Dr. Chilli Wanaseh, Ala Kyfik & Maabooch Shagra"
                  className="w-full h-full object-cover object-center scale-[1.24] transition-transform duration-500 group-hover:scale-[1.28]"
                />
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
