import { motion } from 'motion/react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface SeasonalAndGiftGuideSectionProps {
  onOpenGiftGuide: () => void;
  onOpenQuiz: () => void;
}

export function SeasonalAndGiftGuideSection({
  onOpenGiftGuide,
  onOpenQuiz,
}: SeasonalAndGiftGuideSectionProps) {
  return (
    <section className="section-lazy bg-white pb-3">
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
            onClick={onOpenGiftGuide}
            aria-label="Open the Budderfly Collection Gift Guide"
            className="block h-full w-full text-left cursor-pointer"
          >
            <ResilientImage
              src="/assets/optimized/gift-guide-hat-lg.webp"
              srcSm="/assets/optimized/gift-guide-hat-sm.webp"
              srcSetWidths={[800, 1376]}
              sizes="100vw"
              alt="Male model outdoors wearing cream and olive Embroidered Leaf Dad Hat with white Support Your Local Farmers Tee"
              focalPosition="62% 20%"
              hoverZoom
              title="Gift Guide"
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
              Gift Guide
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/90 sm:text-sm">
              Under $50, under $100, and ready-made sets for hosts, plant people, and good homes.{' '}
              {SITE_CONFIG.giftGuideShippingLine}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-7 sm:pointer-events-auto">
              <button
                type="button"
                onClick={onOpenGiftGuide}
                className="min-h-[40px] border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75 cursor-pointer"
              >
                Open Gift Guide
              </button>
              <button
                type="button"
                onClick={onOpenQuiz}
                className="min-h-[40px] border-b border-white/85 pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75 cursor-pointer"
              >
                Take Gift Quiz
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
