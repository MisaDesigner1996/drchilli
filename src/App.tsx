/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import {
  CURRENCIES,
  VANCE_DEFAULT_CURRENCY,
  CurrencyConfig,
  Product,
  CollectionCategory,
} from './data/catalog';
import { BrandTheme } from './data/absoluteCollagenCatalog';
import { VANCE_PRODUCTS } from './data/vanceCatalog';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CategoryTabsSection } from './components/CategoryTabsSection';
import { BenefitsSection } from './components/BenefitsSection';
import { SlideshowBanner } from './components/SlideshowBanner';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { OurStorySection } from './components/OurStorySection';
import { TestimonialsAndJournals } from './components/TestimonialsAndJournals';
import { Footer } from './components/Footer';
import { CollectionPage } from './components/CollectionPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { CartPage } from './components/CartPage';
import { SavedDrawer } from './components/SavedDrawer';
import { SearchModal } from './components/SearchModal';
import { ShopifyCheckoutView, CompletedOrder } from './components/ShopifyCheckoutView';
import { InfoModals } from './components/InfoModals';
import { MobileBottomNav } from './components/MobileBottomNav';
import { DesignSwitcher } from './components/DesignSwitcher';
import { VanceHeader } from './components/vance/VanceHeader';
import { VanceMegaMenuDrawer } from './components/vance/VanceMegaMenuDrawer';
import { VanceSearchDrawer } from './components/vance/VanceSearchDrawer';
import { VanceHomePage } from './components/vance/VanceHomePage';
import { VanceCollectionPage } from './components/vance/VanceCollectionPage';
import { VanceProductDetailPage } from './components/vance/VanceProductDetailPage';
import { VanceFooter } from './components/vance/VanceFooter';

type PageView = 'home' | 'collection' | 'product' | 'cart' | 'checkout';

