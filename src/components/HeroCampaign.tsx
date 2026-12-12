import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { HERO_CAMPAIGN_MEDIA } from '../data/catalog';
import { CategoryFilter } from '../types/store';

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
      {/* Responsive Frame: Full 16:9 Uncropped Campaign Scene on Mobile, Full-Bleed Atmospheric Plate on Desktop */}
      <div className="relative w-full overflow-hidden md:h-[80vh] md:min-h-[540px] lg:h-[88vh]">
        <motion.div
          initial={{ opacity: 0.94, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: plateY }}
          className="aspect-[16/9] w-full will-change-transform md:aspect-auto md:h-full"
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
            className="h-full w-full object-cover object-center md:object-[center_26%]"
          />
        </motion.div>

        {/* Measured Gradient Scrim for Seamless Editorial Transition */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#102017] via-[#102017]/60 to-transparent md:inset-0 md:h-full md:bg-gradient-to-t md:from-black/75 md:via-black/20 md:to-transparent"
        />
      </div>

      {/* Bottom-Centered Editorial Lockup: Below 16:9 Frame on Mobile so Zero Models Are Cropped, Overlaid on Desktop */}
      <div className="relative bg-[#102017] px-4 pt-3 pb-7 text-center text-white md:pointer-events-none md:absolute md:inset-x-0 md:bottom-0 md:bg-transparent md:px-10 md:pt-0 md:pb-12">
        <div className="mx-auto max-w-4xl md:pointer-events-auto">
          <p className="text-[10px] font-medium tracking-[0.24em] text-white/90 uppercase">
            Budderfly Collection · Launch Harvest
          </p>

          <h1
            className="mt-1.5 font-serif text-3xl leading-[1.06] font-light tracking-[-0.01em] text-white sm:mt-2 sm:text-5xl lg:text-[68px]"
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

          {/* Understated White Underlined Section Links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 sm:mt-5 sm:gap-x-8"
          >
            <button
              type="button"
              onClick={() => onOpenSection('all')}
              className="min-h-[34px] whitespace-nowrap border-b border-white pb-0.5 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Shop All
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('tees')}
              className="min-h-[34px] whitespace-nowrap border-b border-white/75 pb-0.5 text-[11px] font-medium tracking-[0.18em] text-white/95 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Tees
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('polos-hats')}
              className="min-h-[34px] whitespace-nowrap border-b border-white/75 pb-0.5 text-[11px] font-medium tracking-[0.18em] text-white/95 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Polos &amp; Hats
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('fleece')}
              className="min-h-[34px] whitespace-nowrap border-b border-white/75 pb-0.5 text-[11px] font-medium tracking-[0.18em] text-white/95 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Hoodies
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('wildlife')}
              className="min-h-[34px] whitespace-nowrap border-b border-white/75 pb-0.5 text-[11px] font-medium tracking-[0.18em] text-white/95 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Wildlife
            </button>
            <button
              type="button"
              onClick={onOpenElephantWorld}
              className="min-h-[34px] whitespace-nowrap border-b border-[#C5A567]/85 pb-0.5 text-[11px] font-medium tracking-[0.18em] text-[#E9D19C] uppercase transition-colors hover:border-[#E9D19C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Elephant World
            </button>
            <button
              type="button"
              onClick={onOpenDiscover}
              className="min-h-[34px] whitespace-nowrap border-b border-white/55 pb-0.5 text-[11px] font-medium tracking-[0.18em] text-white/85 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Discover
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
