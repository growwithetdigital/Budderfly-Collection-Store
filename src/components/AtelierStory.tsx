import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ATELIER_LOOKBOOK,
  BRAND_STORY,
  CRAFT_PILLARS,
  FOUNDER_PROFILE,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface AtelierStoryProps {
  onOpenProductById: (productId: string) => void;
  onOpenDiscover: () => void;
}

export function AtelierStory({
  onOpenProductById,
  onOpenDiscover,
}: AtelierStoryProps) {
  return (
    <section
      id="atelier"
      className="section-lazy border-t border-[#14281D]/12 bg-[#EFECE5]/65 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-10">
        {/* Editorial Introduction — Authentic Etsy Brand Story */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#14281D]/12 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.16em] text-[#9A7B3E] uppercase">
              {BRAND_STORY.eyebrow}
            </p>
            <h2
              className="mt-3 font-serif text-3xl font-medium tracking-[-0.01em] text-[#14281D] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              {BRAND_STORY.headline}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-[#141414]/78">
              {BRAND_STORY.paragraphs[0]}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#141414]/75">
              {BRAND_STORY.paragraphs[1]}
            </p>
          </div>
        </div>

        {/* Craft & Production 3-Column Strip */}
        <div className="grid grid-cols-1 gap-6 border-b border-[#14281D]/12 py-10 md:grid-cols-3 lg:gap-10">
          {CRAFT_PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.15em] text-[#9A7B3E] uppercase">
                {pillar.index} · {pillar.title}
              </p>
              <p className="text-sm leading-relaxed text-[#141414]/75">{pillar.description}</p>
            </div>
          ))}
        </div>

        {/* Owner & Founder Editorial Feature */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 border border-[#14281D]/12 bg-[#14281D] p-6 text-[#FAF8F4] sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <div className="mx-auto aspect-[3/4] max-w-[240px] overflow-hidden border border-[#C5A567]/35 bg-[#0F1F16] lg:mx-0">
              <ResilientImage
                src={FOUNDER_PROFILE.image.src}
                srcSm={FOUNDER_PROFILE.image.srcSm}
                sizes="(max-width: 1024px) 240px, 22vw"
                alt={FOUNDER_PROFILE.image.alt}
                focalPosition={FOUNDER_PROFILE.image.focalPosition}
                title={FOUNDER_PROFILE.name}
              />
            </div>
          </div>

          <div className="lg:col-span-9">
            <p className="text-xs font-medium tracking-[0.18em] text-[#C5A567] uppercase">
              Founder &amp; Owner
            </p>
            <blockquote
              className="mt-4 font-serif text-2xl leading-[1.35] font-normal italic text-[#FAF8F4] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
            </blockquote>

            <div className="mt-6 flex flex-col justify-between gap-5 border-t border-[#FAF8F4]/15 pt-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-serif text-xl font-medium text-white">{FOUNDER_PROFILE.name}</p>
                <p className="text-xs tracking-[0.14em] text-[#C5A567] uppercase">
                  {FOUNDER_PROFILE.role} · Budderfly Collection
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenDiscover}
                className="inline-flex min-h-[42px] w-fit items-center gap-2 bg-[#FAF8F4] px-5 py-2.5 text-xs font-semibold tracking-[0.13em] text-[#14281D] uppercase transition-colors hover:bg-[#EFECE5]"
              >
                <span>Open Discover Journal</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 4-Column Lookbook Chapters (Zero Duplicated Models) */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {ATELIER_LOOKBOOK.map((chapter) => (
            <article key={chapter.id} className="group flex flex-col justify-between">
              <div>
                <button
                  type="button"
                  onClick={() => onOpenProductById(chapter.productId)}
                  className="block aspect-[3/4] w-full overflow-hidden bg-[#E5E0D5] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14281D]"
                >
                  <ResilientImage
                    src={chapter.image.src}
                    srcSm={chapter.image.srcSm}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                    alt={chapter.image.alt}
                    focalPosition={chapter.image.focalPosition}
                    hoverZoom
                    title={chapter.title}
                  />
                </button>

                <h3 className="mt-4 font-serif text-xl font-medium text-[#14281D]">
                  {chapter.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#141414]/70">
                  {chapter.caption}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenProductById(chapter.productId)}
                className="mt-4 inline-flex w-fit items-center gap-1.5 border-b border-[#14281D]/35 pb-0.5 text-xs font-medium tracking-[0.12em] text-[#14281D] uppercase transition-colors hover:border-[#14281D]"
              >
                <span>Shop This Look</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
