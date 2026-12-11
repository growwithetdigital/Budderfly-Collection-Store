import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { STORE_BANNER_MEDIA } from '../data/catalog';

interface HeroCampaignProps {
  onExploreCollection: () => void;
  onOpenFeaturedProduct: (productId: string) => void;
  onOpenDiscover: () => void;
  onOpenQuiz: () => void;
}

const HEADLINE_LINES = [
  'Homegrown Couture,',
  'Tailored Across Every Season',
];

export function HeroCampaign({
  onExploreCollection,
  onOpenFeaturedProduct,
  onOpenDiscover,
  onOpenQuiz,
}: HeroCampaignProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const plateY = useTransform(scrollYProgress, [0, 1], ['0%', '5%']);

  return (
    <section ref={heroRef} id="top" className="border-b border-black/10 bg-white">
      {/* Full-Bleed Showroom Hero Plate — True 1584:672 Ratio (Zero Cropping) */}
      <div className="overflow-hidden border-b border-black/8 bg-[#EFECE5]">
        <div className="mx-auto max-w-[1440px]">
          <motion.div
            initial={{ opacity: 0.94, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: plateY }}
            className="relative aspect-[1584/672] w-full overflow-hidden will-change-transform"
          >
            <img
              src={STORE_BANNER_MEDIA.srcSm}
              srcSet={`${STORE_BANNER_MEDIA.srcSm} 792w, ${STORE_BANNER_MEDIA.src} 1584w`}
              sizes="(max-width: 1440px) 100vw, 1440px"
              alt={STORE_BANNER_MEDIA.alt}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </div>
      </div>

      {/* Compact Mobile-Only Quick Switch Strip */}
      <div className="border-b border-black/8 bg-white px-4 py-2.5 lg:hidden">
        <div className="flex items-center justify-between gap-3 text-[11px] font-medium tracking-[0.13em] text-[#141414]/80 uppercase">
          <button
            type="button"
            onClick={onExploreCollection}
            className="border-b border-[#141414] pb-0.5 text-[#141414]"
          >
            Launch Harvest
          </button>
          <button
            type="button"
            onClick={() => onOpenFeaturedProduct('plant-manager-tee')}
            className="transition-colors hover:text-[#141414]"
          >
            Plant Manager
          </button>
          <button
            type="button"
            onClick={onOpenQuiz}
            className="font-semibold text-[#1B4332] transition-colors hover:text-[#141414]"
          >
            Style Quiz
          </button>
          <button
            type="button"
            onClick={onOpenDiscover}
            className="font-semibold text-[#9A7B3E] transition-colors hover:text-[#141414]"
          >
            Discover
          </button>
        </div>
      </div>

      {/* Centered Editorial Campaign Lockup with Masked Line-by-Line Reveal & Botanical SVG Trace */}
      <div className="bg-[#102017] px-4 py-8 text-center text-white sm:px-10 sm:py-11">
        <div className="mx-auto max-w-3xl">
          {/* Drawn Butterfly & Botanical Hairline Crest */}
          <div className="mb-3 flex items-center justify-center gap-3">
            <svg
              viewBox="0 0 64 24"
              fill="none"
              aria-hidden="true"
              className="h-5 w-14 text-[#C5A567]"
            >
              <motion.path
                d="M32 12C26 4 14 2 8 7C4 11 10 17 20 15C25 14 29 13 32 12ZM32 12C38 4 50 2 56 7C60 11 54 17 44 15C39 14 35 13 32 12Z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M32 4V21"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
          </div>

          <p className="text-[10px] font-medium tracking-[0.26em] text-[#C5A567] uppercase">
            Launch Harvest · Est. 2020
          </p>

          <h1
            className="mt-2.5 font-serif text-3xl leading-[1.08] font-light tracking-[-0.01em] text-white sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {HEADLINE_LINES.map((line, idx) => (
              <span key={line} className="block overflow-hidden pb-0.5">
                <motion.span
                  className="block"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.08 * idx,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-3 max-w-xl text-xs leading-relaxed tracking-[0.04em] text-white/75 sm:text-sm"
          >
            Spring / Summer organic cotton tees ($30), embroidered hats ($35) &amp; pique polos ($65)
            alongside Fall / Winter heavyweight fleece hoodies ($75) crafted to order.
          </motion.p>

          {/* Signature Minimalist Underlined Links & Quiet Concierge Trigger */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
          >
            <button
              type="button"
              onClick={onExploreCollection}
              className="border-b border-white pb-1 text-[11px] font-medium tracking-[0.2em] text-white uppercase transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Shop Launch Harvest
            </button>
            <button
              type="button"
              onClick={onOpenQuiz}
              className="border-b border-[#C5A567]/80 pb-1 text-[11px] font-medium tracking-[0.2em] text-[#E3CA94] uppercase transition-colors duration-200 hover:border-[#E3CA94] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Style &amp; Gift Quiz
            </button>
            <button
              type="button"
              onClick={onOpenDiscover}
              className="border-b border-white/55 pb-1 text-[11px] font-medium tracking-[0.2em] text-white/85 uppercase transition-colors duration-200 hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Discover
            </button>
          </motion.div>

          <p className="mt-4 text-xs tracking-[0.03em] text-white/65">
            Enter code <strong className="font-medium text-white">Harvest20</strong> for 20% off ·
            Free Shipping over $200
          </p>
        </div>
      </div>
    </section>
  );
}
