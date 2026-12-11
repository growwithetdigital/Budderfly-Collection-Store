import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { BUTTERFLY_SERIES } from '../data/catalog';
import { BotanicalMark } from './BotanicalMark';
import { MotionCard3D } from './MotionCard3D';
import { ResilientImage } from './ResilientImage';

interface ButterflySeriesSectionProps {
  onOpenProductById: (productId: string) => void;
  onExploreSeries: () => void;
}

export function ButterflySeriesSection({
  onOpenProductById,
  onExploreSeries,
}: ButterflySeriesSectionProps) {
  const [activeChapter, setActiveChapter] = useState(0);

  return (
    <section
      id="butterfly-series"
      className="section-lazy border-b border-black/10 bg-[#F7F6F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Plate — Heritage Butterfly Character */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <MotionCard3D intensity={3}>
              <div className="border border-black/12 bg-white p-3 shadow-[0_18px_40px_-24px_rgba(16,32,23,0.3)] sm:p-4">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#EFECE5]">
                  <ResilientImage
                    src={BUTTERFLY_SERIES.artwork.src}
                    srcSm={BUTTERFLY_SERIES.artwork.srcSm}
                    sizes="(max-width: 1024px) 92vw, 38vw"
                    alt={BUTTERFLY_SERIES.artwork.alt}
                    focalPosition={BUTTERFLY_SERIES.artwork.focalPosition}
                    hoverZoom
                    title={BUTTERFLY_SERIES.eyebrow}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1 text-[10px] font-medium tracking-[0.16em] text-[#141414]/65 uppercase">
                  <span>{BUTTERFLY_SERIES.eyebrow}</span>
                  <span>Archival Crest</span>
                </div>
              </div>
            </MotionCard3D>
          </div>

          {/* Right Narrative Column — Seasonal Chapters Connected by Animated Botanical Trace */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.22em] text-[#9A7B3E] uppercase">
                <BotanicalMark className="h-3.5 w-3.5 text-[#1B4332]" />
                <span>{BUTTERFLY_SERIES.eyebrow}</span>
              </p>

              <h2
                className="mt-3 font-serif text-3xl leading-[1.1] font-light tracking-[-0.01em] text-[#141414] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {BUTTERFLY_SERIES.headline}
              </h2>

              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#141414]/75">
                {BUTTERFLY_SERIES.intro}
              </p>
            </motion.div>

            {/* Vertical Hairline SVG Trace + Chapters */}
            <div className="relative mt-10 pl-7 sm:pl-9">
              <svg
                aria-hidden="true"
                viewBox="0 0 2 300"
                preserveAspectRatio="none"
                className="pointer-events-none absolute top-2 bottom-2 left-1.5 w-[2px]"
              >
                <line
                  x1="1"
                  y1="0"
                  x2="1"
                  y2="300"
                  stroke="rgba(16,32,23,0.14)"
                  strokeWidth="1.5"
                />
                <motion.line
                  x1="1"
                  y1="0"
                  x2="1"
                  y2="300"
                  stroke="#9A7B3E"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>

              <div className="space-y-7">
                {BUTTERFLY_SERIES.chapters.map((chapter, idx) => {
                  const isHighlighted = activeChapter === idx;
                  return (
                    <motion.div
                      key={chapter.index}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      onViewportEnter={() => setActiveChapter(idx)}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onMouseEnter={() => setActiveChapter(idx)}
                      className={`border-b border-black/10 pb-6 transition-colors duration-300 ${
                        isHighlighted ? 'opacity-100' : 'opacity-80'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-[#9A7B3E] uppercase">
                          {chapter.index} · {chapter.season}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenProductById(chapter.productId)}
                          className="inline-flex items-center gap-1.5 border-b border-[#141414]/45 pb-0.5 text-[10px] font-medium tracking-[0.16em] text-[#141414] uppercase transition-colors hover:border-[#102017] hover:text-[#102017]"
                        >
                          <span>Inspect Featured Garment</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <h3 className="mt-2 font-serif text-2xl font-normal text-[#141414] sm:text-3xl">
                        {chapter.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#141414]/75">
                        {chapter.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onExploreSeries}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#102017] px-7 py-3 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#1B3527] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102017]"
                >
                  <span>Shop Polos &amp; Hats ($35–$65)</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
