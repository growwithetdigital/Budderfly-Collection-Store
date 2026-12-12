import { motion } from 'motion/react';
import { useState } from 'react';
import { WILDLIFE_COLLECTION } from '../data/catalog';
import { CategoryFilter } from '../types/store';
import { BotanicalMark } from './BotanicalMark';
import { ResilientImage } from './ResilientImage';

interface WildlifePreservationSectionProps {
  onOpenSection: (category: CategoryFilter) => void;
  onOpenProductById: (productId: string) => void;
}

export function WildlifePreservationSection({
  onOpenSection,
  onOpenProductById,
}: WildlifePreservationSectionProps) {
  const [alternateColorIds, setAlternateColorIds] = useState<Record<string, boolean>>({});

  const toggleColorModel = (id: string) => {
    setAlternateColorIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="wildlife" className="section-lazy bg-white py-2 sm:py-3">
      {/* Full-Bleed Widescreen Campaign: People Wearing Black & White Wildlife Sanctuary Tees & Hoodies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="group relative h-[64vh] min-h-[460px] w-full overflow-hidden bg-[#141414] sm:h-[74vh]"
      >
        <ResilientImage
          src={WILDLIFE_COLLECTION.bannerImage.src}
          srcSm={WILDLIFE_COLLECTION.bannerImage.srcSm}
          sizes="100vw"
          alt={WILDLIFE_COLLECTION.bannerImage.alt}
          focalPosition="center 22%"
          hoverZoom
          title={WILDLIFE_COLLECTION.headline}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/15"
        />

        <div className="absolute inset-x-0 bottom-0 p-7 sm:p-12 lg:p-16">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-[#8CE08F] uppercase">
              <BotanicalMark className="h-4 w-4" />
              <span>{WILDLIFE_COLLECTION.eyebrow}</span>
            </p>
            <h2
              className="mt-2 font-serif text-4xl font-light text-white sm:text-5xl lg:text-6xl"
              style={{ textWrap: 'balance' }}
            >
              {WILDLIFE_COLLECTION.headline}
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-white/90 sm:text-sm">
              {WILDLIFE_COLLECTION.subtitle}
            </p>
            <p className="mt-2 max-w-xl text-[11px] leading-relaxed text-white/75 sm:text-xs">
              {WILDLIFE_COLLECTION.sanctuaryEcoNote}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenSection('wildlife')}
                className="border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
              >
                Shop Wildlife Sanctuary Series
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Edge-to-Edge 3-Column Apparel Showcase — Strictly People Wearing Black or White Tees & Hoodies */}
      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
        {WILDLIFE_COLLECTION.guardians.map((guardian, idx) => {
          const hasAlternate = Boolean(guardian.alternateImage);
          const showingAlternate = hasAlternate && Boolean(alternateColorIds[guardian.id]);
          const activeMedia =
            showingAlternate && guardian.alternateImage
              ? guardian.alternateImage
              : guardian.primaryImage;
          const activeProductId =
            showingAlternate && guardian.alternateProductId
              ? guardian.alternateProductId
              : guardian.productId;

          return (
            <motion.article
              key={guardian.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.52, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-[3/4] min-h-[420px] w-full overflow-hidden bg-[#141414]"
            >
              <button
                type="button"
                onClick={() => onOpenProductById(activeProductId)}
                aria-label={`Inspect organic cotton garment featuring ${guardian.title}`}
                className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ResilientImage
                  src={activeMedia.src}
                  srcSm={activeMedia.srcSm}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  alt={activeMedia.alt}
                  focalPosition={activeMedia.focalPosition}
                  hoverZoom
                  title={guardian.title}
                />
              </button>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
              />

              {/* Toggle Between Black & White Silhouettes Worn on Models */}
              {hasAlternate && guardian.alternateToggleLabel && (
                <button
                  type="button"
                  onClick={() => toggleColorModel(guardian.id)}
                  className="absolute top-4 right-4 border border-white/30 bg-black/55 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-white uppercase backdrop-blur-xs transition-colors hover:border-white hover:bg-black/80"
                >
                  {showingAlternate
                    ? guardian.primaryToggleLabel
                    : guardian.alternateToggleLabel}
                </button>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#8CE08F] uppercase">
                  <BotanicalMark className="h-3.5 w-3.5" />
                  <span>{guardian.fabricLabel}</span>
                </p>
                <h3 className="mt-1 font-serif text-2xl font-light text-white sm:text-3xl">
                  {guardian.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-white/80">
                  {guardian.subtitle}
                </p>

                <button
                  type="button"
                  onClick={() => onOpenProductById(activeProductId)}
                  className="pointer-events-auto mt-3.5 inline-block border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
                >
                  Shop Black &amp; White Editions
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
