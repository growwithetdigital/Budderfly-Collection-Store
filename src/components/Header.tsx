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
    `shrink-0 whitespace-nowrap border-b py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14281D] ${
      isActive
        ? 'border-[#14281D] text-[#14281D]'
        : 'border-transparent hover:border-[#14281D] hover:text-[#14281D]'
    }`;

  return (
    <div className="sticky top-0 z-40 w-full">
      {showPromo && (
        <div className="flex h-8 items-center justify-between bg-[#14281D] px-3 text-[11px] tracking-[0.05em] text-[#FAF8F4]/95 sm:px-8">
          <span className="hidden w-6 sm:inline-block" aria-hidden="true" />
          <p className="truncate text-center">
            Free Shipping Over $200 · Use Code Harvest20 for 20% Off Launch Harvest
          </p>
          <button
            type="button"
            onClick={onDismissPromo}
            aria-label="Dismiss announcement"
            className="flex h-6 w-6 shrink-0 items-center justify-center text-[#FAF8F4]/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <header className="border-b border-[#14281D]/12 bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-10">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={handleLogoClick}
            className="shrink-0 whitespace-nowrap font-serif text-sm font-semibold tracking-[0.13em] text-[#14281D] uppercase sm:text-xl sm:tracking-[0.18em]"
          >
            BUDDERFLY COLLECTION
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 text-xs font-medium tracking-[0.11em] text-[#141414]/80 uppercase lg:flex"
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
              onClick={() => handleCategoryClick('tees')}
              className={navLinkClass(activeView === 'shop' && activeCategory === 'tees')}
            >
              Signature Tees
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
              onClick={() => handleCategoryClick('sets')}
              className={navLinkClass(activeView === 'shop' && activeCategory === 'sets')}
            >
              Atelier Sets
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

          {/* Zone 3: Single Primary Action */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap border border-[#14281D] bg-[#14281D] px-3.5 py-2 text-xs font-medium tracking-[0.11em] text-[#FAF8F4] uppercase transition-colors duration-200 hover:bg-[#1E3B2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14281D] sm:px-4"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">Bag ({cartCount})</span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
