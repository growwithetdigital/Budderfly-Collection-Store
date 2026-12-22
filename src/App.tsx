/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { CollectionGrid } from './components/CollectionGrid';
import { DispatchPopup } from './components/DispatchPopup';
import { Footer } from './components/Footer';
import { Header, type AppView } from './components/Header';
import { HeroCampaign } from './components/HeroCampaign';
import { InauguralCoreSection } from './components/InauguralCoreSection';
import { MascotElephantSection } from './components/MascotElephantSection';
import { SeasonalAndGiftGuideSection } from './components/SeasonalAndGiftGuideSection';
import { SeasonalCarouselSection } from './components/SeasonalCarouselSection';
import { WildlifePreservationSection } from './components/WildlifePreservationSection';
import type { SizeGuideTab } from './components/SizeGuideModal';
import {
  CATEGORY_DEFINITIONS,
  FAQ_ITEMS,
  PRODUCTS,
  getProductById,
  getProductBySlug,
} from './data/catalog';
import type { CategoryFilter, Product, SortOption } from './types/store';
import { initAnalytics } from './utils/analytics';
import {
  applySeoMeta,
  buildCategoryJsonLd,
  buildFaqJsonLd,
  buildHomeJsonLd,
  buildProductJsonLd,
} from './utils/seo';

const ProductDetailModal = lazy(() =>
  import('./components/ProductDetailModal').then((m) => ({ default: m.ProductDetailModal }))
);
const DiscoverView = lazy(() =>
  import('./components/DiscoverView').then((m) => ({ default: m.DiscoverView }))
);
const GiftGuideView = lazy(() =>
  import('./components/GiftGuideView').then((m) => ({ default: m.GiftGuideView }))
);
const FaqView = lazy(() =>
  import('./components/FaqView').then((m) => ({ default: m.FaqView }))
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

const CATEGORY_SLUGS = new Set<CategoryFilter>([
  'tees',
  'hoodies-fleece',
  'polo-knitwear',
  'headwear',
  'jackets',
  'home',
  'accessories',
]);

interface ParsedRoute {
  view: AppView;
  category: CategoryFilter;
  product: Product | null;
}

function parsePathname(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') {
    return { view: 'home', category: 'all', product: null };
  }
  if (clean === '/gift-guide') {
    return { view: 'gift-guide', category: 'all', product: null };
  }
  if (clean === '/faq') {
    return { view: 'faq', category: 'all', product: null };
  }
  if (clean === '/about' || clean === '/discover') {
    return { view: 'discover', category: 'all', product: null };
  }
  if (clean === '/collection' || clean === '/shop') {
    return { view: 'collection', category: 'all', product: null };
  }

  const segments = clean.split('/').filter(Boolean);
  if (segments.length === 1 && CATEGORY_SLUGS.has(segments[0] as CategoryFilter)) {
    return { view: 'collection', category: segments[0] as CategoryFilter, product: null };
  }
  if (segments.length >= 2) {
    const cat = segments[0] as CategoryFilter;
    const slug = segments[1];
    const matched = getProductBySlug(slug);
    if (matched) {
      return {
        view: 'collection',
        category: CATEGORY_SLUGS.has(cat) ? cat : matched.category,
        product: matched,
      };
    }
    if (CATEGORY_SLUGS.has(cat)) {
      return { view: 'collection', category: cat, product: null };
    }
  }

  return { view: 'home', category: 'all', product: null };
}

