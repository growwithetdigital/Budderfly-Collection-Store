import { motion } from 'motion/react';
import { CategoryFilter, SeasonFilter } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface SeasonalAndGiftGuideSectionProps {
  onSelectCollection: (category: CategoryFilter, season?: SeasonFilter) => void;
  onOpenQuiz: () => void;
}

export function SeasonalAndGiftGuideSection({
  onSelectCollection,
  onOpenQuiz,
}: SeasonalAndGiftGuideSectionProps) {
  return (
    <section className="section-lazy bg-white pb-3">
      {/* 50/50 Seasonal Full-Bleed Split — Mirroring Men / Women Screenshot (Zero Prices Shown) */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {/* Left: Spring / Summer */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="group relative aspect-[4/3] min-h-[420px] w-full overflow-hidden bg-[#141414] sm:min-h-[540px]"
        >
          <button
            type="button"
            onClick={() => onSelectCollection('all', 'spring-summer')}
            aria-label="Shop Spring / Summer collection"
            className="block h-full w-full text-left"
          >
            <ResilientImage
              src="/assets/optimized/polo-forest-lg.webp"
              srcSm="/assets/optimized/polo-forest-sm.webp"
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt="Black male model in Forest Pine Budderfly Crest Embroidered Polo and sand trousers"
              focalPosition="center 14%"
              hoverZoom
              title="Spring / Summer"
            />
          </button>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-7 sm:p-11">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-white/85 uppercase">
              Seasonal Dressing
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-white sm:text-5xl">
              Spring / Summer
            </h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
              Breathable organic cotton pique polos, tailored jersey tees, and washed twill caps
              made for warm days.
            </p>
            <button
              type="button"
              onClick={() => onSelectCollection('all', 'spring-summer')}
              className="pointer-events-auto mt-5 inline-block border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
            >
              Shop Now
            </button>
          </div>
        </motion.article>

        {/* Right: Fall / Winter */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="group relative aspect-[4/3] min-h-[420px] w-full overflow-hidden bg-[#141414] sm:min-h-[540px]"
        >
          <button
            type="button"
            onClick={() => onSelectCollection('all', 'fall-winter')}
            aria-label="Shop Fall / Winter collection"
            className="block h-full w-full text-left"
          >
            <ResilientImage
              src="/assets/optimized/28_3af88d31-lg.webp"
              srcSm="/assets/optimized/28_3af88d31-sm.webp"
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt="Editorial collective wearing Budderfly Collection Fall / Winter organic fleece hoodies and layering"
              focalPosition="center 18%"
              hoverZoom
              title="Fall / Winter"
            />
          </button>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-7 sm:p-11">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-white/85 uppercase">
              Seasonal Dressing
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-white sm:text-5xl">
              Fall / Winter
            </h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
              Structured heavyweight brushed fleece hoodies and matched studio layers built to sit
              neatly beneath wool coats.
            </p>
            <button
              type="button"
              onClick={() => onSelectCollection('all', 'fall-winter')}
              className="pointer-events-auto mt-5 inline-block border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
            >
              Shop Now
            </button>
          </div>
        </motion.article>
      </div>

      {/* Full-Bleed The Gift Guide Banner — Mirroring RalphLauren.com The Gift Guide */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="group relative mt-3 h-[58vh] min-h-[420px] w-full overflow-hidden bg-[#141414] sm:h-[68vh]"
      >
        <button
          type="button"
          onClick={() => onSelectCollection('all', 'all')}
          aria-label="Explore The Gift Guide"
          className="block h-full w-full text-left"
        >
          <ResilientImage
            src="/assets/optimized/dad-hat-lg.webp"
            srcSm="/assets/optimized/dad-hat-sm.webp"
            sizes="100vw"
            alt="Black female model wearing Washed Sage Botanical Crest Embroidered Dad Hat and camel overcoat"
            focalPosition="center 22%"
            hoverZoom
            title="The Gift Guide"
          />
        </button>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-7 sm:p-12 lg:p-16">
          <div className="max-w-xl">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-white/85 uppercase">
              Budderfly Collection
            </p>
            <h2 className="mt-2 font-serif text-4xl font-light text-white sm:text-5xl lg:text-6xl">
              The Gift Guide
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-sm">
              A curated selection of timeless organic cotton gifts and wildlife preservation pieces
            </p>

            <div className="pointer-events-auto mt-5 flex flex-wrap items-center gap-7">
              <button
                type="button"
                onClick={() => onSelectCollection('all', 'all')}
                className="border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
              >
                Explore Now
              </button>
              <button
                type="button"
                onClick={onOpenQuiz}
                className="border-b border-white/85 pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
              >
                Gift Quiz
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
