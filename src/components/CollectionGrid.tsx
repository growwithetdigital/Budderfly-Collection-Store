import { ArrowLeft, ExternalLink, Search, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo } from 'react';
import { CATEGORY_DEFINITIONS } from '../data/catalog';
import { getProductEtsyUrl } from '../data/etsyLinks';
import {
  formatProductPrice,
  type CategoryFilter,
  type Product,
  type SortOption,
} from '../types/store';
import { trackEtsyClick } from '../utils/analytics';
import { MotionCard3D } from './MotionCard3D';
import { NewsletterCtaCard } from './NewsletterCtaCard';
import { ResilientImage } from './ResilientImage';

interface CollectionGridProps {
  products: Product[];
  activeCategory: CategoryFilter;
  searchQuery: string;
  sortBy: SortOption;
  onCategoryChange: (cat: CategoryFilter) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortOption) => void;
  onSelectProduct: (product: Product) => void;
  onOpenQuiz: () => void;
  onOpenSizeGuide: () => void;
  onReturnHome: () => void;
}

const ELEPHANT_SHOP_IDS = new Set(['surreal-smoke-hoodie']);
const EMBROIDERED_APPAREL_IDS = new Set([
  'embroidered-leaf-tee',
  'heavyweight-jogger-pants',
  'organic-zip-hoodie',
  'embroidered-leaf-polo',
  'embroidered-leaf-button-down-shirt',
  'embroidered-leaf-duck-cloth-work-jacket',
  'embroidered-leaf-quarter-zip-pullover',
  'embroidered-leaf-quilted-jacket',
]);

