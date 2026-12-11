import { ArrowLeft, Heart, Search, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo } from 'react';
import { CategoryFilter, Product, SeasonFilter, SortOption } from '../types/store';
import { BotanicalMark } from './BotanicalMark';
import { MotionCard3D } from './MotionCard3D';
import { ResilientImage } from './ResilientImage';

interface CollectionGridProps {
  products: Product[];
  activeCategory: CategoryFilter;
  activeSeason: SeasonFilter;
  searchQuery: string;
  sortBy: SortOption;
  wishlist: string[];
  onCategoryChange: (cat: CategoryFilter) => void;
  onSeasonChange: (season: SeasonFilter) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortOption) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onOpenQuiz: () => void;
  onReturnHome: () => void;
}

const CATEGORIES: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'All Pieces' },
  { id: 'tees', label: 'Tees ($30)' },
  { id: 'polos-hats', label: 'Polos & Hats ($35–$65)' },
  { id: 'elephant-shop', label: 'The Elephant Shop' },
  { id: 'wildlife', label: 'Wildlife Preservation' },
  { id: 'fleece', label: 'Hoodies ($75)' },
  { id: 'sets', label: 'Atelier Sets ($85)' },
];

const SEASONS: Array<{ id: SeasonFilter; label: string }> = [
  { id: 'all', label: 'All Seasons' },
  { id: 'spring-summer', label: 'Spring / Summer' },
  { id: 'fall-winter', label: 'Fall / Winter' },
];

const SECTION_HEADLINES: Record<CategoryFilter, { eyebrow: string; title: string }> = {
  all: {
    eyebrow: 'Budderfly Collection · Launch Harvest',
    title: 'All Made-to-Order Silhouettes',
  },
  tees: {
    eyebrow: 'Budderfly Collection · Signature Jersey',
    title: 'Tailored Organic Cotton Tees',
  },
  'polos-hats': {
    eyebrow: 'Budderfly Collection · Veranda & Club',
    title: 'Embroidered Polos & Botanical Headwear',
  },
  'elephant-shop': {
    eyebrow: 'Budderfly Collection · Mascot Capsule',
    title: 'The Elephant Shop',
  },
  wildlife: {
    eyebrow: '100% Organic Cotton · Habitat Stewardship',
    title: 'Wildlife Preservation Series',
  },
  fleece: {
    eyebrow: 'Budderfly Collection · Heavyweight Fleece',
    title: 'Brushed Organic Hoodies',
  },
  sets: {
    eyebrow: 'Budderfly Collection · Studio Editions',
    title: 'Atelier Matched Lounge Sets',
  },
};

