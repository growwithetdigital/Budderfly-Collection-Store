import { ExternalLink, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { getComplementaryProducts } from '../data/catalog';
import { getProductEtsyUrl } from '../data/etsyLinks';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { formatProductPrice, type Product, type ProductMedia } from '../types/store';
import { trackEtsyClick } from '../utils/analytics';
import { ResilientImage } from './ResilientImage';
import type { SizeGuideTab } from './SizeGuideModal';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onOpenSizeGuide: (tab: SizeGuideTab) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onSelectProduct,
  onOpenSizeGuide,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>(() =>
    product ? (product.sizes.includes('M') ? 'M' : product.sizes[0]) : 'M'
  );
  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(0);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [colorFlat, setColorFlat] = useState<ProductMedia | null>(null);

  useBodyScrollLock(Boolean(product));

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
    setSelectedColorIndex(0);
    setActiveImageIndex(0);
    setColorFlat(null);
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

  const activeColor = product.colors[selectedColorIndex] ?? product.colors[0] ?? null;
  const activeImage = colorFlat ?? (product.images[activeImageIndex] || product.images[0]);
  const productEtsyUrl = getProductEtsyUrl(product);
  const priceLabel = product.comingSoon ? 'Coming Soon' : formatProductPrice(product);
  const complementary = getComplementaryProducts(product.complementaryIds, [product.id], 3);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-0 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex max-h-[100dvh] w-full max-w-[1140px] flex-col overflow-y-auto bg-white shadow-2xl sm:max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="fixed top-4 right-4 z-20 flex h-11 w-11 items-center justify-center border border-black/15 bg-white/95 text-[#141414] transition-colors hover:bg-[#102017] hover:text-white sm:absolute cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Gallery */}
          <div className="bg-[#F5F4F0] p-5 sm:p-8 lg:col-span-6">
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#ECEAE4]">
              <ResilientImage
                src={activeImage.src}
                srcSm={activeImage.srcSm}
                sizes="(max-width: 1024px) 92vw, 500px"
                alt={activeImage.alt}
                focalPosition={activeImage.focalPosition}
                priority
                title={product.name}
              />
            </div>

            {product.images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2.5">
                {product.images.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    onClick={() => {
                      setColorFlat(null);
                      setActiveImageIndex(idx);
                    }}
                    aria-label={`View photo ${idx + 1} for ${product.name}`}
                    className={`aspect-[3/4] overflow-hidden border transition-all cursor-pointer ${
                      idx === activeImageIndex && !colorFlat
                        ? 'border-[#102017] ring-1 ring-[#102017]'
                        : 'border-black/15 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={img.srcSm}
                      sizes="100px"
                      alt={img.alt}
                      focalPosition={img.focalPosition}
                      decorative
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details & Buy on Etsy */}
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#141414]/55 uppercase">
                <span>Budderfly Collection</span>
                <span aria-hidden="true">·</span>
                <span>{product.categoryLabel}</span>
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
                  className="font-serif text-3xl font-light text-[#141414] sm:text-4xl"
                >
                  {product.name}
                </h2>
                <span className="shrink-0 text-xl font-normal text-[#141414] tabular-nums">
                  {priceLabel}
                </span>
              </div>

              <p className="mt-1.5 text-sm text-[#141414]/65">{product.subtitle}</p>

              <p className="mt-3 border border-[#1B4332]/20 bg-[#F2F7F3] px-3.5 py-2 text-xs font-medium text-[#1B4332]">
                {product.materialNote}
              </p>

              <p className="mt-5 text-[15px] leading-relaxed text-[#141414]/85">
                {product.description}
              </p>

              {/* Color options preview */}
              <div className="mt-7 border-t border-[#14281D]/12 pt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium tracking-[0.1em] text-[#141414]/70 uppercase">
                    Colors
                  </span>
                  <span className="font-medium text-[#141414]">
                    {activeColor ? activeColor.name : 'See Etsy listing'}
                  </span>
                </div>
                {product.colors.length > 0 ? (
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    {product.colors.map((color, idx) => (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => {
                          setSelectedColorIndex(idx);
                          setColorFlat(product.colorImages?.[color.name] ?? null);
                        }}
                        aria-label={`Preview color ${color.name}`}
                        aria-pressed={idx === selectedColorIndex}
                        className={`flex h-9 w-9 items-center justify-center border transition-all cursor-pointer ${
                          idx === selectedColorIndex
                            ? 'border-[#14281D] ring-1 ring-[#14281D] ring-offset-2 ring-offset-[#FAF8F4]'
                            : 'border-[#141414]/25 hover:border-[#141414]'
                        }`}
                        style={{
                          background: color.secondaryHex
                            ? `linear-gradient(135deg, ${color.hex} 50%, ${color.secondaryHex} 50%)`
                            : color.hex,
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="mt-2.5 text-xs text-[#555]">
                    Check the Etsy listing for current colors on this item.
                  </p>
                )}
              </div>

              {/* Sizes */}
              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium tracking-[0.1em] text-[#141414]/70 uppercase">
                    Sizes · {product.fitLabel}
                  </span>
                  {product.category !== 'home' && (
                    <button
                      type="button"
                      onClick={() => {
                        const tab: SizeGuideTab =
                          product.category === 'hoodies-fleece' || product.category === 'sanctuary'
                            ? 'fleece'
                            : product.category === 'headwear'
                              ? 'headwear'
                              : 'tops';
                        onOpenSizeGuide(tab);
                      }}
                      className="cursor-pointer border-b border-[#1B4332]/50 pb-0.5 text-[11px] font-medium tracking-[0.08em] text-[#1B4332] uppercase transition-colors hover:border-[#9A7B3E] hover:text-[#9A7B3E]"
                    >
                      Size Guide
                    </button>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-[44px] min-w-[54px] border px-3 text-xs font-medium tracking-[0.08em] uppercase transition-colors cursor-pointer ${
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
                <p className="mt-2 text-xs text-[#555]">{product.fitNote}</p>
              </div>

              {/* Buy on Etsy or Coming Soon */}
              <div className="mt-7">
                {product.comingSoon ? (
                  <div className="flex min-h-[50px] items-center justify-center border border-[#C5A567] bg-[#102017]/95 px-6 py-3 text-center text-xs font-semibold tracking-[0.16em] text-[#E9D19C] uppercase">
                    Coming Soon · Elephant Shop Preview
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <a
                      href={productEtsyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEtsyClick(product.slug, product.price)}
                      className="flex min-h-[50px] flex-1 items-center justify-center gap-2.5 border border-[#C5A567] bg-[#102017] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-sm transition-all hover:border-[#E9D19C] hover:bg-[#1B3527] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102017]"
                    >
                      <span>Buy on Etsy — {priceLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#E9D19C]" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <p className="mt-2.5 text-[11px] leading-relaxed text-[#141414]/70">
                  {product.comingSoon
                    ? 'This mockup previews an upcoming Elephant Shop release. Subscribe to the newsletter for drop-day updates.'
                    : SITE_CONFIG.shippingSummary}
                </p>
              </div>

              {/* Honest Materials & Trust Block */}
              <div className="mt-6 space-y-2.5 border-t border-[#14281D]/12 pt-5 text-xs leading-relaxed text-[#141414]/80">
                <p>
                  <strong className="font-semibold text-[#141414]">Made of:</strong>{' '}
                  {product.fabricSpec}
                </p>
                <p>
                  <strong className="font-semibold text-[#141414]">Production:</strong>{' '}
                  {product.originNote}
                </p>
                <p className="pt-1 text-[#1B4332]">{SITE_CONFIG.trustBlock}</p>
                <p className="pt-1 font-serif italic text-sm text-[#102017]">
                  {SITE_CONFIG.houseLine}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pairs Well With */}
        <div className="border-t border-black/10 bg-[#F7F6F2] p-6 sm:p-10">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#9A7B3E] uppercase">
              Pairs Well With
            </p>
            <h3 className="mt-1 font-serif text-2xl font-light text-[#141414]">
              Easy Pieces to Wear Together
            </h3>
            <p className="mt-1 text-xs text-[#141414]/70">{product.stylingNote}</p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {complementary.map((comp) => {
              const compEtsyUrl = getProductEtsyUrl(comp);
              return (
                <div
                  key={comp.id}
                  className="flex items-center gap-4 border border-[#14281D]/12 bg-[#FAF8F4] p-3"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(comp)}
                    className="h-24 w-18 shrink-0 overflow-hidden bg-[#EFECE5] cursor-pointer"
                  >
                    <ResilientImage
                      src={comp.images[0].srcSm}
                      sizes="80px"
                      alt={comp.images[0].alt}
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
                      className="mt-0.5 block truncate text-left font-serif text-base font-medium text-[#14141D] hover:underline cursor-pointer"
                    >
                      {comp.name}
                    </button>
                    <p className="mt-0.5 text-xs font-medium text-[#141414] tabular-nums">
                      {comp.comingSoon ? 'Coming Soon' : formatProductPrice(comp)}
                    </p>
                    {comp.comingSoon ? (
                      <button
                        type="button"
                        onClick={() => onSelectProduct(comp)}
                        className="mt-2.5 inline-flex min-h-[34px] items-center border border-[#C5A567]/75 bg-[#102017]/90 px-3 py-1 text-[10px] font-semibold tracking-[0.1em] text-[#E9D19C] uppercase transition-colors hover:bg-[#1B3527] cursor-pointer"
                      >
                        Preview
                      </button>
                    ) : (
                      <a
                        href={compEtsyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEtsyClick(comp.slug, comp.price)}
                        className="mt-2.5 inline-flex min-h-[34px] items-center gap-1.5 border border-[#C5A567]/75 bg-[#102017] px-3 py-1 text-[10px] font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#1B3527]"
                      >
                        <span>Buy on Etsy</span>
                        <ExternalLink className="h-2.5 w-2.5 text-[#E9D19C]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-8 border-t border-black/10 pt-5 text-center font-serif italic text-base text-[#102017]">
            {SITE_CONFIG.houseLine}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
