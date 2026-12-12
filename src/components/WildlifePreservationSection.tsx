import { motion } from 'motion/react';
import { WILDLIFE_COLLECTION } from '../data/catalog';
import { CategoryFilter } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface WildlifePreservationSectionProps {
  onOpenSection: (category: CategoryFilter) => void;
}

export function WildlifePreservationSection({
  onOpenSection,
}: WildlifePreservationSectionProps) {
  return (
    <section id="wildlife" className="section-lazy bg-white py-2 sm:py-3">
      {/* Full-Bleed Sanctuary Banner: Sole Entry Point into All Sanctuary Animal Garments */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="group relative h-[64vh] min-h-[460px] w-full overflow-hidden bg-[#141414] sm:h-[74vh]"
      >
        <button
          type="button"
          onClick={() => onOpenSection('wildlife')}
          aria-label="Enter The Wildlife Sanctuary Series to explore African Elephant, Black Panther, and Chimpanzee designs"
          className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ResilientImage
            src={WILDLIFE_COLLECTION.bannerImage.src}
            srcSm={WILDLIFE_COLLECTION.bannerImage.srcSm}
            sizes="100vw"
            alt={WILDLIFE_COLLECTION.bannerImage.alt}
            focalPosition="center center"
            hoverZoom
            title={WILDLIFE_COLLECTION.headline}
          />
        </button>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-7 sm:p-12 lg:p-16">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8CE08F] uppercase">
              {WILDLIFE_COLLECTION.eyebrow}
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

            <div className="pointer-events-auto mt-5 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenSection('wildlife')}
                className="border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
              >
                Explore Sanctuary Animal Designs
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