export function CollectionGrid({
  products,
  activeCategory,
  activeSeason,
  searchQuery,
  sortBy,
  wishlist,
  onCategoryChange,
  onSeasonChange,
  onSearchChange,
  onSortChange,
  onSelectProduct,
  onQuickAdd,
  onToggleWishlist,
  onOpenQuiz,
  onReturnHome,
}: CollectionGridProps) {
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCat =
        activeCategory === 'all' ||
        p.category === activeCategory ||
        (activeCategory === 'elephant-shop' &&
          (p.category === 'elephant-shop' || p.id === 'plant-manager-tee' || p.id === 'budderfly-crest-polo'));
      const matchesSeason =
        activeSeason === 'all' || p.season === activeSeason || p.season === 'year-round';
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.subtitle.toLowerCase().includes(query) ||
        p.categoryLabel.toLowerCase().includes(query) ||
        p.seasonLabel.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query);
      return matchesCat && matchesSeason && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, activeCategory, activeSeason, searchQuery, sortBy]);

  const headingMeta = SECTION_HEADLINES[activeCategory] || SECTION_HEADLINES.all;

  return (
    <section
      id="collection"
      className="bg-white pb-16 sm:pb-24"
    >
      {/* Top Breadcrumb Return Bar */}
      <div className="border-b border-black/10 bg-[#F7F6F2]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-10">
          <button
            type="button"
            onClick={onReturnHome}
            className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.15em] text-[#141414] uppercase transition-colors hover:text-[#9A7B3E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return to Campaign Home</span>
          </button>

          <button
            type="button"
            onClick={onOpenQuiz}
            className="inline-flex items-center gap-1.5 border-b border-[#102017]/50 pb-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#102017] uppercase transition-colors hover:border-[#9A7B3E] hover:text-[#9A7B3E]"
          >
            <BotanicalMark className="h-3.5 w-3.5 text-[#1B4332]" />
            <span>Need Help Choosing? Take Gift Quiz</span>
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 pt-10 sm:px-10 sm:pt-14">
        {/* Editorial Heading & Minimalist Filter Bar */}
        <div className="border-b border-black/10 pb-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.22em] text-[#9A7B3E] uppercase">
                {headingMeta.eyebrow} · {filteredProducts.length} Pieces
              </p>
              <h1
                className="mt-2 font-serif text-3xl font-light tracking-[-0.01em] text-[#141414] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {headingMeta.title}
              </h1>
              {activeCategory === 'wildlife' && (
                <p className="mt-2 max-w-2xl text-sm text-[#1B4332]">
                  Every Wildlife Preservation garment is sewn from 100% organic cotton, with
                  proceeds supporting wildlife conservation.
                </p>
              )}
            </div>

            {/* Minimalist Search & Sort */}
            <div className="flex items-center gap-5">
              <label className="relative flex-1 sm:w-52">
                <span className="sr-only">Search garments</span>
                <Search
                  className="pointer-events-none absolute top-1/2 left-0 h-3.5 w-3.5 -translate-y-1/2 text-[#141414]/45"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search section..."
                  className="min-h-[40px] w-full border-b border-black/20 bg-transparent pr-2 pl-6 text-xs text-[#141414] placeholder:text-[#141414]/45 focus:border-[#141414] focus:outline-none"
                />
              </label>

              <label className="relative flex items-center">
                <span className="sr-only">Sort garments</span>
                <SlidersHorizontal
                  className="pointer-events-none absolute left-0 h-3.5 w-3.5 text-[#141414]/55"
                  aria-hidden="true"
                />
                <select
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as SortOption)}
                  className="min-h-[40px] appearance-none border-b border-black/20 bg-transparent pr-4 pl-6 text-xs font-medium text-[#141414] focus:border-[#141414] focus:outline-none"
                >
                  <option value="curated">Recommended Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>

          {/* Category Tabs + Season Selector */}
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-black/8 pt-4 lg:flex-row lg:items-center">
            <div
              role="tablist"
              aria-label="Filter collection by category"
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(cat.id)}
                    className={`min-h-[36px] shrink-0 whitespace-nowrap border-b pb-1 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102017] ${
                      isActive
                        ? 'border-[#141414] text-[#141414]'
                        : 'border-transparent text-[#141414]/55 hover:border-[#141414]/40 hover:text-[#141414]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tablist"
              aria-label="Filter collection by season"
              className="flex items-center gap-4 border-l border-black/10 pl-0 lg:pl-5"
            >
              {SEASONS.map((season) => {
                const active = activeSeason === season.id;
                return (
                  <button
                    key={season.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSeasonChange(season.id)}
                    className={`min-h-[34px] shrink-0 whitespace-nowrap border-b pb-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                      active
                        ? 'border-[#9A7B3E] text-[#9A7B3E]'
                        : 'border-transparent text-[#141414]/50 hover:text-[#141414]'
                    }`}
                  >
                    {season.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="my-16 border border-black/10 bg-[#F8F7F4] px-6 py-16 text-center">
            <p className="font-serif text-2xl font-light text-[#141414]">
              No garments match your current filter.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('all');
                  onSeasonChange('all');
                  onSearchChange('');
                }}
                className="inline-flex min-h-[42px] items-center bg-[#102017] px-6 py-2.5 text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#1A3325]"
              >
                View All Pieces
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => {
              const primaryImage = product.images[0];
              const isWishlisted = wishlist.includes(product.id);

              return (
                <motion.article
                  key={product.id}
                  initial={index < 3 ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min((index % 3) * 0.06, 0.16),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col justify-between"
                >
                  <div>
                    <MotionCard3D intensity={3}>
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5F4F0] shadow-[0_12px_30px_-18px_rgba(0,0,0,0.22)]">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102017]"
                          aria-label={`View details for ${product.name}`}
                        >
                          <ResilientImage
                            src={primaryImage.src}
                            srcSm={primaryImage.srcSm}
                            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                            alt={primaryImage.alt}
                            focalPosition={primaryImage.focalPosition}
                            hoverZoom
                            priority={index < 3}
                            title={product.name}
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleWishlist(product.id)}
                          aria-label={
                            isWishlisted
                              ? `Remove ${product.name} from saved pieces`
                              : `Save ${product.name} to wishlist`
                          }
                          className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center bg-white/85 text-[#141414] backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102017]"
                        >
                          <Heart
                            className={`h-4 w-4 stroke-[1.5] ${
                              isWishlisted ? 'fill-[#102017] text-[#102017]' : ''
                            }`}
                          />
                        </button>

                        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-2 grid-cols-2 divide-x divide-black/10 border-t border-black/10 bg-white/92 opacity-0 backdrop-blur-md transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 lg:grid">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="min-h-[42px] px-3 py-2 text-[10px] font-medium tracking-[0.16em] text-[#141414] uppercase transition-colors hover:bg-[#F5F4F0]"
                          >
                            Quick View
                          </button>
                          <button
                            type="button"
                            onClick={() => onQuickAdd(product)}
                            className="min-h-[42px] bg-[#102017] px-3 py-2 text-[10px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#1B3527]"
                          >
                            Add to Bag
                          </button>
                        </div>
                      </div>
                    </MotionCard3D>

                    <div className="mt-4">
                      <div className="flex items-center gap-2 text-[10px] font-medium tracking-[0.16em] text-[#141414]/55 uppercase">
                        <span>{product.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.seasonLabel}</span>
                        {product.tag && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#9A7B3E]">{product.tag}</span>
                          </>
                        )}
                      </div>

                      <div className="mt-1.5 flex items-baseline justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left font-serif text-[21px] leading-snug font-normal text-[#141414] transition-colors hover:text-[#102017]"
                        >
                          {product.name}
                        </button>
                        <span className="shrink-0 text-[14px] font-normal text-[#141414] tabular-nums">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-[#141414]/60">{product.subtitle}</p>
                    </div>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-black/8 pt-3">
                    <div className="flex items-center gap-1.5">
                      {product.colors.map((color) => (
                        <span
                          key={color.name}
                          title={color.name}
                          className="h-3 w-3 border border-black/20"
                          style={{ backgroundColor: color.hex }}
                        />
                      ))}
                      <span className="ml-1 truncate text-[11px] text-[#141414]/55">
                        {product.colors[0].name}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="border-b border-[#141414]/35 pb-0.5 text-[10px] font-medium tracking-[0.15em] text-[#141414] uppercase transition-transform duration-150 hover:translate-x-0.5 hover:border-[#141414]"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className="border-b border-[#102017] pb-0.5 text-[10px] font-semibold tracking-[0.15em] text-[#102017] uppercase transition-all duration-150 hover:translate-x-0.5 hover:opacity-75"
                      >
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
