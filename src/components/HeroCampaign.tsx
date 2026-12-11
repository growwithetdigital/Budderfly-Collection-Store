import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { HERO_CAMPAIGN_MEDIA } from '../data/catalog';
import { CategoryFilter } from '../types/store';
import { BotanicalMark } from './BotanicalMark';

interface HeroCampaignProps {
  onOpenSection: (category: CategoryFilter) => void;
  onOpenElephantWorld: () => void;
  onOpenDiscover: () => void;
}

export function HeroCampaign({
  onOpenSection,
  onOpenElephantWorld,
  onOpenDiscover,
}: HeroCampaignProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const plateY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  return (
    <section ref={heroRef} id="top" className="relative overflow-hidden bg-[#102017]">
      {/* Full-Bleed Campaign Hero Photograph */}
      <div className="relative h-[74vh] min-h-[500px] w-full overflow-hidden sm:h-[82vh] lg:h-[88vh]">
        <motion.div
          initial={{ opacity: 0.94, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: plateY }}
          className="h-full w-full will-change-transform"
        >
          <img
            src={HERO_CAMPAIGN_MEDIA.srcSm}
            srcSet={`${HERO_CAMPAIGN_MEDIA.srcSm} 800w, ${HERO_CAMPAIGN_MEDIA.src} 1600w`}
            sizes="100vw"
            alt={HERO_CAMPAIGN_MEDIA.alt}
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover object-[center_28%]"
          />
        </motion.div>

        {/* Measured Gradient Scrim for White Typography Legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/15"
        />

        {/* Overlaid Ralph Lauren-Style Bottom-Centered Lockup with Exact Budderfly Logo */}
        <div className="absolute inset-x-0 bottom-0 px-4 pb-8 text-center text-white sm:px-10 sm:pb-12">
          <div className="mx-auto max-w-4xl">
            <div className="mb-2 flex justify-center">
              <BotanicalMark
                animated
                className="h-8 w-8 text-[#7AD680] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
              />
            </div>

            <p className="text-[10px] font-medium tracking-[0.26em] text-white/90 uppercase">
              Budderfly Collection · Launch Harvest
            </p>

            <h1
              className="mt-2 font-serif text-4xl leading-[1.04] font-light tracking-[-0.01em] text-white sm:text-6xl lg:text-[68px]"
              style={{ textWrap: 'balance' }}
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                >
                  Homegrown Couture
                </motion.span>
              </span>
            </h1>

            {/* Understated White Underlined Section Links (Zero Prices Displayed) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 sm:gap-x-8"
            >
              <button
                type="button"
                onClick={() => onOpenSection('all')}
                className="whitespace-nowrap border-b border-white pb-1 text-[11px] font-medium tracking-[0.2em] text-white uppercase transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Shop All
              </button>
              <button
                type="button"
                onClick={() => onOpenSection('tees')}
                className="whitespace-nowrap border-b border-white/75 pb-1 text-[11px] font-medium tracking-[0.2em] text-white/95 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Tees
              </button>
              <button
                type="button"
                onClick={() => onOpenSection('polos-hats')}
                className="whitespace-nowrap border-b border-white/75 pb-1 text-[11px] font-medium tracking-[0.2em] text-white/95 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Polos &amp; Hats
              </button>
              <button
                type="button"
                onClick={() => onOpenSection('fleece')}
                className="whitespace-nowrap border-b border-white/75 pb-1 text-[11px] font-medium tracking-[0.2em] text-white/95 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Hoodies
              </button>
              <button
                type="button"
                onClick={() => onOpenSection('wildlife')}
                className="whitespace-nowrap border-b border-white/75 pb-1 text-[11px] font-medium tracking-[0.2em] text-white/95 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Wildlife
              </button>
              <button
                type="button"
                onClick={onOpenElephantWorld}
                className="whitespace-nowrap border-b border-[#C5A567]/85 pb-1 text-[11px] font-medium tracking-[0.2em] text-[#E9D19C] uppercase transition-colors hover:border-[#E9D19C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Elephant World
              </button>
              <button
                type="button"
                onClick={onOpenDiscover}
                className="whitespace-nowrap border-b border-white/55 pb-1 text-[11px] font-medium tracking-[0.2em] text-white/85 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Discover
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
