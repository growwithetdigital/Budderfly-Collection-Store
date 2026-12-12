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
      className="section-lazy bg-white py-2 sm:py-3"
    >
      {/* 50/50 Full-Bleed Split — Mirroring Polo Bear Shop & The Polo Bear Chronicles */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {/* Left Tile: The Elephant Shop (Always Accompanied by Official Budderfly Logo) */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="group relative aspect-[4/3] min-h-[420px] w-full overflow-hidden bg-[#141414] sm:min-h-[540px]"
        >
          <button
            type="button"
            onClick={() => onOpenSection('elephant-shop')}
            aria-label="Open The Elephant Shop collection"
            className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ResilientImage
              src={shopPanel.image.src}
              srcSm={shopPanel.image.srcSm}
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt={shopPanel.image.alt}
              focalPosition={shopPanel.image.focalPosition}
              hoverZoom
              title={shopPanel.title}
            />
          </button>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20"
          />

          {/* Companion House Crest Lockup Accompanying the 3D Elephant Mascot */}
          <div className="pointer-events-none absolute top-5 right-5 flex items-center gap-2.5 border border-white/25 bg-black/50 px-3.5 py-2 backdrop-blur-xs sm:top-7 sm:right-7">
            <BotanicalMark className="h-6 w-6 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]" />
            <span className="text-[10px] font-medium tracking-[0.18em] text-white uppercase">
              Budderfly Collection
            </span>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-7 sm:p-11">
            <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-white/90 uppercase">
              <BotanicalMark className="h-4 w-4" />
              <span>{shopPanel.eyebrow}</span>
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-white sm:text-5xl">
              {shopPanel.title}
            </h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
              {shopPanel.subtitle}
            </p>

            {/* Understated Category Links Just Like RalphLauren.com */}
            <div className="pointer-events-auto mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <button
                type="button"
                onClick={() => onOpenSection('elephant-shop')}
                className="border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
              >
                Elephant Shop
              </button>
              <button
                type="button"
                onClick={() => onOpenSection('tees')}
                className="border-b border-white/75 pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white/95 uppercase transition-colors hover:border-white hover:text-white"
              >
                Tees
              </button>
              <button
                type="button"
                onClick={() => onOpenSection('polos-hats')}
                className="border-b border-white/75 pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white/95 uppercase transition-colors hover:border-white hover:text-white"
              >
                Polos &amp; Hats
              </button>
              <button
                type="button"
                onClick={() => onOpenSection('fleece')}
                className="border-b border-white/75 pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white/95 uppercase transition-colors hover:border-white hover:text-white"
              >
                Hoodies
              </button>
            </div>
          </div>
        </motion.article>

        {/* Right Tile: The Budderfly Elephant Chronicles (Always Accompanied by Official Budderfly Logo) */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="group relative aspect-[4/3] min-h-[420px] w-full overflow-hidden bg-[#141414] sm:min-h-[540px]"
        >
          <button
            type="button"
            onClick={onOpenElephantWorld}
            aria-label="Watch The Budderfly Elephant Chronicles film and read journal"
            className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ResilientImage
              src={chroniclesPanel.image.src}
              srcSm={chroniclesPanel.image.srcSm}
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt={chroniclesPanel.image.alt}
              focalPosition={chroniclesPanel.image.focalPosition}
              hoverZoom
              title={chroniclesPanel.title}
            />
          </button>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20"
          />

          {/* Companion House Crest Lockup Accompanying the 3D Elephant Chronicles */}
          <div className="pointer-events-none absolute top-5 right-5 flex items-center gap-2.5 border border-white/25 bg-black/50 px-3.5 py-2 backdrop-blur-xs sm:top-7 sm:right-7">
            <BotanicalMark className="h-6 w-6 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]" />
            <span className="text-[10px] font-medium tracking-[0.18em] text-[#E3CA94] uppercase">
              Official House Feature
            </span>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-7 sm:p-11">
            <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-white/90 uppercase">
              <BotanicalMark className="h-4 w-4" />
              <span>{chroniclesPanel.eyebrow}</span>
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light italic text-white sm:text-5xl">
              {chroniclesPanel.title}
            </h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
              {chroniclesPanel.subtitle}
            </p>

            <div className="pointer-events-auto mt-5 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenElephantWorld}
                className="border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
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
