import { motion } from 'motion/react';
import { useState } from 'react';
import { WILDLIFE_COLLECTION } from '../data/catalog';
import { CategoryFilter } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface WildlifePreservationSectionProps {
  onOpenSection: (category: CategoryFilter) => void;
  onOpenProductById: (productId: string) => void;
}

export function WildlifePreservationSection({
  onOpenSection,
  onOpenProductById,
}: WildlifePreservationSectionProps) {
  const [sketchModeIds, setSketchModeIds] = useState<Record<string, boolean>>({});

  const toggleSketchView = (id: string) => {
    setSketchModeIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="wildlife" className="section-lazy bg-white py-2 sm:py-3">
      {/* Full-Bleed Widescreen Wildlife Sanctuary Campaign Tile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="group relative h-[64vh] min-h-[440px] w-full overflow-hidden bg-[#141414] sm:h-[74vh]"
      >
        <motion.div
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full will-change-transform"
        >
          <ResilientImage
            src={WILDLIFE_COLLECTION.bannerImage.src}
            srcSm={WILDLIFE_COLLECTION.bannerImage.srcSm}
            sizes="100vw"
            alt={WILDLIFE_COLLECTION.bannerImage.alt}
            focalPosition="center center"
            title={WILDLIFE_COLLECTION.headline}
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 p-7 sm:p-12 lg:p-16">
          <div className="max-w-xl">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8CE08F] uppercase">
              {WILDLIFE_COLLECTION.eyebrow}
            </p>
            <h2
              className="mt-2 font-serif text-4xl font-light text-white sm:text-5xl lg:text-6xl"
              style={{ textWrap: 'balance' }}
            >
              {WILDLIFE_COLLECTION.headline}
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-white/85 sm:text-sm">
              {WILDLIFE_COLLECTION.subtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenSection('wildlife')}
                className="border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
              >
                Shop Wildlife Preservation
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Edge-to-Edge 3-Column 3D Animated Conservation Showcase */}
      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
        {WILDLIFE_COLLECTION.guardians.map((guardian, idx) => {
          const showingSketch = Boolean(sketchModeIds[guardian.id]);
          const activeMedia = showingSketch ? guardian.sketchImage : guardian.cinemaImage;

          return (
            <motion.article
              key={guardian.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.52, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-[4/3] min-h-[360px] w-full overflow-hidden bg-[#141414] sm:min-h-[420px]"
            >
              <button
                type="button"
                onClick={() => onOpenProductById(guardian.productId)}
                aria-label={`Inspect organic cotton garment featuring ${guardian.title}`}
                className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <motion.div
                  animate={
                    showingSketch
                      ? { scale: 1 }
                      : { scale: [1, 1.035, 1] }
                  }
                  transition={{
                    duration: 14 + idx * 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="h-full w-full will-change-transform"
                >
                  <ResilientImage
                    src={activeMedia.src}
                    srcSm={activeMedia.srcSm}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    alt={activeMedia.alt}
                    focalPosition="center 35%"
                    hoverZoom
                    title={guardian.title}
                  />
                </motion.div>
              </button>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
              />

              {/* Toggle between 3D Animated Cinema View and Original Studio Sketch */}
              <button
                type="button"
                onClick={() => toggleSketchView(guardian.id)}
                className="absolute top-4 right-4 border border-white/30 bg-black/55 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-white uppercase backdrop-blur-xs transition-colors hover:border-white hover:bg-black/75"
              >
                {showingSketch ? 'View 3D Cinema' : 'View Original Sketch'}
              </button>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8CE08F] uppercase">
                  100% Organic Cotton
                </p>
                <h3 className="mt-1 font-serif text-2xl font-light text-white sm:text-3xl">
                  {guardian.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-white/80">
                  {guardian.subtitle}
                </p>

                <button
                  type="button"
                  onClick={() => onOpenProductById(guardian.productId)}
                  className="pointer-events-auto mt-3.5 inline-block border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
                >
                  Shop Piece
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
