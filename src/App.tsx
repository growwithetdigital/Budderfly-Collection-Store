/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { CollectionGrid } from './components/CollectionGrid';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroCampaign } from './components/HeroCampaign';
import { MascotElephantSection } from './components/MascotElephantSection';
import { SeasonalAndGiftGuideSection } from './components/SeasonalAndGiftGuideSection';
import { SeasonalCarouselSection } from './components/SeasonalCarouselSection';
import { WildlifePreservationSection } from './components/WildlifePreservationSection';
import type { SizeGuideTab } from './components/SizeGuideModal';
import { PRODUCTS, getProductById } from './data/catalog';
import { CategoryFilter, Product, SortOption } from './types/store';

const ProductDetailModal = lazy(() =>
  import('./components/ProductDetailModal').then((m) => ({ default: m.ProductDetailModal }))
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
const ConciergeWidget = lazy(() =>
  import('./components/ConciergeWidget').then((m) => ({ default: m.ConciergeWidget }))
);
const SizeGuideModal = lazy(() =>
  import('./components/SizeGuideModal').then((m) => ({ default: m.SizeGuideModal }))
);

const WISHLIST_STORAGE_KEY = 'budderfly_wishlist_v1';

function readWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as string[];
  } catch {
    return [];
  }
}

export default function App() {
  const [wishlist, setWishlist] = useState<string[]>(() => readWishlist());

  const [activeView, setActiveView] = useState<'home' | 'collection' | 'discover'>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('curated');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isPartnershipOpen, setIsPartnershipOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isElephantWorldOpen, setIsElephantWorldOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [sizeGuideTab, setSizeGuideTab] = useState<SizeGuideTab>('tops');

  const handleOpenSizeGuide = useCallback((tab: SizeGuideTab = 'tops') => {
    setSizeGuideTab(tab);
    setIsSizeGuideOpen(true);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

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

  const handleOpenSection = useCallback((category: CategoryFilter) => {
    setActiveCategory(category);
    setSearchQuery('');
    setActiveView('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenProductById = useCallback((productId: string) => {
    const found = getProductById(productId);
    if (found) {
      setSelectedProduct(found);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#141414]">
        <Header
          activeView={activeView}
          activeCategory={activeCategory}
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
                    onOpenSizeGuide={() => handleOpenSizeGuide('tops')}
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
                  onToggleWishlist={handleToggleWishlist}
                  onOpenQuiz={() => setIsQuizOpen(true)}
                  onOpenSizeGuide={() => handleOpenSizeGuide('tops')}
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
          onOpenSection={handleOpenSection}
          onOpenDiscover={() => handleSelectView('discover')}
          onOpenElephantWorld={() => setIsElephantWorldOpen(true)}
          onOpenPartnership={() => setIsPartnershipOpen(true)}
          onOpenPrivacy={() => setIsPrivacyOpen(true)}
          onOpenQuiz={() => setIsQuizOpen(true)}
          onOpenSizeGuide={() => handleOpenSizeGuide('tops')}
        />

        <Suspense fallback={null}>
          {selectedProduct && (
            <ProductDetailModal
              key={selectedProduct.id}
              product={selectedProduct}
              isWishlisted={wishlist.includes(selectedProduct.id)}
              onClose={() => setSelectedProduct(null)}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={setSelectedProduct}
              onOpenSizeGuide={handleOpenSizeGuide}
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

          {isSizeGuideOpen && (
            <SizeGuideModal
              isOpen={isSizeGuideOpen}
              initialTab={sizeGuideTab}
              onClose={() => setIsSizeGuideOpen(false)}
            />
          )}

          <ConciergeWidget
            hidden={Boolean(
              selectedProduct ||
                isPartnershipOpen ||
                isQuizOpen ||
                isElephantWorldOpen ||
                isPrivacyOpen ||
                isSizeGuideOpen
            )}
            onSelectProduct={setSelectedProduct}
            onOpenSection={handleOpenSection}
            onOpenDiscover={() => handleSelectView('discover')}
            onOpenElephantWorld={() => setIsElephantWorldOpen(true)}
            onOpenPartnership={() => setIsPartnershipOpen(true)}
            onOpenPrivacy={() => setIsPrivacyOpen(true)}
            onOpenQuiz={() => setIsQuizOpen(true)}
          />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
