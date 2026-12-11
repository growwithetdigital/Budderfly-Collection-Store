import { ShoppingBag, X } from 'lucide-react';
import { CategoryFilter } from '../types/store';

interface HeaderProps {
  cartCount: number;
  showPromo: boolean;
  activeView: 'shop' | 'discover';
  activeCategory: CategoryFilter;
  onDismissPromo: () => void;
  onOpenBag: () => void;
  onSelectCategory: (category: CategoryFilter) => void;
  onSelectView: (view: 'shop' | 'discover') => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Header({
  cartCount,
  showPromo,
  activeView,
  activeCategory,
  onDismissPromo,
  onOpenBag,
  onSelectCategory,
  onSelectView,
  onNavigateSection,
}: HeaderProps) {
  const handleCategoryClick = (category: CategoryFilter) => {
    onSelectView('shop');
    onSelectCategory(category);
    window.setTimeout(() => {
      const el = document.getElementById('collection');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onSelectView('shop');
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
          <span className="hidden w-24 text-[10px] tracking-[0.14em] text-white/65 uppercase lg:inline-block">
            Est. 2020
          </span>
          <p className="truncate text-center">
            Free Shipping Over $200 · Use Code{' '}
            <button
              type="button"
              onClick={() => handleCategoryClick('all')}
              className="underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              Harvest20
            </button>{' '}
            for 20% Off Launch Harvest
          </p>
          <div className="flex w-auto shrink-0 items-center justify-end gap-3 lg:w-24">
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
          {/* Zone 1: Wide-Tracked Editorial Brand Wordmark */}
          <a
            href="#top"
            onClick={handleLogoClick}
            className="shrink-0 whitespace-nowrap font-serif text-[15px] font-normal tracking-[0.2em] text-[#141414] uppercase sm:text-[21px] sm:tracking-[0.26em]"
          >
            BUDDERFLY COLLECTION
          </a>

          {/* Zone 2: Wide-Tracked 5-Item Single-Line Luxury Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 text-[11px] font-medium tracking-[0.16em] uppercase lg:flex"
          >
            <button
              type="button"
              onClick={() => handleCategoryClick('all')}
              className={navLinkClass(activeView === 'shop' && activeCategory === 'all')}
            >
              Launch Harvest
            </button>
            <button
              type="button"
              onClick={() => handleCategoryClick('polos-hats')}
              className={navLinkClass(activeView === 'shop' && activeCategory === 'polos-hats')}
            >
              Polos &amp; Hats
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('butterfly-series')}
              className={navLinkClass(false)}
            >
              Butterfly Series
            </button>
            <button
              type="button"
              onClick={() => handleCategoryClick('fleece')}
              className={navLinkClass(activeView === 'shop' && activeCategory === 'fleece')}
            >
              Fleece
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
