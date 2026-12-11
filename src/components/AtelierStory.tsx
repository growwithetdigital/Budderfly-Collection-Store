import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useRef } from 'react';
import {
  ATELIER_LOOKBOOK,
  BRAND_STORY,
  CRAFT_PILLARS,
  FOUNDER_PROFILE,
} from '../data/catalog';
import { MotionCard3D } from './MotionCard3D';
import { ResilientImage } from './ResilientImage';

interface AtelierStoryProps {
  onOpenProductById: (productId: string) => void;
  onOpenDiscover: () => void;
}

const MARQUEE_ITEMS = [
  'Made to Order via Printify & Printful',
  'Signature Tees $30',
  'Embroidered Dad Hats $35',
  'Embroidered Pique Polos $65',
  'Heavyweight Hoodies $75',
  'Spring / Summer & Fall / Winter',
  'Code Harvest20 for 20% Off',
  'Free Shipping Over $200',
];

export function AtelierStory({
  onOpenProductById,
  onOpenDiscover,
}: AtelierStoryProps) {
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
    <section
      id="atelier"
      className="section-lazy border-t border-black/10 bg-white"
    >
      {/* Part 1: Signature Horizontal Editorial Carousel with 3D Perspective Depth (<= 3°) */}
      <div className="border-b border-black/10 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="flex items-end justify-between gap-6">
            <h2
              className="font-serif text-2xl font-light tracking-[-0.01em] text-[#141414] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Spring / Summer verandas, Fall / Winter fleece, and made-to-order craft
            </h2>

            {/* Split < | > Editorial Carousel Controls */}
            <div
              className="inline-flex shrink-0 items-center border border-black/12 bg-[#F4F3EF]"
              aria-label="Scroll editorial looks"
            >
              <button
                type="button"
                onClick={() => scrollRail('prev')}
                aria-label="Previous lookbook card"
                className="flex h-9 w-9 items-center justify-center text-[#141414]/75 transition-colors hover:bg-black/5 hover:text-[#141414]"
              >
                <ChevronLeft className="h-4 w-4 stroke-[1.5]" />
              </button>
              <span className="h-4 w-px bg-black/15" aria-hidden="true" />
              <button
                type="button"
                onClick={() => scrollRail('next')}
                aria-label="Next lookbook card"
                className="flex h-9 w-9 items-center justify-center text-[#141414]/75 transition-colors hover:bg-black/5 hover:text-[#141414]"
              >
                <ChevronRight className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>
          </div>

          {/* 4-Card Lookbook Carousel (Zero Duplicated Models) */}
          <div
            ref={railRef}
            className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:gap-5 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0"
          >
            {ATELIER_LOOKBOOK.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="w-[82vw] shrink-0 snap-start sm:w-[46vw] lg:w-auto"
              >
                <MotionCard3D intensity={3}>
                  <div className="group relative aspect-[3/4] w-full overflow-hidden bg-[#141414] shadow-[0_14px_34px_-18px_rgba(0,0,0,0.3)]">
                    <button
                      type="button"
                      onClick={() => onOpenProductById(chapter.productId)}
                      aria-label={`Shop ${chapter.title}`}
                      className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102017]"
                    >
                      <ResilientImage
                        src={chapter.image.src}
                        srcSm={chapter.image.srcSm}
                        sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 24vw"
                        alt={chapter.image.alt}
                        focalPosition={chapter.image.focalPosition}
                        hoverZoom
                        title={chapter.title}
                      />
                    </button>

                    {/* Measured Gradient Scrim for Guaranteed 4.5:1 White Text Contrast */}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                      aria-hidden="true"
                    />

                    {/* Bottom-Left Editorial Lockup */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-7">
                      <p className="text-[10px] font-medium tracking-[0.2em] text-white/80 uppercase">
                        Budderfly Collection
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl leading-tight font-light text-white sm:text-[28px]">
                        {chapter.title.replace(/^\d+\.\s*/, '')}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80">
                        {chapter.caption}
                      </p>

                      <div className="pointer-events-auto mt-4 flex flex-wrap items-center gap-5">
                        <button
                          type="button"
                          onClick={() => onOpenProductById(chapter.productId)}
                          className="border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
                        >
                          Shop Now
                        </button>
                        <button
                          type="button"
                          onClick={onOpenDiscover}
                          className="border-b border-white/55 pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white/85 uppercase transition-colors hover:border-white hover:text-white"
                        >
                          Discover
                        </button>
                      </div>
                    </div>
                  </div>
                </MotionCard3D>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Part 2: Authentic Etsy Story, Craft Pillars & Founder Eric Thomas Spotlight */}
      <div className="bg-[#F7F6F2] pt-16 sm:pt-24">
        <div className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-10 sm:pb-20">
          {/* Our Story Split */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-7">
              <p className="text-[10px] font-medium tracking-[0.22em] text-[#9A7B3E] uppercase">
                {BRAND_STORY.eyebrow}
              </p>
              <h2
                className="mt-3 font-serif text-3xl font-light tracking-[-0.01em] text-[#141414] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {BRAND_STORY.headline}
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[15px] leading-relaxed text-[#141414]/80">
                {BRAND_STORY.paragraphs[0]}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#141414]/75">
                {BRAND_STORY.paragraphs[1]}
              </p>
            </div>
          </motion.div>

          {/* Animated Horizontal Hairline Botanical Trace Divider */}
          <div className="my-2 w-full overflow-hidden" aria-hidden="true">
            <svg viewBox="0 0 1200 12" fill="none" className="h-3 w-full">
              <line x1="0" y1="6" x2="1200" y2="6" stroke="rgba(20,20,20,0.1)" strokeWidth="1" />
              <motion.line
                x1="0"
                y1="6"
                x2="1200"
                y2="6"
                stroke="#9A7B3E"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
          </div>

          {/* Craft & Production 3-Column Strip */}
          <div className="grid grid-cols-1 gap-8 border-b border-black/10 py-10 md:grid-cols-3 lg:gap-12">
            {CRAFT_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2"
              >
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9A7B3E] uppercase">
                  {pillar.index} · {pillar.title}
                </p>
                <p className="text-sm leading-relaxed text-[#141414]/75">{pillar.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Owner & Founder Editorial Feature */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid grid-cols-1 items-center gap-8 bg-[#102017] p-6 text-white sm:p-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-3">
              <MotionCard3D intensity={3}>
                <div className="mx-auto aspect-[3/4] max-w-[240px] overflow-hidden border border-[#C5A567]/35 bg-[#0A140F] lg:mx-0">
                  <ResilientImage
                    src={FOUNDER_PROFILE.image.src}
                    srcSm={FOUNDER_PROFILE.image.srcSm}
                    sizes="(max-width: 1024px) 240px, 22vw"
                    alt={FOUNDER_PROFILE.image.alt}
                    focalPosition={FOUNDER_PROFILE.image.focalPosition}
                    title={FOUNDER_PROFILE.name}
                  />
                </div>
              </MotionCard3D>
            </div>

            <div className="lg:col-span-9">
              <p className="text-[10px] font-medium tracking-[0.22em] text-[#C5A567] uppercase">
                Founder &amp; Owner
              </p>
              <blockquote
                className="mt-4 font-serif text-2xl leading-[1.34] font-light italic text-white sm:text-3xl lg:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
              </blockquote>

              <div className="mt-7 flex flex-col justify-between gap-5 border-t border-white/15 pt-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-serif text-xl font-normal text-white">
                    {FOUNDER_PROFILE.name}
                  </p>
                  <p className="text-[11px] tracking-[0.16em] text-[#C5A567] uppercase">
                    {FOUNDER_PROFILE.role} · Budderfly Collection
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenDiscover}
                  className="inline-flex w-fit items-center gap-2 border-b border-white pb-1 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
                >
                  <span>Read Full Story &amp; Partnerships</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Slow Editorial Brand Standards Marquee */}
        <div
          aria-label="Budderfly Collection Craft Standards"
          className="overflow-hidden border-t border-black/10 bg-white py-3.5"
        >
          <div className="animate-bc-marquee flex items-center whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-6 px-4 text-[10px] font-medium tracking-[0.2em] text-[#141414]/65 uppercase"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="text-[#9A7B3E]">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
