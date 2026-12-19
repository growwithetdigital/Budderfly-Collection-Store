import { motion } from 'motion/react';
import { CategoryFilter } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface SeasonalAndGiftGuideSectionProps {
  onSelectCollection: (category: CategoryFilter) => void;
  onOpenQuiz: () => void;
}

export function SeasonalAndGiftGuideSection({
  onSelectCollection,
  onOpenQuiz,
}: SeasonalAndGiftGuideSectionProps) {
  return (
    <section className="section-lazy bg-white pb-3">
      {/* Full-Bleed The Gift Guide Banner: Uncropped 16:9 Frame on Mobile, Full-Bleed Overlay on Desktop */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="group relative flex w-full flex-col overflow-hidden bg-[#141414] sm:block sm:h-[68vh] sm:min-h-[460px]"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden sm:h-full">
          <button
            type="button"
            onClick={() => onSelectCollection('all')}
            aria-label="Explore The Gift Guide"
            className="block h-full w-full text-left"
          >
            <ResilientImage
              src="/assets/optimized/gift-guide-hat-lg.webp"
              srcSm="/assets/optimized/gift-guide-hat-sm.webp"
              srcSetWidths={[800, 1376]}
              sizes="100vw"
              alt="Young male model outdoors wearing the off-white and olive Budderfly Collection embroidered cap with delicate green crest, white Support Your Local Farmers tee, and olive herringbone overshirt"
              focalPosition="62% 20%"
              hoverZoom
              title="The Gift Guide"
            />
          </button>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent sm:from-black/80 sm:via-black/25 sm:to-transparent"
          />
        </div>

        <div className="relative bg-[#141414] px-6 pt-2 pb-8 sm:pointer-events-none sm:absolute sm:inset-x-0 sm:bottom-0 sm:bg-transparent sm:p-12 lg:p-16">
          <div className="max-w-xl">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-white/85 uppercase">
              Budderfly Collection
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light text-white sm:mt-2 sm:text-5xl lg:text-6xl">
              The Gift Guide
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-sm">
              A curated selection of timeless organic cotton gifts and wildlife preservation pieces
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-7 sm:pointer-events-auto">
              <button
                type="button"
                onClick={() => onSelectCollection('all')}
                className="min-h-[34px] border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
              >
                Explore Now
              </button>
              <button
                type="button"
                onClick={onOpenQuiz}
                className="min-h-[34px] border-b border-white/85 pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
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
