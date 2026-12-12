/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { CollectionGrid } from './components/CollectionGrid';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroCampaign } from './components/HeroCampaign';
import { MascotElephantSection } from './components/MascotElephantSection';
import { SeasonalAndGiftGuideSection } from './components/SeasonalAndGiftGuideSection';
import { SeasonalCarouselSection } from './components/SeasonalCarouselSection';
import { WildlifePreservationSection } from './components/WildlifePreservationSection';
import { PRODUCTS, getProductById } from './data/catalog';
import {
  CartItem,
  CategoryFilter,
  OrderRecord,
  Product,
  SortOption,
} from './types/store';

const ProductDetailModal = lazy(() =>
  import('./components/ProductDetailModal').then((m) => ({ default: m.ProductDetailModal }))
);
const BagDrawer = lazy(() =>
  import('./components/BagDrawer').then((m) => ({ default: m.BagDrawer }))
);
const CheckoutModal = lazy(() =>
  import('./components/CheckoutModal').then((m) => ({ default: m.CheckoutModal }))
);
const DiscoverView = lazy(() =>
  import('./components/DiscoverView').then((m) => ({ default: m.DiscoverView }))
);
const PartnershipModal = lazy(() =>
  import('./components/PartnershipModal').then((m) => ({ default: m.PartnershipModal }))
);
const StyleQuizChatbot = lazy(() =>
  import('./components/StyleQuizChatbot').then((m) => ({ default: m.StyleQuizChatbot }))
);
const ElephantWorldModal = lazy(() =>
  import('./components/ElephantWorldModal').then((m) => ({ default: m.ElephantWorldModal }))
);
const PrivacyModal = lazy(() =>
  import('./components/PrivacyModal').then((m) => ({ default: m.PrivacyModal }))
);

