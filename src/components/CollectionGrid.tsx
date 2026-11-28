import { Heart, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo } from 'react';
import { CategoryFilter, Product, SortOption } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CollectionGridProps {
  products: Product[];
  activeCategory: CategoryFilter;
  searchQuery: string;
  sortBy: SortOption;
  wishlist: string[];
  onCategoryChange: (cat: CategoryFilter) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortOption) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

const CATEGORIES: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'All Pieces' },
  { id: 'tees', label: 'Signature Tees' },
  { id: 'fleece', label: 'Heavyweight Fleece' },
  { id: 'sets', label: 'Atelier Sets' },
];

export function CollectionGrid({
  products,
  activeCategory,
  searchQuery,
  sortBy,
  wishlist,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onSelectProduct,
  onQuickAdd,
  onToggleWishlist,
}: CollectionGridProps) {
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.subtitle.toLowerCase().includes(query) ||
        p.categoryLabel.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, activeCategory, searchQuery, sortBy]);

  return (
    <section id="collection" className="mx-auto max-w-[1380px] px-5 py-16 sm:px-10 lg:py-20">
      {/* Section Heading & Controls */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#14281D]/12 pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.16em] text-[#9A7B3E] uppercase">
            Curated House Archive
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.01em] text-[#14281D] sm:text-4xl">
            The Budderfly Collection
          </h2>
        </div>

        {/* Interactive Filter Tabs, Search & Sort */}
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div
            role="tablist"
            aria-label="Filter collection by category"
            className="flex flex-wrap items-center gap-1 border border-[#14281D]/15 bg-[#EFECE5] p-1"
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
                  className={`min-h-[36px] shrink-0 whitespace-nowrap px-3.5 py-1.5 text-xs font-medium tracking-[0.06em] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14281D] ${
                    isActive
                      ? 'bg-[#14281D] text-[#FAF8F4]'
                      : 'text-[#141414]/75 hover:text-[#14281D]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <label className="relative flex-1 sm:w-52">
              <span className="sr-only">Search garments</span>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#141414]/45"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search pieces..."
                className="min-h-[42px] w-full border border-[#14281D]/18 bg-white pr-3 pl-9 text-xs text-[#141414] placeholder:text-[#141414]/45 focus:border-[#14281D] focus:outline-none"
              />
            </label>

            <label className="relative flex items-center">
              <span className="sr-only">Sort garments</span>
              <SlidersHorizontal
                className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#141414]/55"
                aria-hidden="true"
              />
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="min-h-[42px] appearance-none border border-[#14281D]/18 bg-white pr-7 pl-9 text-xs font-medium text-[#141414] focus:border-[#14281D] focus:outline-none"
              >
                <option value="curated">Curated Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* Empty Search State */}
      {filteredProducts.length === 0 ? (
        <div className="my-16 border border-[#14281D]/12 bg-white px-6 py-16 text-center">
          <p className="font-serif text-2xl text-[#14281D]">
            No garments match your current selection.
          </p>
          <p className="mt-2 text-sm text-[#141414]/65">
            Reset your filters to explore our full organic cotton archive.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('all');
              onSearchChange('');
            }}
            className="mt-6 inline-flex min-h-[42px] items-center bg-[#14281D] px-6 py-2.5 text-xs font-medium tracking-[0.12em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#1E3B2B]"
          >
            View All Pieces
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const primaryImage = product.images[0];
            const secondaryImage = product.images[1];
            const isWishlisted = wishlist.includes(product.id);

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFECE5]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14281D]"
                      aria-label={`View details for ${product.name}`}
                    >
                      <ResilientImage
                        src={primaryImage.src}
                        alt={primaryImage.alt}
                        cropMode={primaryImage.cropMode}
                        focalPosition={primaryImage.focalPosition}
                        hoverZoom
                        title={product.name}
                      />

                      {secondaryImage && (
                        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100">
                          <ResilientImage
                            src={secondaryImage.src}
                            alt={secondaryImage.alt}
                            cropMode={secondaryImage.cropMode}
                            focalPosition={secondaryImage.focalPosition}
                            title={product.name}
                          />
                        </div>
                      )}
                    </button>

                    {/* Subtle Wishlist Control */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from saved pieces`
                          : `Save ${product.name} to wishlist`
                      }
                      className="absolute top-3.5 right-3.5 flex h-10 w-10 items-center justify-center bg-[#FAF8F4]/90 text-[#14281D] backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14281D]"
                    >
                      <Heart
                        className={`h-4 w-4 ${isWishlisted ? 'fill-[#14281D] text-[#14281D]' : ''}`}
                      />
                    </button>
                  </div>

                  {/* Clean Metadata: Unboxed text kicker + Title + Tabular Price */}
                  <div className="mt-4">
                    <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.12em] text-[#141414]/55 uppercase">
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
                        className="text-left font-serif text-xl font-medium text-[#141414] transition-colors hover:text-[#14281D]"
                      >
                        {product.name}
                      </button>
                      <span className="shrink-0 text-[15px] font-medium text-[#141414] tabular-nums">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-[#141414]/60">{product.subtitle}</p>

                    {/* Swatches Row */}
                    <div className="mt-3 flex items-center gap-2">
                      {product.colors.map((color) => (
                        <span
                          key={color.name}
                          title={color.name}
                          className="h-3.5 w-3.5 border border-[#141414]/20"
                          style={{ backgroundColor: color.hex }}
                        />
                      ))}
                      <span className="text-[11px] text-[#141414]/50">
                        {product.colors.map((c) => c.name).join(' / ')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#14281D]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="min-h-[40px] border border-[#14281D]/25 bg-transparent px-3 py-2 text-xs font-medium tracking-[0.1em] text-[#14281D] uppercase transition-colors hover:border-[#14281D] hover:bg-[#14281D]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14281D]"
                  >
                    Quick View
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(product)}
                    className="min-h-[40px] bg-[#14281D] px-3 py-2 text-xs font-medium tracking-[0.1em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#1E3B2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14281D]"
                  >
                    Add to Bag
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
