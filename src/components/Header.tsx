import { ShoppingBag, X } from 'lucide-react';
import { CategoryFilter } from '../types/store';
import { BotanicalMark } from './BotanicalMark';

interface HeaderProps {
  cartCount: number;
  showPromo: boolean;
  activeView: 'home' | 'collection' | 'discover';
  activeCategory: CategoryFilter;
  onDismissPromo: () => void;
  onOpenBag: () => void;
  onOpenSection: (category: CategoryFilter) => void;
  onOpenElephantWorld: () => void;
  onSelectView: (view: 'home' | 'collection' | 'discover') => void;
}

export function Header({
  cartCount,
  showPromo,
  activeView,
  activeCategory,
  onDismissPromo,
  onOpenBag,
  onOpenSection,
  onOpenElephantWorld,
  onSelectView,
}: HeaderProps) {
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onSelectView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinkClass = (isActive: boolean) =>
    `shrink-0 whitespace-nowrap border-b py-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102017] ${
      isActive
        ? 'border-[#141414] text-[#141414]'
        : 'border-transparent text-[#141414]/75 hover:border-[#141414]/60 hover:text-[#141414]'
    }`;

  return (
    <div className="sticky top-0 z-40 w-full">
      {showPromo && (
        <div className="flex h-8 items-center justify-between bg-[#102017] px-3 text-[11px] tracking-[0.06em] text-white/95 sm:px-10">
          <span className="hidden w-28 text-[10px] tracking-[0.14em] text-white/65 uppercase lg:inline-block">
            Homegrown Couture
          </span>
          <p className="truncate text-center">
            Use Code{' '}
            <button
              type="button"
              onClick={() => onOpenSection('launch-harvest')}
              className="underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              Harvest20
            </button>{' '}
            for 20% Off Launch Harvest
          </p>
          <div className="flex w-auto shrink-0 items-center justify-end gap-3 lg:w-28">
            <button
              type="button"
              onClick={onDismissPromo}
              aria-label="Dismiss announcement"
              className="flex h-6 w-6 items-center justify-center text-white/65 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <header className="border-b border-black/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-10">
          {/* Zone 1: Transparent Budderfly Logo Directly Beside Wide-Tracked Brand Wordmark */}
          <a
            href="#top"
            onClick={handleLogoClick}
            className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-serif text-[14px] font-normal tracking-[0.2em] text-[#141414] uppercase sm:gap-3 sm:text-[20px] sm:tracking-[0.25em]"
          >
            <BotanicalMark className="h-6 w-6 sm:h-7 sm:w-7" />
            <span>BUDDERFLY COLLECTION</span>
          </a>

          {/* Zone 2: Wide-Tracked 5-Item Single-Line Luxury Navigation */}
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
              Launch Harvest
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

          {/* Zone 3: Minimalist Luxury Bag Action */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap border-b border-transparent px-1 py-1.5 text-[11px] font-medium tracking-[0.15em] text-[#141414] uppercase transition-colors duration-200 hover:border-[#141414] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102017]"
            >
              <ShoppingBag className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              <span className="tabular-nums">Bag ({cartCount})</span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
