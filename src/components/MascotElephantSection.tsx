import { motion } from 'motion/react';
import { ELEPHANT_MASCOT_WORLD } from '../data/catalog';
import { CategoryFilter } from '../types/store';
import { BotanicalMark } from './BotanicalMark';
import { ResilientImage } from './ResilientImage';

interface MascotElephantSectionProps {
  onOpenSection: (category: CategoryFilter) => void;
  onOpenElephantWorld: () => void;
}

export function MascotElephantSection({
  onOpenSection,
  onOpenElephantWorld,
}: MascotElephantSectionProps) {
  const { shopPanel, chroniclesPanel } = ELEPHANT_MASCOT_WORLD;

  return (
    <section
      id="elephant-world"
      className="section-lazy scroll-mt-28 bg-white py-2 sm:py-3"
    >
      {/* 50/50 Full-Bleed Split on Desktop, Full 4:3 Plush Framing on Mobile */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {/* Left Tile: The Elephant Shop */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="group relative flex w-full flex-col overflow-hidden bg-[#141414] sm:block sm:aspect-[4/3] sm:min-h-[540px]"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden sm:h-full">
            <button
              type="button"
              onClick={() => onOpenSection('tees')}
              aria-label="Open Elephant Shop tees and hoodies"
              className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ResilientImage
                src={shopPanel.image.src}
                srcSm={shopPanel.image.srcSm}
                srcSetWidths={[640, 1200]}
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt={shopPanel.image.alt}
                focalPosition={shopPanel.image.focalPosition}
                hoverZoom
                title={shopPanel.title}
              />
            </button>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/15 sm:from-black/85 sm:via-black/25 sm:to-black/20"
            />

            {/* Companion Transparent Crest Lockup Beside Budderfly Collection Label */}
            <div className="pointer-events-none absolute top-4 right-4 flex items-center gap-2 border border-white/25 bg-black/50 px-3 py-1.5 backdrop-blur-xs sm:top-7 sm:right-7 sm:gap-2.5 sm:px-3.5 sm:py-2">
              <BotanicalMark className="h-5 w-5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] sm:h-6 sm:w-6" />
              <span className="text-[9px] font-medium tracking-[0.18em] text-white uppercase sm:text-[10px]">
                Budderfly Collection
              </span>
            </div>
          </div>

          <div className="relative bg-[#141414] px-6 pt-2 pb-7 sm:pointer-events-none sm:absolute sm:inset-x-0 sm:bottom-0 sm:bg-transparent sm:p-11">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-white/90 uppercase">
              {shopPanel.eyebrow}
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light text-white sm:mt-2 sm:text-5xl">
              {shopPanel.title}
            </h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
              {shopPanel.subtitle}
            </p>

            {/* Understated Category Links */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 sm:pointer-events-auto sm:mt-5 sm:gap-x-6">
              <button
                type="button"
                onClick={() => onOpenSection('tees')}
                className="min-h-[36px] border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.16em] text-white uppercase transition-opacity hover:opacity-75 cursor-pointer"
              >
                Tees
              </button>
              <button
                type="button"
                onClick={() => onOpenSection('hoodies-fleece')}
                className="min-h-[36px] border-b border-white/75 pb-0.5 text-[10px] font-medium tracking-[0.16em] text-white/95 uppercase transition-colors hover:border-white cursor-pointer"
              >
                Hoodies &amp; Fleece
              </button>
              <button
                type="button"
                onClick={() => onOpenSection('polo-knitwear')}
                className="min-h-[36px] border-b border-white/75 pb-0.5 text-[10px] font-medium tracking-[0.16em] text-white/95 uppercase transition-colors hover:border-white cursor-pointer"
              >
                Polo &amp; Knitwear
              </button>
              <button
                type="button"
                onClick={() => onOpenSection('headwear')}
                className="min-h-[36px] border-b border-white/75 pb-0.5 text-[10px] font-medium tracking-[0.16em] text-white/95 uppercase transition-colors hover:border-white cursor-pointer"
              >
                Headwear
              </button>
            </div>
          </div>
        </motion.article>

        {/* Right Tile: The Budderfly Elephant Chronicles */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="group relative flex w-full flex-col overflow-hidden bg-[#141414] sm:block sm:aspect-[4/3] sm:min-h-[540px]"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden sm:h-full">
            <button
              type="button"
              onClick={onOpenElephantWorld}
              aria-label="Watch The Budderfly Elephant Chronicles film and read journal"
              className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ResilientImage
                src={chroniclesPanel.image.src}
                srcSm={chroniclesPanel.image.srcSm}
                srcSetWidths={[640, 1200]}
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt={chroniclesPanel.image.alt}
                focalPosition={chroniclesPanel.image.focalPosition}
                hoverZoom
                title={chroniclesPanel.title}
              />
            </button>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/15 sm:from-black/85 sm:via-black/25 sm:to-black/20"
            />

            {/* Companion Transparent Crest Lockup Beside Budderfly Collection Label */}
            <div className="pointer-events-none absolute top-4 right-4 flex items-center gap-2 border border-white/25 bg-black/50 px-3 py-1.5 backdrop-blur-xs sm:top-7 sm:right-7 sm:gap-2.5 sm:px-3.5 sm:py-2">
              <BotanicalMark className="h-5 w-5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] sm:h-6 sm:w-6" />
              <span className="text-[9px] font-medium tracking-[0.18em] text-[#E3CA94] uppercase sm:text-[10px]">
                Budderfly Collection
              </span>
            </div>
          </div>

          <div className="relative bg-[#141414] px-6 pt-2 pb-7 sm:pointer-events-none sm:absolute sm:inset-x-0 sm:bottom-0 sm:bg-transparent sm:p-11">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-white/90 uppercase">
              {chroniclesPanel.eyebrow}
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light italic text-white sm:mt-2 sm:text-5xl">
              {chroniclesPanel.title}
            </h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
              {chroniclesPanel.subtitle}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-6 sm:pointer-events-auto sm:mt-5">
              <button
                type="button"
                onClick={onOpenElephantWorld}
                className="min-h-[32px] border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
              >
                Watch The Film &amp; Read Journal
              </button>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
