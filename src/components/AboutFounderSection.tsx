import { motion } from 'motion/react';
import { BRAND_STORY, CRAFT_PILLARS, FOUNDER_PROFILE } from '../data/catalog';
import type { CategoryFilter } from '../types/store';
import { BotanicalMark } from './BotanicalMark';
import { ResilientImage } from './ResilientImage';

interface AboutFounderSectionProps {
  onOpenSection: (cat: CategoryFilter) => void;
  onOpenFaq: () => void;
}

export function AboutFounderSection({
  onOpenSection,
  onOpenFaq,
}: AboutFounderSectionProps) {
  return (
    <section
      id="about-us"
      aria-labelledby="about-us-heading"
      className="section-lazy border-t border-[#102017]/10 bg-[#FAF8F4] text-[#141414]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
        {/* Top Row: About Us Story + Note from Founder & CEO */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Brand Story */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2.5">
              <BotanicalMark className="h-4 w-3.5 text-[#102017]" />
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#102017] uppercase">
                About Us · {BRAND_STORY.eyebrow}
              </p>
            </div>

            <h2
              id="about-us-heading"
              className="mt-4 font-serif text-3xl leading-[1.12] font-light text-[#102017] sm:text-4xl lg:text-[42px]"
            >
              {BRAND_STORY.headline}
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.72] text-[#2B2B27]">
              {BRAND_STORY.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === BRAND_STORY.paragraphs.length - 1
                      ? 'border-l-2 border-[#C5A567] pl-4 font-serif text-[18px] leading-relaxed italic text-[#102017]'
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenSection('all')}
                className="min-h-[40px] cursor-pointer border-b border-[#102017] pb-0.5 text-[10.5px] font-medium tracking-[0.18em] text-[#102017] uppercase transition-opacity hover:opacity-70"
              >
                Browse the Collection
              </button>
              <button
                type="button"
                onClick={onOpenFaq}
                className="min-h-[40px] cursor-pointer border-b border-[#C5A567] pb-0.5 text-[10.5px] font-medium tracking-[0.18em] text-[#102017]/85 uppercase transition-opacity hover:opacity-70"
              >
                How Ordering Works
              </button>
            </div>
          </motion.div>

          {/* Right: A Note from the Founder & CEO */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="border border-[#102017]/15 bg-white p-6 sm:p-8 lg:col-span-6"
          >
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#9B7B3F] uppercase">
              A Note from the Founder &amp; CEO
            </p>

            <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="flex shrink-0 flex-col items-center gap-5 sm:w-40">
                <div className="aspect-[4/5] w-36 overflow-hidden bg-[#EFEDE8] sm:w-40">
                  <ResilientImage
                    src={FOUNDER_PROFILE.image.src}
                    srcSm={FOUNDER_PROFILE.image.srcSm}
                    sizes="(max-width: 640px) 144px, 160px"
                    alt={FOUNDER_PROFILE.image.alt}
                    focalPosition={FOUNDER_PROFILE.image.focalPosition}
                    className="h-full w-full"
                    title={FOUNDER_PROFILE.name}
                  />
                </div>

                <img
                  src="/src/assets/images/budderfly_noble_seal_hc_1798381146190.jpg"
                  alt="Budderfly Collection noble crest seal featuring the five-leaf butterfly emblem inside a deep forest green shield framed by gold laurel branches, coronet, and Homegrown Couture scroll"
                  width={160}
                  height={160}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-auto w-36 object-contain mix-blend-multiply select-none sm:w-40"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-4">
                <blockquote className="font-serif text-[20px] leading-[1.35] font-light italic text-[#102017] sm:text-[22px]">
                  &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
                </blockquote>

                <div className="space-y-3 text-[13.5px] leading-[1.68] text-[#3B3B36]">
                  {FOUNDER_PROFILE.noteParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="border-t border-[#102017]/12 pt-4">
                  <p className="font-serif text-[17px] text-[#102017]">{FOUNDER_PROFILE.name}</p>
                  <p className="text-[10.5px] font-medium tracking-[0.16em] text-[#6E6A5F] uppercase">
                    {FOUNDER_PROFILE.role} · Budderfly Collection
                  </p>
                </div>
              </div>
            </div>
          </motion.article>
        </div>

        {/* Bottom Row: Three Honest Craft Pillars */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#102017]/15 pt-10 md:grid-cols-3 md:gap-0">
          {CRAFT_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.index}
              className={
                idx === 0
                  ? 'md:pr-8'
                  : idx === 1
                    ? 'md:border-l md:border-[#102017]/15 md:px-8'
                    : 'md:border-l md:border-[#102017]/15 md:pl-8'
              }
            >
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#9B7B3F] uppercase">
                {pillar.index}
              </p>
              <h3 className="mt-2 font-serif text-[22px] font-light text-[#102017]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#45453F]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
