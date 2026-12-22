import { motion } from 'motion/react';
import { getInauguralCoreProducts } from '../data/catalog';
import { formatProductPrice, type CategoryFilter, type Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface InauguralCoreSectionProps {
  onSelectProduct: (product: Product) => void;
  onOpenSection: (category: CategoryFilter) => void;
}

export function InauguralCoreSection({
  onSelectProduct,
  onOpenSection,
}: InauguralCoreSectionProps) {
  const coreProducts = getInauguralCoreProducts();

  return (
    <section className="bg-[#faf9f6] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#9A7B3E] uppercase">
              Budderfly Collection
            </p>
            <h2
              className="mt-1.5 font-serif text-3xl font-light text-[#141414] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Start With the Core Pieces
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#4a4a4a]">
              The eight pieces that kicked off the brand. Simple cuts, small green leaf, made to order.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenSection('all')}
            className="w-fit min-h-[44px] border-b border-[#102017] pb-0.5 text-[11px] font-semibold tracking-[0.16em] text-[#102017] uppercase transition-colors hover:border-[#9A7B3E] hover:text-[#9A7B3E] cursor-pointer"
          >
            Browse All Pieces
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {coreProducts.map((product, idx) => (
            <motion.button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
              className="group text-left cursor-pointer"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#ece7dc]">
                <ResilientImage
                  src={product.images[0].src}
                  srcSm={product.images[0].srcSm}
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 23vw"
                  alt={product.images[0].alt}
                  focalPosition={product.images[0].focalPosition}
                  hoverZoom
                  title={product.name}
                />
              </div>
              <div className="mt-3 flex flex-col gap-0.5">
                <span className="text-[10px] font-medium tracking-[0.14em] text-[#666] uppercase">
                  {product.categoryLabel}
                </span>
                <span className="font-serif text-lg leading-snug text-[#141414] group-hover:text-[#1b4332]">
                  {product.name}
                </span>
                <span className="text-xs font-medium text-[#1b4332] tabular-nums">
                  {formatProductPrice(product)}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