const STORAGE_KEYS = {
  CART: 'budderfly_bag_v1',
  WISHLIST: 'budderfly_wishlist_v1',
  ORDERS: 'budderfly_orders_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.WISHLIST, [])
  );
  const [recentOrders, setRecentOrders] = useState<OrderRecord[]>(() =>
    readStorage(STORAGE_KEYS.ORDERS, [])
  );

  const [showPromo, setShowPromo] = useState(true);
  const [activeView, setActiveView] = useState<'home' | 'collection' | 'discover'>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('curated');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isPartnershipOpen, setIsPartnershipOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isElephantWorldOpen, setIsElephantWorldOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(recentOrders));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentOrders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToBag = useCallback(
    (
      product: Product,
      size = product.sizes.includes('M') ? 'M' : product.sizes[0],
      colorName = product.colors[0].name,
      colorHex = product.colors[0].hex
    ) => {
      const key = `${product.id}::${size}::${colorName}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            size,
            colorName,
            colorHex,
            quantity: 1,
          },
        ];
      });
      setToastMessage(`Added ${product.name} (Size ${size}) to Bag`);
    },
    []
  );

  const handleUpdateQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleToggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const handleSelectView = useCallback((view: 'home' | 'collection' | 'discover') => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenSection = useCallback(
    (category: CategoryFilter) => {
      setActiveCategory(category);
      setSearchQuery('');
      setActiveView('collection');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleOpenProductById = useCallback((productId: string) => {
    const found = getProductById(productId);
    if (found) {
      setSelectedProduct(found);
    }
  }, []);

  const handleProceedToCheckout = useCallback(() => {
    setConfirmedOrder(null);
    setIsBagOpen(false);
    setIsCheckoutOpen(true);
  }, []);

  const handleCompleteOrder = useCallback((order: OrderRecord) => {
    setConfirmedOrder(order);
    setRecentOrders((prev) => [order, ...prev].slice(0, 8));
    setCart([]);
  }, []);

  const handleViewPastOrder = useCallback((order: OrderRecord) => {
    setConfirmedOrder(order);
    setIsCheckoutOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#141414]">
        <Header
          cartCount={cartCount}
          showPromo={showPromo}
          activeView={activeView}
          activeCategory={activeCategory}
          onDismissPromo={() => setShowPromo(false)}
          onOpenBag={() => setIsBagOpen(true)}
          onOpenSection={handleOpenSection}
          onOpenElephantWorld={() => setIsElephantWorldOpen(true)}
          onSelectView={handleSelectView}
        />

        <main>
          <AnimatePresence mode="wait">
            {activeView === 'discover' ? (
              <motion.div
                key="discover-view"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <Suspense
                  fallback={
                    <div className="mx-auto max-w-[1440px] px-4 py-24 text-center font-serif text-xl font-light text-[#141414] sm:px-10">
                      Loading Budderfly Collection Discover…
                    </div>
                  }
                >
                  <DiscoverView
                    onReturnToShop={() => handleOpenSection('all')}
                    onOpenProductById={handleOpenProductById}
                    onOpenPartnership={() => setIsPartnershipOpen(true)}
                  />
                </Suspense>
              </motion.div>
            ) : activeView === 'collection' ? (
              <motion.div
                key="collection-view"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <CollectionGrid
                  products={PRODUCTS}
                  activeCategory={activeCategory}
                  searchQuery={searchQuery}
                  sortBy={sortBy}
                  wishlist={wishlist}
                  onCategoryChange={setActiveCategory}
                  onSearchChange={setSearchQuery}
                  onSortChange={setSortBy}
                  onSelectProduct={setSelectedProduct}
                  onQuickAdd={(product) => handleAddToBag(product)}
                  onToggleWishlist={handleToggleWishlist}
                  onOpenQuiz={() => setIsQuizOpen(true)}
                  onReturnHome={() => handleSelectView('home')}
                />
              </motion.div>
            ) : (
              <motion.div
                key="home-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <HeroCampaign
                  onOpenSection={handleOpenSection}
                  onOpenElephantWorld={() => setIsElephantWorldOpen(true)}
                  onOpenDiscover={() => handleSelectView('discover')}
                />

                <SeasonalCarouselSection onSelectCollection={handleOpenSection} />

                <MascotElephantSection
                  onOpenSection={handleOpenSection}
                  onOpenElephantWorld={() => setIsElephantWorldOpen(true)}
                />

                <WildlifePreservationSection onOpenSection={handleOpenSection} />

                <SeasonalAndGiftGuideSection
                  onSelectCollection={handleOpenSection}
                  onOpenQuiz={() => setIsQuizOpen(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer
          recentOrders={recentOrders}
          onOpenSection={handleOpenSection}
          onViewOrder={handleViewPastOrder}
          onOpenDiscover={() => handleSelectView('discover')}
          onOpenElephantWorld={() => setIsElephantWorldOpen(true)}
          onOpenPartnership={() => setIsPartnershipOpen(true)}
          onOpenPrivacy={() => setIsPrivacyOpen(true)}
          onOpenQuiz={() => setIsQuizOpen(true)}
        />

        <Suspense fallback={null}>
          {selectedProduct && (
            <ProductDetailModal
              product={selectedProduct}
              isWishlisted={wishlist.includes(selectedProduct.id)}
              onClose={() => setSelectedProduct(null)}
              onAddToBag={handleAddToBag}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={setSelectedProduct}
            />
          )}

          {isBagOpen && (
            <BagDrawer
              isOpen={isBagOpen}
              items={cart}
              onClose={() => setIsBagOpen(false)}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onAddComplementary={handleAddToBag}
              onProceedToCheckout={handleProceedToCheckout}
            />
          )}

          {isCheckoutOpen && (
            <CheckoutModal
              isOpen={isCheckoutOpen}
              items={cart}
              confirmedOrder={confirmedOrder}
              onClose={() => {
                setIsCheckoutOpen(false);
                setConfirmedOrder(null);
              }}
              onCompleteOrder={handleCompleteOrder}
            />
          )}

          {isPartnershipOpen && (
            <PartnershipModal
              isOpen={isPartnershipOpen}
              onClose={() => setIsPartnershipOpen(false)}
            />
          )}

          {isQuizOpen && (
            <StyleQuizChatbot
              isOpen={isQuizOpen}
              onClose={() => setIsQuizOpen(false)}
              onAddToBag={handleAddToBag}
              onSelectProduct={(prod) => {
                setIsQuizOpen(false);
                setSelectedProduct(prod);
              }}
            />
          )}

          {isElephantWorldOpen && (
            <ElephantWorldModal
              isOpen={isElephantWorldOpen}
              onClose={() => setIsElephantWorldOpen(false)}
              onOpenProductById={handleOpenProductById}
              onOpenElephantShop={() => handleOpenSection('elephant-shop')}
              onOpenPartnership={() => setIsPartnershipOpen(true)}
            />
          )}

          {isPrivacyOpen && (
            <PrivacyModal
              isOpen={isPrivacyOpen}
              onClose={() => setIsPrivacyOpen(false)}
            />
          )}
        </Suspense>

        {/* Non-blocking Add-to-Bag Feedback Toast */}
        {toastMessage && !isBagOpen && !isCheckoutOpen && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed right-4 bottom-4 z-40 flex items-center gap-3 border border-white/15 bg-[#102017] px-4 py-3 text-xs text-white shadow-lg sm:right-5 sm:bottom-5"
          >
            <Check className="h-4 w-4 shrink-0 text-[#C5A567]" aria-hidden="true" />
            <span className="max-w-[210px] truncate sm:max-w-[260px]">{toastMessage}</span>
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                setIsBagOpen(true);
              }}
              className="shrink-0 border-b border-[#C5A567] pb-0.5 font-semibold tracking-[0.08em] text-[#C5A567] uppercase hover:text-white"
            >
              View Bag
            </button>
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
}
