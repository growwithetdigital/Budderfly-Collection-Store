import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useRef } from 'react';
import { SEASONAL_CAROUSEL } from '../data/catalog';
import { CategoryFilter, SeasonFilter } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface SeasonalCarouselSectionProps {
  onSelectCollection: (category: CategoryFilter, season?: SeasonFilter) => void;
}

export function SeasonalCarouselSection({
  onSelectCollection,
}: SeasonalCarouselSectionProps) {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (direction: 'prev' | 'next') => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.max(320, Math.round(rail.clientWidth * 0.65));
    rail.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section className="bg-white pt-10 pb-8 sm:pt-14 sm:pb-12">
      {/* Ralph Lauren Header Strip: Serif Prompt Left + < | > Boxed Controls Right */}
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-10">
        <h2
          className="font-serif text-xl font-normal tracking-[-0.01em] text-[#141414] sm:text-2xl"
          style={{ textWrap: 'balance' }}
        >
          Explore seasonal collections, iconic accessories, and more
        </h2>

        <div
          className="inline-flex shrink-0 items-center border border-black/15 bg-[#EFECE6]"
          aria-label="Scroll seasonal collections"
        >
          <button
            type="button"
            onClick={() => scrollRail('prev')}
            aria-label="Previous seasonal collection"
            className="flex h-8 w-8 items-center justify-center text-[#141414]/75 transition-colors hover:bg-black/5 hover:text-[#141414]"
          >
            <ChevronLeft className="h-3.5 w-3.5 stroke-[1.6]" />
          </button>
          <span className="h-4 w-px bg-black/15" aria-hidden="true" />
          <button
            type="button"
            onClick={() => scrollRail('next')}
            aria-label="Next seasonal collection"
            className="flex h-8 w-8 items-center justify-center text-[#141414]/75 transition-colors hover:bg-black/5 hover:text-[#141414]"
          >
            <ChevronRight className="h-3.5 w-3.5 stroke-[1.6]" />
          </button>
        </div>
      </div>

      {/* Edge-to-Edge Full-Height Campaign Strip (Zero Prices Displayed) */}
      <div
        ref={railRef}
        className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 sm:px-10 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible"
      >
        {SEASONAL_CAROUSEL.map((tile, idx) => (
          <motion.article
            key={tile.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="group relative aspect-[3/4] w-[80vw] shrink-0 snap-start overflow-hidden bg-[#141414] sm:w-[44vw] lg:w-auto"
          >
            <button
              type="button"
              onClick={() => onSelectCollection(tile.category, tile.season)}
              aria-label={`Open ${tile.title}`}
              className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102017]"
            >
              <ResilientImage
                src={tile.image.src}
                srcSm={tile.image.srcSm}
                sizes="(max-width: 640px) 80vw, (max-width: 1024px) 44vw, 24vw"
                alt={tile.image.alt}
                focalPosition={tile.image.focalPosition}
                hoverZoom
                title={tile.title}
              />
            </button>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-7">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-white/85 uppercase">
                {tile.kicker}
              </p>
              <h3 className="mt-1 font-serif text-2xl leading-tight font-light text-white sm:text-[26px]">
                {tile.title}
              </h3>

              <button
                type="button"
                onClick={() => onSelectCollection(tile.category, tile.season)}
                className="pointer-events-auto mt-3 inline-block border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
              >
                {tile.cta}
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