function buildRoutePath(view: AppView, category: CategoryFilter, product: Product | null): string {
  if (product) return `/${product.category}/${product.slug}`;
  if (view === 'gift-guide') return '/gift-guide';
  if (view === 'faq') return '/faq';
  if (view === 'discover') return '/about';
  if (view === 'collection') return category === 'all' ? '/collection' : `/${category}`;
  return '/';
}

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
  const initialRouteRef = useRef<ParsedRoute | null>(null);
  if (initialRouteRef.current === null && typeof window !== 'undefined') {
    initialRouteRef.current = parsePathname(window.location.pathname);
  }
  const initial = initialRouteRef.current ?? { view: 'home' as AppView, category: 'all' as CategoryFilter, product: null };

  const [wishlist, setWishlist] = useState<string[]>(() => readWishlist());
  const [activeView, setActiveView] = useState<AppView>(initial.view);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(initial.category);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(initial.product);
  const [isPartnershipOpen, setIsPartnershipOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isElephantWorldOpen, setIsElephantWorldOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [sizeGuideTab, setSizeGuideTab] = useState<SizeGuideTab>('tops');

  const pushUrl = useCallback((path: string) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
  }, []);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const next = parsePathname(window.location.pathname);
      setActiveView(next.view);
      setActiveCategory(next.category);
      setSelectedProduct(next.product);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    if (selectedProduct) {
      applySeoMeta({
        title: `${selectedProduct.name} | Budderfly Collection`,
        description: selectedProduct.seoDescription || selectedProduct.description,
        path: `/${selectedProduct.category}/${selectedProduct.slug}`,
        image: selectedProduct.images[0]?.src,
        ogType: 'product',
        jsonLd: buildProductJsonLd(selectedProduct),
      });
      return;
    }

    if (activeView === 'gift-guide') {
      applySeoMeta({
        title: 'Gift Guide | Budderfly Collection',
        description:
          'Simple gift ideas from Budderfly Collection — under $50, under $100, and over $100, plus ready-made sets. Orders $200+ ship free in the U.S. Take a look.',
        path: '/gift-guide',
        jsonLd: buildCategoryJsonLd('Gift Guide', '/gift-guide'),
      });
      return;
    }

    if (activeView === 'faq') {
      applySeoMeta({
        title: 'FAQ | Budderfly Collection',
        description:
          'Plain answers on U.S. shipping, Etsy checkout, made-to-order timing, sizing, and exact materials at Budderfly Collection. Take a look.',
        path: '/faq',
        jsonLd: buildFaqJsonLd(FAQ_ITEMS),
      });
      return;
    }

    if (activeView === 'discover') {
      applySeoMeta({
        title: 'About & House Journal | Budderfly Collection',
        description:
          'Meet Eric Thomas and read the story behind Budderfly Collection — a Black-owned fashion and home brand based in Playa del Rey, California. Take a look.',
        path: '/about',
        jsonLd: buildCategoryJsonLd('About', '/about'),
      });
      return;
    }

    if (activeView === 'collection') {
      const catMeta = CATEGORY_DEFINITIONS.find((c) => c.id === activeCategory);
      const path = activeCategory === 'all' ? '/collection' : `/${activeCategory}`;
      const label = catMeta?.label ?? 'All Pieces';
      applySeoMeta({
        title: `${label} | Budderfly Collection`,
        description:
          catMeta?.description ??
          'Browse tees, hoodies, polos, knitwear, headwear, jackets, home goods, and accessories from Budderfly Collection. Take a look.',
        path,
        jsonLd: buildCategoryJsonLd(label, path),
      });
      return;
    }

    applySeoMeta({
      title: 'Budderfly Collection — Homegrown Couture',
      description:
        'Black-owned fashion and home brand from Playa del Rey, CA. Everyday clothes, knitwear, jackets, and home goods with one small leaf. Take a look.',
      path: '/',
      jsonLd: buildHomeJsonLd(),
    });
  }, [activeView, activeCategory, selectedProduct]);

  const handleOpenSizeGuide = useCallback((tab: SizeGuideTab = 'tops') => {
    setSizeGuideTab(tab);
    setIsSizeGuideOpen(true);
  }, []);

  const handleToggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const handleSelectView = useCallback(
    (view: AppView) => {
      setSelectedProduct(null);
      setActiveView(view);
      pushUrl(buildRoutePath(view, view === 'collection' ? activeCategory : 'all', null));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeCategory, pushUrl]
  );

  const handleOpenSection = useCallback(
    (category: CategoryFilter) => {
      setSelectedProduct(null);
      setActiveCategory(category);
      setSearchQuery('');
      setActiveView('collection');
      pushUrl(buildRoutePath('collection', category, null));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [pushUrl]
  );

  const handleSelectProduct = useCallback(
    (product: Product) => {
      setSelectedProduct(product);
      pushUrl(buildRoutePath(activeView, activeCategory, product));
    },
    [activeCategory, activeView, pushUrl]
  );

  const handleCloseProduct = useCallback(() => {
    setSelectedProduct(null);
    pushUrl(buildRoutePath(activeView, activeCategory, null));
  }, [activeCategory, activeView, pushUrl]);

  const handleOpenProductById = useCallback(
    (productId: string) => {
      const found = getProductById(productId);
      if (found) {
        handleSelectProduct(found);
      }
    },
    [handleSelectProduct]
  );

  const handleJumpToNewsletter = useCallback(() => {
    const el = document.getElementById('dispatch-signup');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
                      Loading About Budderfly Collection…
                    </div>
                  }
                >
                  <DiscoverView
                    onReturnToShop={() => handleOpenSection('all')}
                    onOpenProductById={handleOpenProductById}
                    onOpenPartnership={() => setIsPartnershipOpen(true)}
                    onOpenSizeGuide={() => handleOpenSizeGuide('tops')}
                    onOpenFaq={() => handleSelectView('faq')}
                  />
                </Suspense>
              </motion.div>
            ) : activeView === 'gift-guide' ? (
              <motion.div
                key="gift-guide-view"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <Suspense
                  fallback={
                    <div className="mx-auto max-w-[1440px] px-4 py-24 text-center font-serif text-xl font-light text-[#141414] sm:px-10">
                      Loading Gift Guide…
                    </div>
                  }
                >
                  <GiftGuideView
                    onBack={() => handleSelectView('home')}
                    onSelectProduct={handleSelectProduct}
                  />
                </Suspense>
              </motion.div>
            ) : activeView === 'faq' ? (
              <motion.div
                key="faq-view"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <Suspense
                  fallback={
                    <div className="mx-auto max-w-[1440px] px-4 py-24 text-center font-serif text-xl font-light text-[#141414] sm:px-10">
                      Loading FAQ…
                    </div>
                  }
                >
                  <FaqView onBack={() => handleSelectView('home')} />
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
                  onCategoryChange={(cat) => {
                    setActiveCategory(cat);
                    pushUrl(buildRoutePath('collection', cat, null));
                  }}
                  onSearchChange={setSearchQuery}
                  onSortChange={setSortBy}
                  onSelectProduct={handleSelectProduct}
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
                  onOpenGiftGuide={() => handleSelectView('gift-guide')}
                  onJumpToNewsletter={handleJumpToNewsletter}
                />

                <InauguralCoreSection
                  onSelectProduct={handleSelectProduct}
                  onOpenSection={handleOpenSection}
                />

                <SeasonalCarouselSection onSelectCollection={handleOpenSection} />

                <MascotElephantSection
                  onOpenSection={handleOpenSection}
                  onOpenElephantWorld={() => setIsElephantWorldOpen(true)}
                />

                <WildlifePreservationSection onOpenSection={handleOpenSection} />

                <SeasonalAndGiftGuideSection
                  onOpenGiftGuide={() => handleSelectView('gift-guide')}
                  onOpenQuiz={() => setIsQuizOpen(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer
          onOpenSection={handleOpenSection}
          onOpenDiscover={() => handleSelectView('discover')}
          onOpenGiftGuide={() => handleSelectView('gift-guide')}
          onOpenFaq={() => handleSelectView('faq')}
          onOpenElephantWorld={() => setIsElephantWorldOpen(true)}
          onOpenPartnership={() => setIsPartnershipOpen(true)}
          onOpenPrivacy={() => setIsPrivacyOpen(true)}
          onOpenQuiz={() => setIsQuizOpen(true)}
          onOpenSizeGuide={() => handleOpenSizeGuide('tops')}
        />

        <DispatchPopup />

        <Suspense fallback={null}>
          {selectedProduct && (
            <ProductDetailModal
              key={selectedProduct.id}
              product={selectedProduct}
              isWishlisted={wishlist.includes(selectedProduct.id)}
              onClose={handleCloseProduct}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={handleSelectProduct}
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
                handleSelectProduct(prod);
              }}
            />
          )}

          {isElephantWorldOpen && (
            <ElephantWorldModal
              isOpen={isElephantWorldOpen}
              onClose={() => setIsElephantWorldOpen(false)}
              onOpenProductById={handleOpenProductById}
              onOpenElephantShop={() => handleOpenSection('tees')}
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
            onSelectProduct={handleSelectProduct}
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