export function CollectionGrid({
  products,
  activeCategory,
  searchQuery,
  sortBy,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onSelectProduct,
  onOpenQuiz,
  onOpenSizeGuide,
  onReturnHome,
}: CollectionGridProps) {
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCat =
        activeCategory === 'all'
          ? !item.comingSoon
          : activeCategory === 'sanctuary'
            ? item.category === 'sanctuary' && !item.comingSoon
            : activeCategory === 'elephant-shop'
              ? ELEPHANT_SHOP_IDS.has(item.id) || Boolean(item.isElephantShop)
              : activeCategory === 'polo-staples'
                ? !item.comingSoon &&
                  (item.category === 'polo-staples' || EMBROIDERED_APPAREL_IDS.has(item.id))
                : item.category === activeCategory && !item.comingSoon;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    // Featured order: inaugural core first, then catalog order
    return [...list].sort((a, b) => Number(Boolean(b.isInauguralCore)) - Number(Boolean(a.isInauguralCore)));
  }, [products, activeCategory, searchQuery, sortBy]);

  const headingMeta =
    CATEGORY_DEFINITIONS.find((cat) => cat.id === activeCategory) || CATEGORY_DEFINITIONS[0];

  return (
    <section id="collection" className="bg-white pb-16 sm:pb-24">
      <div className="border-b border-black/10 bg-[#F7F6F2]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-10">
          <button
            type="button"
            onClick={onReturnHome}
            className="inline-flex min-h-[44px] items-center gap-2 text-[11px] font-medium tracking-[0.15em] text-[#141414] uppercase transition-colors hover:text-[#9A7B3E] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-b border-[#141414]/35 pb-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#141414]/80 uppercase transition-colors hover:border-[#9A7B3E] hover:text-[#9A7B3E]"
            >
              <span>Size Guide</span>
            </button>
            <button
              type="button"
              onClick={onOpenQuiz}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-b border-[#102017]/50 pb-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#102017] uppercase transition-colors hover:border-[#9A7B3E] hover:text-[#9A7B3E]"
            >
              <span>Take the Gift Quiz</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 pt-10 sm:px-10 sm:pt-14">
        <div className="border-b border-black/10 pb-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.22em] text-[#9A7B3E] uppercase">
                Budderfly Collection · {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
              </p>
              <h1
                className="mt-2 font-serif text-3xl font-light tracking-[-0.01em] text-[#141414] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {headingMeta.headline}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-[#4a4a4a]">{headingMeta.description}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <label className="relative flex-1 sm:w-52">
                <span className="sr-only">Search pieces</span>
                <Search
                  className="pointer-events-none absolute top-1/2 left-0 h-3.5 w-3.5 -translate-y-1/2 text-[#141414]/45"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search pieces..."
                  className="min-h-[44px] w-full border-b border-black/20 bg-transparent pr-2 pl-6 text-xs text-[#141414] placeholder:text-[#141414]/45 focus:border-[#141414] focus:outline-none"
                />
              </label>

              <label className="relative flex items-center">
                <span className="sr-only">Sort pieces</span>
                <SlidersHorizontal
                  className="pointer-events-none absolute left-0 h-3.5 w-3.5 text-[#141414]/55"
                  aria-hidden="true"
                />
                <select
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as SortOption)}
                  className="min-h-[44px] w-full appearance-none border-b border-black/20 bg-transparent pr-4 pl-6 text-xs font-medium text-[#141414] focus:border-[#141414] focus:outline-none sm:w-auto"
                >
                  <option value="featured">Featured Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-black/8 pt-4">
            <div
              role="tablist"
              aria-label="Filter collection by category"
              className="no-scrollbar flex w-full flex-nowrap items-center gap-x-5 gap-y-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            >
              {CATEGORY_DEFINITIONS.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(cat.id)}
                    className={`min-h-[44px] shrink-0 whitespace-nowrap border-b pb-1 text-[11px] font-medium tracking-[0.13em] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102017] cursor-pointer ${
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
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="my-16 border border-black/10 bg-[#F8F7F4] px-6 py-16 text-center">
            <p className="font-serif text-2xl font-light text-[#141414]">
              No pieces match that search yet.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('all');
                  onSearchChange('');
                }}
                className="inline-flex min-h-[44px] items-center bg-[#102017] px-6 py-2.5 text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#1A3325] cursor-pointer"
              >
                View All Pieces
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => {
              const primaryImage = product.images[0];
              const etsyUrl = getProductEtsyUrl(product);
              const priceLabel = product.comingSoon ? 'Coming Soon' : formatProductPrice(product);

              return (
                <motion.article
                  key={product.id}
                  initial={index < 3 ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min((index % 3) * 0.05, 0.14),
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
                          className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102017] cursor-pointer"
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


                        {product.comingSoon && (
                          <div className="pointer-events-none absolute top-3 left-3 border border-[#C5A567]/60 bg-[#102017]/92 px-3 py-1 text-[9px] font-semibold tracking-[0.2em] text-[#E9D19C] uppercase backdrop-blur-xs">
                            Coming Soon
                          </div>
                        )}

                        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-2 grid-cols-2 divide-x divide-black/10 border-t border-black/10 bg-white/95 opacity-0 backdrop-blur-md transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100 lg:grid">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="min-h-[44px] px-3 py-2 text-[10px] font-medium tracking-[0.14em] text-[#141414] uppercase transition-colors hover:bg-[#F5F4F0] cursor-pointer"
                          >
                            {product.comingSoon ? 'Preview' : 'Details'}
                          </button>
                          {product.comingSoon ? (
                            <span className="inline-flex min-h-[44px] items-center justify-center bg-[#102017]/90 px-3 py-2 text-[10px] font-semibold tracking-[0.14em] text-[#E9D19C] uppercase">
                              Coming Soon
                            </span>
                          ) : (
                            <a
                              href={etsyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => trackEtsyClick(product.slug, product.price)}
                              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 bg-[#102017] px-3 py-2 text-[10px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#1B3527]"
                            >
                              <span>Buy on Etsy</span>
                              <ExternalLink className="h-3 w-3 text-[#E9D19C]" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </MotionCard3D>

                    <div className="mt-4">
                      <div className="flex items-center gap-2 text-[10px] font-medium tracking-[0.16em] text-[#141414]/55 uppercase">
                        <span>{product.categoryLabel}</span>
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
                          className="text-left font-serif text-[21px] leading-snug font-normal text-[#141414] transition-colors hover:text-[#102017] cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <span className="shrink-0 text-[13px] font-medium text-[#141414] tabular-nums">
                          {priceLabel}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-[#141414]/65">{product.subtitle}</p>
                    </div>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-black/8 pt-3">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {product.colors.length > 0 ? (
                        <>
                          {product.colors.slice(0, 5).map((color) => (
                            <span
                              key={color.name}
                              title={color.name}
                              className="h-3 w-3 shrink-0 border border-black/20"
                              style={{
                                background: color.secondaryHex
                                  ? `linear-gradient(135deg, ${color.hex} 50%, ${color.secondaryHex} 50%)`
                                  : color.hex,
                              }}
                            />
                          ))}
                          <span className="ml-1 truncate text-[11px] text-[#141414]/60">
                            {product.colors.length > 1
                              ? `${product.colors.length} colors`
                              : product.colors[0].name}
                          </span>
                        </>
                      ) : (
                        <span className="truncate text-[11px] text-[#141414]/60">
                          See Etsy for colors
                        </span>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="min-h-[36px] border-b border-[#141414]/35 pb-0.5 text-[10px] font-medium tracking-[0.14em] text-[#141414] uppercase transition-colors hover:border-[#141414] cursor-pointer"
                      >
                        {product.comingSoon ? 'Preview' : 'Details'}
                      </button>
                      {product.comingSoon ? (
                        <span className="inline-flex min-h-[36px] items-center border-b border-[#C5A567]/60 pb-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#9A7B3E] uppercase">
                          Coming Soon
                        </span>
                      ) : (
                        <a
                          href={etsyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackEtsyClick(product.slug, product.price)}
                          className="inline-flex min-h-[36px] items-center gap-1 border-b border-[#C5A567] pb-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#102017] uppercase transition-colors hover:text-[#9A7B3E]"
                        >
                          <span>Buy on Etsy</span>
                          <ExternalLink className="h-2.5 w-2.5 text-[#9A7B3E]" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}

            <NewsletterCtaCard sectionLabel={headingMeta.label} />
          </div>
        )}
      </div>
    </section>
  );
}
