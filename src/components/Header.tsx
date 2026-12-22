import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { CategoryFilter } from '../types/store';
import { BotanicalMark } from './BotanicalMark';
import { SocialLinks } from './SocialLinks';

export type AppView = 'home' | 'collection' | 'discover' | 'gift-guide' | 'faq';

interface HeaderProps {
  activeView: AppView;
  activeCategory: CategoryFilter;
  onOpenSection: (category: CategoryFilter) => void;
  onOpenElephantWorld: () => void;
  onSelectView: (view: AppView) => void;
}

const NAV_CATEGORIES: { id: CategoryFilter; label: string }[] = [
  { id: 'tees', label: 'Tees' },
  { id: 'hoodies-fleece', label: 'Hoodies & Fleece' },
  { id: 'polo-knitwear', label: 'Polo & Knitwear' },
  { id: 'headwear', label: 'Headwear' },
  { id: 'jackets', label: 'Jackets' },
  { id: 'home', label: 'Home' },
  { id: 'accessories', label: 'Accessories' },
];

export function Header({
  activeView,
  activeCategory,
  onOpenSection,
  onOpenElephantWorld,
  onSelectView,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const prefersReducedMotion = useReducedMotion();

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

  const navLinkClass = (isActive: boolean) =>
    `shrink-0 whitespace-nowrap border-b py-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102017] cursor-pointer ${
      isActive
        ? 'border-[#141414] text-[#141414]'
        : 'border-transparent text-[#141414]/75 hover:border-[#141414]/60 hover:text-[#141414]'
    }`;

  return (
    <div className="sticky top-0 z-40 w-full">
      {showAnnouncement && (
        <div className="relative flex min-h-9 items-center justify-between border-b border-white/10 bg-[#102017] px-3 py-1.5 text-[11px] tracking-[0.06em] text-white sm:px-8">
          <div className="hidden w-36 text-[10px] tracking-[0.14em] text-white/65 uppercase xl:block">
            Homegrown Couture
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto flex min-w-0 flex-1 items-center justify-center px-2 text-center"
          >
            <span className="text-[10px] leading-tight tracking-[0.09em] text-white/95 sm:text-[11px] sm:tracking-[0.11em]">
              {SITE_CONFIG.announcementText}
            </span>
          </motion.div>

          <div className="flex w-auto shrink-0 items-center justify-end xl:w-36">
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement banner"
              className="flex h-7 w-7 items-center justify-center text-white/65 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <header className="border-b border-black/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-3 sm:gap-5 sm:px-8 sm:py-3.5">
          <a
            href="/"
            onClick={handleLogoClick}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-serif text-[13px] font-normal tracking-[0.14em] text-[#141414] uppercase sm:gap-2.5 sm:text-[18px] sm:tracking-[0.2em]"
          >
            <BotanicalMark className="h-5 w-5 sm:h-6 sm:w-6" />
            <span>BUDDERFLY COLLECTION</span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-4 text-[10.5px] font-medium tracking-[0.12em] uppercase xl:flex xl:gap-5"
          >
            {NAV_CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenSection(item.id)}
                className={navLinkClass(activeView === 'collection' && activeCategory === item.id)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onSelectView('gift-guide')}
              className={navLinkClass(activeView === 'gift-guide')}
            >
              Gift Guide
            </button>
            <button
              type="button"
              onClick={() => onSelectView('discover')}
              className={navLinkClass(activeView === 'discover')}
            >
              About
            </button>
          </nav>

          <div className="flex shrink-0 items-center xl:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center text-[#141414] transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102017] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-black/10 bg-white xl:hidden"
            >
              <nav aria-label="Mobile Navigation" className="divide-y divide-black/8 px-4 py-2">
                {NAV_CATEGORIES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleMobileSection(item.id)}
                    className="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-medium tracking-[0.14em] text-[#141414] uppercase"
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectView('gift-guide');
                  }}
                  className="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-semibold tracking-[0.14em] text-[#1b4332] uppercase"
                >
                  <span>Gift Guide</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenElephantWorld();
                  }}
                  className="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-medium tracking-[0.14em] text-[#141414] uppercase"
                >
                  <span>Elephant Chronicles</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectView('discover');
                  }}
                  className="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-medium tracking-[0.14em] text-[#141414] uppercase"
                >
                  <span>About &amp; Journal</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectView('faq');
                  }}
                  className="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-medium tracking-[0.14em] text-[#141414] uppercase"
                >
                  <span>FAQ</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleMobileSection('all')}
                  className="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-semibold tracking-[0.14em] text-[#102017] uppercase"
                >
                  <span>Browse All Pieces</span>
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
