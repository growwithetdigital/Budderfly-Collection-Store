import { Check, Heart, Plus, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getComplementaryProducts } from '../data/catalog';
import { Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToBag: (product: Product, size: string, colorName: string, colorHex: string) => void;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  onClose,
  onAddToBag,
  onToggleWishlist,
  onSelectProduct,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(0);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);
  const [compAddedId, setCompAddedId] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
      setSelectedColorIndex(0);
      setActiveImageIndex(0);
      setAddedFeedback(false);
      setCompAddedId(null);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeColor = product.colors[selectedColorIndex] || product.colors[0];
  const activeImage = product.images[activeImageIndex] || product.images[0];
  const complementary = getComplementaryProducts(
    product.complementaryIds,
    [product.id],
    3
  );

  const handlePrimaryAdd = () => {
    onAddToBag(product, selectedSize, activeColor.name, activeColor.hex);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleQuickAddComplementary = (comp: Product) => {
    const defaultSize = comp.sizes.includes(selectedSize)
      ? selectedSize
      : comp.sizes.includes('M')
        ? 'M'
        : comp.sizes[0];
    const defaultColor = comp.colors[0];
    onAddToBag(comp, defaultSize, defaultColor.name, defaultColor.hex);
    setCompAddedId(comp.id);
    window.setTimeout(() => setCompAddedId(null), 1600);
  };

  const handleAddCompleteLook = () => {
    onAddToBag(product, selectedSize, activeColor.name, activeColor.hex);
    if (complementary[0]) {
      const comp = complementary[0];
      const defaultSize = comp.sizes.includes(selectedSize) ? selectedSize : 'M';
      onAddToBag(comp, defaultSize, comp.colors[0].name, comp.colors[0].hex);
    }
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-0 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[100dvh] w-full max-w-[1140px] flex-col overflow-y-auto bg-[#FAF8F4] shadow-2xl sm:max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="fixed top-4 right-4 z-20 flex h-10 w-10 items-center justify-center border border-[#14281D]/15 bg-[#FAF8F4]/95 text-[#141414] transition-colors hover:bg-[#14281D] hover:text-white sm:absolute"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Gallery */}
          <div className="bg-[#EFECE5] p-5 sm:p-8 lg:col-span-6">
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#E7E2D8]">
              <ResilientImage
                src={activeImage.src}
                alt={activeImage.alt}
                cropMode={activeImage.cropMode}
                focalPosition={activeImage.focalPosition}
                title={product.name}
              />
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`aspect-[3/4] overflow-hidden border-2 transition-opacity ${
                      idx === activeImageIndex
                        ? 'border-[#14281D] opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={img.src}
                      alt={img.alt}
                      cropMode={img.cropMode}
                      focalPosition={img.focalPosition}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Purchase Controls & Details */}
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#141414]/55 uppercase">
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{product.sku}</span>
                {product.tag && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#9A7B3E]">{product.tag}</span>
                  </>
                )}
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-4">
                <h2
                  id="pdp-title"
                  className="font-serif text-3xl font-medium text-[#14281D] sm:text-4xl"
                >
                  {product.name}
                </h2>
                <span className="shrink-0 text-xl font-medium text-[#141414] tabular-nums">
                  ${product.price.toFixed(2)}
                </span>
              </div>

              <p className="mt-1.5 text-sm text-[#141414]/65">{product.subtitle}</p>

              <p className="mt-5 text-[15px] leading-relaxed text-[#141414]/85">
                {product.description}
              </p>

              {/* Color Selector */}
              <div className="mt-7 border-t border-[#14281D]/12 pt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium tracking-[0.1em] text-[#141414]/70 uppercase">
                    Colorway
                  </span>
                  <span className="font-medium text-[#141414]">{activeColor.name}</span>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  {product.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColorIndex(idx)}
                      aria-label={`Select color ${color.name}`}
                      className={`flex h-9 w-9 items-center justify-center border transition-all ${
                        idx === selectedColorIndex
                          ? 'border-[#14281D] ring-1 ring-[#14281D] ring-offset-2 ring-offset-[#FAF8F4]'
                          : 'border-[#141414]/25 hover:border-[#141414]'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium tracking-[0.1em] text-[#141414]/70 uppercase">
                    Select Size
                  </span>
                  <span className="text-[#1B4332]">In Stock · Ready to Dispatch</span>
                </div>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-[42px] border text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                          active
                            ? 'border-[#14281D] bg-[#14281D] text-[#FAF8F4]'
                            : 'border-[#14281D]/20 bg-white text-[#141414] hover:border-[#14281D]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary Buy Actions */}
              <div className="mt-7 flex gap-3">
                <button
                  type="button"
                  onClick={handlePrimaryAdd}
                  className="flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#14281D] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#1E3B2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14281D]"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Added to Shopping Bag</span>
                    </>
                  ) : (
                    <span>Add to Shopping Bag — ${product.price.toFixed(2)}</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={isWishlisted ? 'Remove from saved pieces' : 'Save piece'}
                  className="flex min-h-[48px] w-12 shrink-0 items-center justify-center border border-[#14281D]/25 bg-white text-[#14281D] transition-colors hover:border-[#14281D]"
                >
                  <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-[#14281D]' : ''}`} />
                </button>
              </div>

              {/* Technical & Atelier Provenance */}
              <div className="mt-7 space-y-2.5 border-t border-[#14281D]/12 pt-5 text-xs leading-relaxed text-[#141414]/75">
                <p>
                  <strong className="font-semibold text-[#141414]">Textile:</strong>{' '}
                  {product.fabricSpec}
                </p>
                <p>
                  <strong className="font-semibold text-[#141414]">Fit:</strong> {product.fitNote}
                </p>
                <p>
                  <strong className="font-semibold text-[#141414]">Provenance:</strong>{' '}
                  {product.originNote}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Complementary Pieces ("Complete the Look") */}
        <div className="border-t border-[#14281D]/15 bg-[#EFECE5]/75 p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[#9A7B3E] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Atelier Styling Recommendation</span>
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[#14281D]">
                Recommended Complementary Pieces
              </h3>
              <p className="mt-1 text-xs text-[#141414]/70">{product.stylingNote}</p>
            </div>

            {complementary[0] && (
              <button
                type="button"
                onClick={handleAddCompleteLook}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 border border-[#14281D] bg-white px-4 py-2 text-xs font-medium tracking-[0.1em] text-[#14281D] uppercase transition-colors hover:bg-[#14281D] hover:text-[#FAF8F4]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="tabular-nums">
                  Pair With {complementary[0].name.split(' ')[0]} ($
                  {(product.price + complementary[0].price).toFixed(0)})
                </span>
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {complementary.map((comp) => {
              const isJustAdded = compAddedId === comp.id;
              return (
                <div
                  key={comp.id}
                  className="flex items-center gap-4 border border-[#14281D]/12 bg-[#FAF8F4] p-3"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(comp)}
                    className="h-24 w-18 shrink-0 overflow-hidden bg-[#EFECE5]"
                  >
                    <ResilientImage
                      src={comp.images[0].src}
                      alt={comp.images[0].alt}
                      cropMode={comp.images[0].cropMode}
                      focalPosition={comp.images[0].focalPosition}
                    />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] tracking-[0.12em] text-[#141414]/55 uppercase">
                      {comp.categoryLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(comp)}
                      className="mt-0.5 block truncate text-left font-serif text-base font-medium text-[#14281D] hover:underline"
                    >
                      {comp.name}
                    </button>
                    <p className="mt-0.5 text-xs font-medium text-[#141414] tabular-nums">
                      ${comp.price.toFixed(2)}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleQuickAddComplementary(comp)}
                      className="mt-2.5 inline-flex min-h-[32px] items-center gap-1.5 border border-[#14281D]/30 px-2.5 py-1 text-[11px] font-medium tracking-[0.08em] text-[#14281D] uppercase transition-colors hover:bg-[#14281D] hover:text-white"
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="h-3 w-3" aria-hidden="true" />
                          <span>Added ({selectedSize})</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" aria-hidden="true" />
                          <span>Add Size {selectedSize}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
