import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ATELIER_LOOKBOOK,
  BRAND_STORY,
  CRAFT_PILLARS,
  FOUNDER_PROFILE,
  STORE_BANNER_MEDIA,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface DiscoverViewProps {
  onReturnToShop: () => void;
  onOpenProductById: (productId: string) => void;
}

export function DiscoverView({
  onReturnToShop,
  onOpenProductById,
}: DiscoverViewProps) {
  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="bg-[#FAF8F4] text-[#141414]">
      {/* Top Editorial Sub-Navigation Strip (Non-Sticky for Clean Viewport) */}
      <div className="border-b border-[#14281D]/12 bg-[#EFECE5]/75">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-10">
          <button
            type="button"
            onClick={onReturnToShop}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#14281D] uppercase transition-colors hover:text-[#9A7B3E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Launch Harvest Shop</span>
          </button>

          <nav
            aria-label="Discover Chapters"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium tracking-[0.13em] text-[#14281D]/75 uppercase"
          >
            <button
              type="button"
              onClick={() => scrollToChapter('discover-story')}
              className="transition-colors hover:text-[#14281D]"
            >
              01 · Our Story
            </button>
            <button
              type="button"
              onClick={() => scrollToChapter('discover-craft')}
              className="transition-colors hover:text-[#14281D]"
            >
              02 · Craft &amp; Production
            </button>
            <button
              type="button"
              onClick={() => scrollToChapter('discover-founder')}
              className="transition-colors hover:text-[#14281D]"
            >
              03 · Founder&apos;s Note
            </button>
            <button
              type="button"
              onClick={() => scrollToChapter('discover-lookbook')}
              className="transition-colors hover:text-[#14281D]"
            >
              04 · Lookbook
            </button>
          </nav>
        </div>
      </div>

      {/* Masthead Spread */}
      <header className="border-b border-[#14281D]/12 bg-[#FAF8F4] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-10">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.2em] text-[#9A7B3E] uppercase">
                World of Budderfly Collection · Discover
              </p>
              <h1
                className="mt-4 font-serif text-4xl leading-[1.06] font-medium tracking-[-0.015em] text-[#14281D] sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                {BRAND_STORY.headline}
              </h1>
            </div>

            <div className="border-l border-[#14281D]/15 pl-6 lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#14281D] uppercase">
                Atelier Journal · Issue No. 01
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#141414]/75">
                Inside the craft philosophy, made-to-order discipline, and founder vision guiding
                every Budderfly Collection release.
              </p>
              <button
                type="button"
                onClick={onReturnToShop}
                className="mt-5 inline-flex items-center gap-2 border-b border-[#14281D] pb-1 text-xs font-semibold tracking-[0.14em] text-[#14281D] uppercase transition-colors hover:border-[#9A7B3E] hover:text-[#9A7B3E]"
              >
                <span>Shop Launch Harvest</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Framed Heritage Banner Plate */}
          <div className="mt-12 border border-[#14281D]/12 bg-[#EFECE5]">
            <div className="aspect-[4/1] w-full overflow-hidden sm:aspect-[4.6/1]">
              <img
                src={STORE_BANNER_MEDIA.srcSm}
                srcSet={`${STORE_BANNER_MEDIA.srcSm} 768w, ${STORE_BANNER_MEDIA.src} 1361w`}
                sizes="100vw"
                alt={STORE_BANNER_MEDIA.alt}
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Chapter 01 — Our Story */}
      <section
        id="discover-story"
        className="border-b border-[#14281D]/12 bg-[#FAF8F4] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-serif text-4xl font-light text-[#C5A567]">01</p>
              <p className="mt-2 text-xs font-semibold tracking-[0.18em] text-[#14281D] uppercase">
                Our Story
              </p>
              <div className="mt-4 h-px w-16 bg-[#14281D]/25" />
              <p className="mt-5 text-xs leading-relaxed tracking-[0.06em] text-[#141414]/60 uppercase">
                Tailored Apparel · Everyday Accessories · Studio Art Prints
              </p>
            </div>

            <div className="lg:col-span-8">
              <p className="font-serif text-2xl leading-[1.45] font-normal text-[#14281D] sm:text-3xl">
                {BRAND_STORY.paragraphs[0]}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#14281D]/12 pt-8 sm:grid-cols-12">
                <p className="text-base leading-relaxed text-[#141414]/80 sm:col-span-7">
                  {BRAND_STORY.paragraphs[1]}
                </p>

                <div className="border border-[#14281D]/12 bg-[#EFECE5]/75 p-5 sm:col-span-5">
                  <p className="text-[11px] font-semibold tracking-[0.15em] text-[#9A7B3E] uppercase">
                    House Ethos
                  </p>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#14281D]/85">
                    <li>Restraint over loud logos</li>
                    <li>Office hours to weekend leisure</li>
                    <li>Small-batch Launch Harvest releases</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 02 — Craft & Production */}
      <section
        id="discover-craft"
        className="border-b border-[#14281D]/12 bg-[#EFECE5]/65 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#14281D]/12 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#9A7B3E] uppercase">
                02 · Craft &amp; Production
              </p>
              <h2
                className="mt-2 font-serif text-3xl font-medium text-[#14281D] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Intentional Making, Zero Excess.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#141414]/70">
              Three foundational standards govern every Budderfly Collection garment and studio
              print from sketch to parcel.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {CRAFT_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="flex flex-col justify-between border-t border-[#14281D]/25 bg-[#FAF8F4] p-7 sm:p-9"
              >
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-3xl font-light text-[#C5A567]">
                      {pillar.index}
                    </span>
                    <span className="text-[10px] font-medium tracking-[0.16em] text-[#14281D]/55 uppercase">
                      Budderfly Collection Standard
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-medium text-[#14281D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#141414]/78">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-8 h-px w-full bg-[#14281D]/10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 03 — Founder & Owner Portrait Spotlight */}
      <section
        id="discover-founder"
        className="bg-[#14281D] py-16 text-[#FAF8F4] sm:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Founder Portrait Frame */}
            <div className="lg:col-span-5">
              <div className="border border-[#C5A567]/35 bg-[#1B3426] p-3 sm:p-4">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#0F1F16]">
                  <ResilientImage
                    src={FOUNDER_PROFILE.image.src}
                    srcSm={FOUNDER_PROFILE.image.srcSm}
                    sizes="(max-width: 1024px) 90vw, 38vw"
                    alt={FOUNDER_PROFILE.image.alt}
                    focalPosition={FOUNDER_PROFILE.image.focalPosition}
                    priority
                    title={FOUNDER_PROFILE.name}
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] tracking-[0.14em] text-[#FAF8F4]/65 uppercase">
                <span>{FOUNDER_PROFILE.name}</span>
                <span>{FOUNDER_PROFILE.role} · Est. 2020</span>
              </div>
            </div>

            {/* Founder Vision & Verbatim Statement */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C5A567] uppercase">
                03 · Founder &amp; Owner
              </p>

              <blockquote
                className="mt-6 font-serif text-3xl leading-[1.28] font-normal italic text-[#FAF8F4] sm:text-4xl lg:text-[42px]"
                style={{ textWrap: 'balance' }}
              >
                &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
              </blockquote>

              <div className="mt-8 flex items-center gap-4">
                <div className="h-px w-12 bg-[#C5A567]" />
                <div>
                  <p className="font-serif text-2xl font-medium text-white">
                    {FOUNDER_PROFILE.name}
                  </p>
                  <p className="text-xs tracking-[0.16em] text-[#C5A567] uppercase">
                    {FOUNDER_PROFILE.role} · Budderfly Collection
                  </p>
                </div>
              </div>

              <div className="mt-10 border-t border-[#FAF8F4]/15 pt-8">
                <p className="max-w-xl text-sm leading-relaxed text-[#FAF8F4]/78">
                  Built as a Black-owned luxury botanical house, Budderfly Collection elevates
                  organic cotton tailoring and heavyweight fleece with timeless proportion—honoring
                  sustainable heritage in every stitch.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onReturnToShop}
                    className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#FAF8F4] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#14281D] uppercase transition-colors hover:bg-[#EFECE5]"
                  >
                    <span>Explore Launch Harvest</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenProductById('plant-manager-tee')}
                    className="inline-flex min-h-[44px] items-center border border-[#FAF8F4]/35 px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#FAF8F4] uppercase transition-colors hover:border-[#FAF8F4] hover:bg-[#FAF8F4]/10"
                  >
                    Inspect Plant Manager Tee
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 04 — Campaign Lookbook Folio */}
      <section
        id="discover-lookbook"
        className="section-lazy border-t border-[#14281D]/12 bg-[#FAF8F4] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#14281D]/12 pb-10 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#9A7B3E] uppercase">
                04 · Launch Harvest Folio
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#14281D] sm:text-5xl">
                From Studio to Gallery
              </h2>
            </div>

            <button
              type="button"
              onClick={onReturnToShop}
              className="inline-flex w-fit items-center gap-2 border border-[#14281D] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#14281D] uppercase transition-colors hover:bg-[#14281D] hover:text-[#FAF8F4]"
            >
              <span>Shop All 9 Pieces</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {ATELIER_LOOKBOOK.map((chapter) => (
              <article key={chapter.id} className="group flex flex-col justify-between">
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenProductById(chapter.productId)}
                    className="block aspect-[3/4] w-full overflow-hidden bg-[#EFECE5] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14281D]"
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
    </article>
  );
}
