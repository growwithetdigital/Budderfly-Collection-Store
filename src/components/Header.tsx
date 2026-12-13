import { ChevronLeft, ChevronRight, Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { CategoryFilter } from '../types/store';
import { BotanicalMark } from './BotanicalMark';
import { SocialLinks } from './SocialLinks';

interface HeaderProps {
  cartCount: number;
  activeView: 'home' | 'collection' | 'discover';
  activeCategory: CategoryFilter;
  onOpenBag: () => void;
  onOpenSection: (category: CategoryFilter) => void;
  onOpenElephantWorld: () => void;
  onSelectView: (view: 'home' | 'collection' | 'discover') => void;
}

interface AnnouncementSlide {
  id: string;
  text: string;
  ctaLabel: string;
  actionType: 'section' | 'elephant' | 'discover';
  category?: CategoryFilter;
}

const ANNOUNCEMENT_SLIDES: AnnouncementSlide[] = [
  {
    id: 'organic-atelier',
    text: 'Homegrown Couture · Crafted from 100% Combed Organic Cotton',
    ctaLabel: 'Shop All',
    actionType: 'section',
    category: 'all',
  },
  {
    id: 'sanctuary',
    text: 'Wildlife Sanctuary Series · 100% Organic Cotton Protecting Habitats',
    ctaLabel: 'Explore Wildlife',
    actionType: 'section',
    category: 'wildlife',
  },
  {
    id: 'elephant',
    text: 'Now Showing · Budderfly Elephant Chronicles & Mascot Lore',
    ctaLabel: 'Enter World',
    actionType: 'elephant',
  },
  {
    id: 'signature',
    text: 'Signature Polos, Embroidered Botanical Caps & Heavyweight Fleece',
    ctaLabel: 'Explore Archive',
    actionType: 'section',
    category: 'polos-hats',
  },
];

export function Header({
  cartCount,
  activeView,
  activeCategory,
  onOpenBag,
  onOpenSection,
  onOpenElephantWorld,
  onSelectView,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!showAnnouncement || isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % ANNOUNCEMENT_SLIDES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [showAnnouncement, isPaused, prefersReducedMotion]);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onSelectView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMobileSection = (category: CategoryFilter) => {
    setMobileMenuOpen(false);
    onOpenSection(category);
  };

  const handleSlideAction = (slide: AnnouncementSlide) => {
    if (slide.actionType === 'elephant') {
      onOpenElephantWorld();
    } else if (slide.actionType === 'discover') {
      onSelectView('discover');
    } else if (slide.category) {
      onOpenSection(slide.category);
    }
  };

  const currentSlide = ANNOUNCEMENT_SLIDES[slideIndex];

  const navLinkClass = (isActive: boolean) =>
    `shrink-0 whitespace-nowrap border-b py-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102017] ${
      isActive
        ? 'border-[#141414] text-[#141414]'
        : 'border-transparent text-[#141414]/75 hover:border-[#141414]/60 hover:text-[#141414]'
    }`;

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Rotating Luxury Announcement Carousel Bar */}
      {showAnnouncement && (
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative flex h-9 items-center justify-between border-b border-white/10 bg-[#102017] px-2 text-[11px] tracking-[0.06em] text-white sm:px-8"
        >
          <div className="hidden w-32 text-[10px] tracking-[0.14em] text-white/65 uppercase lg:block">
            Homegrown Couture
          </div>

          <div className="mx-auto flex max-w-2xl flex-1 items-center justify-center gap-2 overflow-hidden sm:gap-4">
            <button
              type="button"
              onClick={() =>
                setSlideIndex(
                  (prev) => (prev - 1 + ANNOUNCEMENT_SLIDES.length) % ANNOUNCEMENT_SLIDES.length
                )
              }
              aria-label="Previous announcement"
              className="flex h-6 w-6 shrink-0 items-center justify-center text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div className="min-w-0 flex-1 text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-center gap-2 truncate"
                >
                  <span className="truncate text-[10px] tracking-[0.08em] text-white/92 uppercase sm:text-[11px]">
                    {currentSlide.text}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSlideAction(currentSlide)}
                    className="shrink-0 border-b border-[#C5A567] text-[10px] font-medium tracking-[0.1em] text-[#E9D19C] uppercase transition-colors hover:border-white hover:text-white sm:text-[11px]"
                  >
                    {currentSlide.ctaLabel}
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setSlideIndex((prev) => (prev + 1) % ANNOUNCEMENT_SLIDES.length)}
              aria-label="Next announcement"
              className="flex h-6 w-6 shrink-0 items-center justify-center text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex w-auto shrink-0 items-center justify-end lg:w-32">
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement bar"
              className="flex h-6 w-6 items-center justify-center text-white/65 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <header className="border-b border-black/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-3 sm:gap-8 sm:px-10 sm:py-3.5">
          {/* Zone 1: Transparent Budderfly Logo Directly Beside Wide-Tracked Brand Wordmark */}
          <a
            href="#top"
            onClick={handleLogoClick}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-serif text-[13px] font-normal tracking-[0.15em] text-[#141414] uppercase sm:gap-3 sm:text-[20px] sm:tracking-[0.25em]"
          >
            <BotanicalMark className="h-5 w-5 sm:h-7 sm:w-7" />
            <span>BUDDERFLY COLLECTION</span>
          </a>

          {/* Zone 2: Wide-Tracked 5-Item Single-Line Luxury Navigation (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 text-[11px] font-medium tracking-[0.16em] uppercase lg:flex"
          >
            <button
              type="button"
              onClick={() => onOpenSection('launch-harvest')}
              className={navLinkClass(
                activeView === 'collection' && activeCategory === 'launch-harvest'
              )}
            >
              Signature Collection
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('polos-hats')}
              className={navLinkClass(activeView === 'collection' && activeCategory === 'polos-hats')}
            >
              Polos &amp; Hats
            </button>
            <button
              type="button"
              onClick={onOpenElephantWorld}
              className={navLinkClass(false)}
            >
              Elephant World
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('wildlife')}
              className={navLinkClass(activeView === 'collection' && activeCategory === 'wildlife')}
            >
              Wildlife
            </button>
            <button
              type="button"
              onClick={() => onSelectView('discover')}
              aria-current={activeView === 'discover' ? 'page' : undefined}
              className={navLinkClass(activeView === 'discover')}
            >
              Discover
            </button>
          </nav>

          {/* Zone 3: Minimalist Luxury Bag & Mobile Menu Drawer Toggle */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap border-b border-transparent px-1 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#141414] uppercase transition-colors duration-200 hover:border-[#141414] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102017] sm:gap-2 sm:tracking-[0.15em]"
            >
              <ShoppingBag className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              <span className="tabular-nums">Bag ({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center text-[#141414] transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102017] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Clean Responsive Mobile Menu Sheet */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-black/10 bg-white lg:hidden"
            >
              <nav aria-label="Mobile Navigation" className="divide-y divide-black/8 px-4 py-2">
                <button
                  type="button"
                  onClick={() => handleMobileSection('launch-harvest')}
                  className="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-medium tracking-[0.16em] text-[#141414] uppercase"
                >
                  <span>Signature Collection</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleMobileSection('polos-hats')}
                  className="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-medium tracking-[0.16em] text-[#141414] uppercase"
                >
                  <span>Polos &amp; Hats</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenElephantWorld();
                  }}
                  className="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-medium tracking-[0.16em] text-[#141414] uppercase"
                >
                  <span>Elephant World</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleMobileSection('wildlife')}
                  className="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-medium tracking-[0.16em] text-[#141414] uppercase"
                >
                  <span>Wildlife</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectView('discover');
                  }}
                  className="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-medium tracking-[0.16em] text-[#141414] uppercase"
                >
                  <span>Discover</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleMobileSection('all')}
                  className="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-semibold tracking-[0.16em] text-[#102017] uppercase"
                >
                  <span>Shop All Pieces</span>
                </button>
              </nav>

              <div className="border-t border-black/10 bg-[#F7F6F2] px-4 py-4">
                <SocialLinks variant="light" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
