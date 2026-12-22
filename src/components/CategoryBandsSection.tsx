import { motion } from 'motion/react';
import { CategoryFilter } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CategoryBandsSectionProps {
  onOpenSection: (category: CategoryFilter) => void;
}

export function CategoryBandsSection({ onOpenSection }: CategoryBandsSectionProps) {
  return (
    <section className="section-lazy bg-white py-2 sm:py-3">
      {/* 50/50 Full-Bleed Split: Accessories & Budderfly at Home (Zero Prices on Home) */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {/* Left: Accessories (No People — Eco-Friendly Store Display + Short Tease) */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="group relative flex w-full flex-col overflow-hidden bg-[#141414] sm:block sm:aspect-[4/3] sm:min-h-[500px]"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden sm:h-full">
            <button
              type="button"
              onClick={() => onOpenSection('accessories')}
              aria-label="Shop Accessories"
              className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ResilientImage
                src="/src/assets/images/accessories_eco_display_1797922726895.jpg"
                srcSm="/src/assets/images/accessories_eco_display_1797922726895.jpg"
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt="Sunlit eco-friendly store wooden table displaying an organic canvas tote bag, green hardcover notebook, folded cotton scarves, and rolled crew socks beside potted ivy"
                focalPosition="center center"
                hoverZoom
                title="Accessories"
              />
            </button>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/10 sm:from-black/78 sm:via-black/18 sm:to-transparent"
            />
          </div>

          <div className="relative bg-[#141414] px-6 pt-2 pb-7 sm:pointer-events-none sm:absolute sm:inset-x-0 sm:bottom-0 sm:bg-transparent sm:p-11">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-white/90 uppercase">
              Everyday Carry
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light text-white sm:mt-2 sm:text-5xl">
              Accessories
            </h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
              Small essentials made to go where you go.
            </p>
            <div className="mt-4 sm:pointer-events-auto sm:mt-5">
              <button
                type="button"
                onClick={() => onOpenSection('accessories')}
                className="min-h-[36px] cursor-pointer border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
              >
                Shop Accessories
              </button>
            </div>
          </div>
        </motion.article>

        {/* Right: Budderfly at Home */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="group relative flex w-full flex-col overflow-hidden bg-[#141414] sm:block sm:aspect-[4/3] sm:min-h-[500px]"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden sm:h-full">
            <button
              type="button"
              onClick={() => onOpenSection('home')}
              aria-label="Shop Budderfly at Home"
              className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ResilientImage
                src="/src/assets/images/budderfly_home_clean_1797933888706.jpg"
                srcSm="/src/assets/images/budderfly_home_clean_1797933888706.jpg"
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt="Sunlit living room sofa styled with the Budderfly Collection wheat sand leaf throw pillow, cream forest-and-gold striped blanket, and frosted glass wooden-wick candle on an oak coffee table"
                focalPosition="center center"
                hoverZoom
                title="Budderfly at Home"
              />
            </button>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/10 sm:from-black/78 sm:via-black/18 sm:to-transparent"
            />
          </div>

          <div className="relative bg-[#141414] px-6 pt-2 pb-7 sm:pointer-events-none sm:absolute sm:inset-x-0 sm:bottom-0 sm:bg-transparent sm:p-11">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#E9D19C] uppercase">
              Living &amp; Kitchen
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light text-white sm:mt-2 sm:text-5xl">
              Budderfly at Home
            </h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
              We started with clothes. Then we looked around the house. Same leaf, same care, for
              the rooms you live in.
            </p>
            <div className="mt-4 sm:pointer-events-auto sm:mt-5">
              <button
                type="button"
                onClick={() => onOpenSection('home')}
                className="min-h-[36px] cursor-pointer border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
              >
                Shop Home
              </button>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