function getInitialBrandTheme(): BrandTheme {
  try {
    const saved = window.localStorage.getItem('store_brand_theme');
    if (saved === 'kora' || saved === 'vance') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'vance';
}

function getProductsForBrand(_theme: BrandTheme): Product[] {
  return VANCE_PRODUCTS;
}

function getCurrencyForBrand(theme: BrandTheme): CurrencyConfig {
  if (theme === 'vance') return VANCE_DEFAULT_CURRENCY;
  return CURRENCIES[0];
}

export function App() {
  const [brandTheme, setBrandTheme] = useState<BrandTheme>(getInitialBrandTheme);
  const isVance = brandTheme === 'vance';
  const activeProducts = getProductsForBrand(brandTheme);

  const [pageView, setPageView] = useState<PageView>('home');
  const [currency, setCurrency] = useState<CurrencyConfig>(() =>
    getCurrencyForBrand(getInitialBrandTheme())
  );
  const [homeCategory, setHomeCategory] = useState<CollectionCategory>('All');
  const [activeCollection, setActiveCollection] = useState<CollectionCategory>('All');

  const [selectedProductState, setSelectedProductState] = useState<{
    product: Product;
    swatchName?: string;
  }>(() => {
    const initialList = getProductsForBrand(getInitialBrandTheme());
    return { product: initialList[0], swatchName: initialList[0].swatches[0].name };
  });

  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([
    'dc-lumi',
    'dc-toot-bahrini',
    'dc-mango-tango',
    'dc-red-habanero',
    'dc-wanaseh',
  ]);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderNote, setOrderNote] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [vanceMenuOpen, setVanceMenuOpen] = useState(false);
  const [vanceLang, setVanceLang] = useState<'en' | 'ar'>('en');
  const [activeInfoModal, setActiveInfoModal] = useState<
    'trade' | 'account' | 'materials' | null
  >(null);
  const [completedOrders, setCompletedOrders] = useState<CompletedOrder[]>([]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleSwitchBrand = (nextBrand: BrandTheme) => {
    if (nextBrand === brandTheme) return;
    setBrandTheme(nextBrand);
    try {
      window.localStorage.setItem('store_brand_theme', nextBrand);
    } catch {
      // ignore storage errors
    }
    const nextList = getProductsForBrand(nextBrand);
    setCurrency(getCurrencyForBrand(nextBrand));
    setSelectedProductState({
      product: nextList[0],
      swatchName: nextList[0].swatches[0].name,
    });
    setActiveCollection('All');
    setHomeCategory('All');
    setCartItems([]);
    setSavedIds([]);
    setCartOpen(false);
    setSavedOpen(false);
    setSearchOpen(false);
    setVanceMenuOpen(false);
    setActiveInfoModal(null);
    if (pageView === 'checkout') {
      setPageView('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setPageView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHomeSection = (sectionId: string) => {
    setPageView('home');
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const navigateToCollection = (cat: CollectionCategory) => {
    setActiveCollection(cat);
    setPageView('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToProduct = (product: Product, swatchName?: string) => {
    setSelectedProductState({
      product,
      swatchName: swatchName || product.swatches[0].name,
    });
    setRecentlyViewedIds((prev) => [
      product.id,
      ...prev.filter((id) => id !== product.id),
    ]);
    setPageView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToProductById = (productId: string) => {
    const found = activeProducts.find((p) => p.id === productId);
    if (found) {
      navigateToProduct(found, found.swatches[0].name);
    }
  };

  const toggleSaveProduct = (productId: string) => {
    setSavedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const upsertCartItem = (
    product: Product,
    swatchName: string,
    variantName: string,
    quantity = 1
  ) => {
    const key = `${product.id}__${swatchName}__${variantName}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { key, product, swatchName, variantName, quantity }];
    });
  };

  const handleAddToCart = (
    product: Product,
    swatchName: string,
    variantName: string,
    quantity = 1
  ) => {
    upsertCartItem(product, swatchName, variantName, quantity);
    setCartOpen(true);
  };

  const handleExpressCheckout = (
    product: Product,
    swatchName: string,
    variantName: string
  ) => {
    upsertCartItem(product, swatchName, variantName, 1);
    setCartOpen(false);
    setPageView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickAddCompanion = (companion: Product) => {
    upsertCartItem(
      companion,
      companion.swatches[0].name,
      companion.variants[0],
      1
    );
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  if (pageView === 'checkout') {
    return (
      <MotionConfig reducedMotion="user">
        <motion.div
          key="checkout-page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <ShopifyCheckoutView
            brandTheme={brandTheme}
            items={cartItems}
            orderNote={orderNote}
            currency={currency}
            onBackToStore={() => {
              setPageView('cart');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOrderComplete={(order) => {
              setCompletedOrders((prev) => [order, ...prev]);
              setCartItems([]);
              setOrderNote('');
            }}
          />
          <DesignSwitcher activeBrand={brandTheme} onSelectBrand={handleSwitchBrand} />
        </motion.div>
      </MotionConfig>
    );
  }

  const savedProducts = savedIds
    .map((id) => activeProducts.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={isVance && vanceLang === 'ar' ? 'rtl' : 'ltr'}
        className={`min-h-screen pb-[60px] md:pb-0 ${
          isVance
            ? `theme-vance bg-[#FFFFFF] text-[#111111] selection:bg-[#D7191F] selection:text-[#FFFFFF] ${
                vanceLang === 'ar' ? 'font-arabic' : ''
              }`
            : 'bg-[#FBF7EF] text-[#000000] selection:bg-[#262525] selection:text-[#FBF7EF]'
        }`}
      >
        {isVance ? (
          <VanceHeader
            isHomeOverlay={pageView === 'home'}
            cartCount={totalCartCount}
            savedCount={savedIds.length}
            currency={currency}
            lang={vanceLang}
            onToggleLang={() => setVanceLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
            onChangeCurrency={setCurrency}
            onNavigateHome={navigateToHome}
            onNavigateCollection={navigateToCollection}
            onOpenMenu={() => setVanceMenuOpen(true)}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenSaved={() => setSavedOpen(true)}
            onOpenAccount={() => setActiveInfoModal('account')}
            onOpenCart={() => setCartOpen(true)}
            onOpenStoreLocator={() => setActiveInfoModal('trade')}
          />
        ) : (
          <Navbar
            solidHeader={pageView !== 'home' || searchOpen}
            cartCount={totalCartCount}
            savedCount={savedIds.length}
            currency={currency}
            onChangeCurrency={setCurrency}
            onOpenCart={() => setCartOpen(true)}
            onOpenSaved={() => setSavedOpen(true)}
            onNavigateHome={navigateToHome}
            onNavigateCollection={navigateToCollection}
            onNavigateAbout={() => navigateToHomeSection('our-story')}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenModal={(m) => setActiveInfoModal(m)}
          />
        )}

        <AnimatePresence mode="wait">
          {pageView === 'home' && isVance && (
            <motion.main
              key="view-home-vance"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <VanceHomePage
                products={VANCE_PRODUCTS}
                currency={currency}
                lang={vanceLang}
                onSelectProduct={navigateToProduct}
                onSelectCollection={navigateToCollection}
                onOpenModal={(m) => setActiveInfoModal(m)}
              />
            </motion.main>
          )}

          {pageView === 'home' && !isVance && (
            <motion.main
              key="view-home-kora"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <HeroSection onShopRange={() => navigateToCollection('All')} />

              <CategoryTabsSection onSelectCollection={navigateToCollection} />

              <BenefitsSection />

              <SlideshowBanner
                onSelectCategory={(cat) => navigateToCollection(cat)}
                onQuickViewProduct={navigateToProductById}
              />

              <ProductCatalogSection
                products={VANCE_PRODUCTS}
                activeCategory={homeCategory}
                onSelectCategory={setHomeCategory}
                currency={currency}
                onOpenProduct={navigateToProduct}
                onAddToCart={(product, swatchName, variantName) =>
                  handleAddToCart(product, swatchName, variantName, 1)
                }
              />

              <OurStorySection
                brandTheme={brandTheme}
                onOpenMaterials={() => setActiveInfoModal('materials')}
              />

              <TestimonialsAndJournals
                products={VANCE_PRODUCTS}
                onSelectProduct={navigateToProduct}
              />
            </motion.main>
          )}

          {pageView === 'collection' && isVance && (
            <motion.main
              key={`view-collection-vance-${activeCollection}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <VanceCollectionPage
                category={activeCollection}
                products={VANCE_PRODUCTS}
                currency={currency}
                lang={vanceLang}
                savedIds={savedIds}
                onToggleSave={toggleSaveProduct}
                onSelectProduct={navigateToProduct}
                onSelectCategory={navigateToCollection}
                onOpenModal={(m) => setActiveInfoModal(m)}
              />
            </motion.main>
          )}

          {pageView === 'collection' && !isVance && (
            <motion.main
              key={`view-collection-${brandTheme}-${activeCollection}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <CollectionPage
                brandTheme={brandTheme}
                category={activeCollection}
                products={activeProducts}
                currency={currency}
                savedIds={savedIds}
                onToggleSave={toggleSaveProduct}
                onSelectProduct={navigateToProduct}
                onAddToCart={(product, swatchName, variantName) =>
                  handleAddToCart(product, swatchName, variantName, 1)
                }
              />
            </motion.main>
          )}

          {pageView === 'product' && isVance && (
            <motion.main
              key={`view-product-vance-${selectedProductState.product.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <VanceProductDetailPage
                product={selectedProductState.product}
                products={VANCE_PRODUCTS}
                initialSwatchName={selectedProductState.swatchName}
                currency={currency}
                lang={vanceLang}
                savedIds={savedIds}
                recentlyViewedIds={recentlyViewedIds}
                onToggleSave={toggleSaveProduct}
                onAddToCart={handleAddToCart}
                onExpressCheckout={handleExpressCheckout}
                onSelectProduct={navigateToProduct}
                onSelectCollection={navigateToCollection}
                onOpenModal={(m) => setActiveInfoModal(m)}
              />
            </motion.main>
          )}

          {pageView === 'product' && !isVance && (
            <motion.main
              key={`view-product-${brandTheme}-${selectedProductState.product.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductDetailPage
                brandTheme={brandTheme}
                product={selectedProductState.product}
                products={activeProducts}
                initialSwatchName={selectedProductState.swatchName}
                currency={currency}
                savedIds={savedIds}
                recentlyViewedIds={recentlyViewedIds}
                onToggleSave={toggleSaveProduct}
                onAddToCart={handleAddToCart}
                onSelectProduct={navigateToProduct}
                onOpenMaterials={() => setActiveInfoModal('materials')}
              />
            </motion.main>
          )}

          {pageView === 'cart' && (
            <motion.main
              key={`view-cart-${brandTheme}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <CartPage
                brandTheme={brandTheme}
                products={activeProducts}
                items={cartItems}
                orderNote={orderNote}
                onChangeOrderNote={setOrderNote}
                currency={currency}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onQuickAddCompanion={handleQuickAddCompanion}
                onProceedToCheckout={() => {
                  setPageView('checkout');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onNavigateCollection={navigateToCollection}
              />
            </motion.main>
          )}
        </AnimatePresence>

        {isVance && pageView === 'cart' && (
          <VanceFooter
            lang={vanceLang}
            onSelectCategory={navigateToCollection}
            onOpenModal={(m) => setActiveInfoModal(m)}
          />
        )}

        {!isVance && (
          <Footer
            brandTheme={brandTheme}
            onNavigateCollection={navigateToCollection}
            onNavigateHomeSection={navigateToHomeSection}
            onOpenModal={(m) => setActiveInfoModal(m)}
          />
        )}

        <CartDrawer
          brandTheme={brandTheme}
          products={activeProducts}
          open={cartOpen}
          items={cartItems}
          currency={currency}
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onQuickAddCompanion={handleQuickAddCompanion}
          onViewCartPage={() => {
            setPageView('cart');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onProceedToCheckout={() => {
            setCartOpen(false);
            setPageView('checkout');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateCollection={navigateToCollection}
        />

        <SavedDrawer
          brandTheme={brandTheme}
          open={savedOpen}
          savedProducts={savedProducts}
          currency={currency}
          onClose={() => setSavedOpen(false)}
          onRemoveSaved={toggleSaveProduct}
          onOpenProduct={(p) => navigateToProduct(p, p.swatches[0].name)}
          onAddToCart={(p) =>
            handleAddToCart(p, p.swatches[0].name, p.variants[0], 1)
          }
        />

        {isVance ? (
          <>
            <VanceMegaMenuDrawer
              open={vanceMenuOpen}
              lang={vanceLang}
              onClose={() => setVanceMenuOpen(false)}
              onNavigateCollection={navigateToCollection}
              onOpenAppointment={() => setActiveInfoModal('trade')}
            />
            <VanceSearchDrawer
              open={searchOpen}
              lang={vanceLang}
              products={VANCE_PRODUCTS}
              recentlyViewedIds={recentlyViewedIds}
              currency={currency}
              onClose={() => setSearchOpen(false)}
              onSelectProduct={(p) => navigateToProduct(p, p.swatches[0].name)}
              onNavigateCollection={navigateToCollection}
            />
          </>
        ) : (
          <SearchModal
            brandTheme={brandTheme}
            open={searchOpen}
            products={activeProducts}
            currency={currency}
            onClose={() => setSearchOpen(false)}
            onSelectProduct={(p) => navigateToProduct(p, p.swatches[0].name)}
            onNavigateCollection={navigateToCollection}
          />
        )}

        <InfoModals
          brandTheme={brandTheme}
          activeModal={activeInfoModal}
          orders={completedOrders}
          onClose={() => setActiveInfoModal(null)}
        />

        <MobileBottomNav
          brandTheme={brandTheme}
          activeView={pageView}
          searchOpen={searchOpen}
          savedOpen={savedOpen}
          cartOpen={cartOpen}
          cartCount={totalCartCount}
          savedCount={savedIds.length}
          currency={currency}
          onChangeCurrency={setCurrency}
          onNavigateHome={navigateToHome}
          onNavigateCollection={navigateToCollection}
          onNavigateAbout={() =>
            isVance ? setActiveInfoModal('materials') : navigateToHomeSection('our-story')
          }
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSaved={() => setSavedOpen(true)}
          onOpenCart={() => setCartOpen(true)}
          onOpenModal={(m) => setActiveInfoModal(m)}
        />

        <DesignSwitcher activeBrand={brandTheme} onSelectBrand={handleSwitchBrand} />
      </div>
    </MotionConfig>
  );
}

export default App;

