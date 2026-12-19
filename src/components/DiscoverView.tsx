import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ATELIER_LOOKBOOK,
  BRAND_STORY,
  CRAFT_PILLARS,
  FOUNDER_PROFILE,
  PRODUCTS,
  STORE_BANNER_MEDIA,
  TRADE_FAQS,
} from '../data/catalog';
import { BotanicalMark } from './BotanicalMark';
import { MotionCard3D } from './MotionCard3D';
import { ResilientImage } from './ResilientImage';
import { SocialLinks } from './SocialLinks';

interface DiscoverViewProps {
  onReturnToShop: () => void;
  onOpenProductById: (productId: string) => void;
  onOpenPartnership: () => void;
}

export function DiscoverView({
  onReturnToShop,
  onOpenProductById,
  onOpenPartnership,
}: DiscoverViewProps) {
  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="bg-white text-[#141414]">
      {/* Top Editorial Sub-Navigation Strip */}
      <div className="border-b border-black/10 bg-[#F7F6F2]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-10">
          <button
            type="button"
            onClick={onReturnToShop}
            className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.15em] text-[#141414] uppercase transition-colors hover:text-[#9A7B3E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Collection Shop</span>
          </button>

          <nav
            aria-label="Discover Chapters"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium tracking-[0.14em] text-[#141414]/70 uppercase"
          >
            <button
              type="button"
              onClick={() => scrollToChapter('discover-story')}
              className="transition-colors hover:text-[#141414]"
            >
              01 · Our Story
            </button>
            <button
              type="button"
              onClick={() => scrollToChapter('discover-craft')}
              className="transition-colors hover:text-[#141414]"
            >
              02 · Craft &amp; Production
            </button>
            <button
              type="button"
              onClick={() => scrollToChapter('discover-founder')}
              className="transition-colors hover:text-[#141414]"
            >
              03 · Founder&apos;s Note
            </button>
            <button
              type="button"
              onClick={() => scrollToChapter('discover-partnerships')}
              className="transition-colors hover:text-[#141414]"
            >
              04 · Trade &amp; FAQ
            </button>
          </nav>
        </div>
      </div>

      {/* Masthead Spread */}
      <header className="border-b border-black/10 bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.22em] text-[#9A7B3E] uppercase">
                <BotanicalMark className="h-3.5 w-3.5 text-[#1B4332]" />
                <span>World of Budderfly Collection · Discover</span>
              </p>
              <h1
                className="mt-4 font-serif text-4xl leading-[1.06] font-light tracking-[-0.015em] text-[#141414] sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                {BRAND_STORY.headline}
              </h1>
            </div>

            <div className="border-t border-black/10 pt-5 lg:col-span-4 lg:border-t-0 lg:pt-0">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#141414] uppercase">
                House Journal · Issue No. 01
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#141414]/75">
                How homegrown roots, heavyweight organic textiles, and small-batch craft shape
                every Budderfly Collection garment and print.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onReturnToShop}
                  className="inline-flex items-center gap-2 border-b border-[#141414] pb-1 text-[11px] font-semibold tracking-[0.16em] text-[#141414] uppercase transition-colors hover:border-[#9A7B3E] hover:text-[#9A7B3E]"
                >
                  <span>Shop Signature Collection</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenPartnership}
                  className="border-b border-black/30 pb-1 text-[11px] font-medium tracking-[0.16em] text-[#141414]/75 uppercase transition-colors hover:border-[#141414] hover:text-[#141414]"
                >
                  Wholesale &amp; Gifting
                </button>
              </div>
              <SocialLinks variant="light" className="mt-6 border-t border-black/10 pt-5" />
            </div>
          </div>

          {/* Framed Showroom Hero Plate — True 1584:672 Ratio */}
          <div className="mt-12 border border-black/10 bg-[#EFECE5]">
            <div className="aspect-[1584/672] w-full overflow-hidden">
              <img
                src={STORE_BANNER_MEDIA.srcSm}
                srcSet={`${STORE_BANNER_MEDIA.srcSm} 792w, ${STORE_BANNER_MEDIA.src} 1584w`}
                sizes="(max-width: 1440px) 100vw, 1440px"
                width={1584}
                height={672}
                alt={STORE_BANNER_MEDIA.alt}
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Chapter 01 — Our Story */}
      <section
        id="discover-story"
        className="scroll-mt-28 border-b border-black/10 bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <p className="font-serif text-4xl font-light text-[#C5A567]">01</p>
              <p className="mt-2 text-[11px] font-semibold tracking-[0.18em] text-[#141414] uppercase">
                Our Story
              </p>
              <div className="mt-4 h-px w-16 bg-black/20" />
              <p className="mt-5 text-xs leading-relaxed tracking-[0.06em] text-[#141414]/60 uppercase">
                Tailored Apparel · Everyday Accessories · Studio Art Prints
              </p>
            </div>

            <div className="lg:col-span-8">
              <p className="font-serif text-2xl leading-[1.45] font-light text-[#141414] sm:text-3xl">
                {BRAND_STORY.paragraphs[0]}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-black/10 pt-8 sm:grid-cols-12">
                <p className="text-base leading-relaxed text-[#141414]/80 sm:col-span-7">
                  {BRAND_STORY.paragraphs[1]}
                </p>

                <div className="border border-black/10 bg-[#F7F6F2] p-5 sm:col-span-5">
                  <p className="text-[11px] font-semibold tracking-[0.15em] text-[#9A7B3E] uppercase">
                    Design Standards
                  </p>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#141414]/80">
                    <li>Restraint over loud logos</li>
                    <li>Office hours to weekend leisure</li>
                    <li>Small-batch signature drops</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Chapter 02 — Craft & Production */}
      <section
        id="discover-craft"
        className="scroll-mt-28 border-b border-black/10 bg-[#F7F6F2] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#9A7B3E] uppercase">
                02 · Craft &amp; Production
              </p>
              <h2
                className="mt-2 font-serif text-3xl font-light text-[#141414] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Intentional Making, Zero Excess.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#141414]/70">
              Three foundational commitments govern every Budderfly Collection garment and studio
              print from sketch to parcel.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {CRAFT_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between border-t border-black/25 bg-white p-7 sm:p-9"
              >
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-3xl font-light text-[#C5A567]">
                      {pillar.index}
                    </span>
                    <span className="text-[10px] font-medium tracking-[0.16em] text-[#141414]/55 uppercase">
                      Budderfly Collection Standard
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-normal text-[#141414]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#141414]/78">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-8 h-px w-full bg-black/10" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 03 — Founder & Owner Portrait Spotlight */}
      <section
        id="discover-founder"
        className="scroll-mt-28 bg-[#102017] py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Founder Portrait Frame */}
            <div className="lg:col-span-5">
              <MotionCard3D intensity={3.5}>
                <div className="border border-[#C5A567]/35 bg-[#162B1F] p-3 sm:p-4">
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#0A140F]">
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
              </MotionCard3D>
              <div className="mt-3 flex items-center justify-between text-[11px] tracking-[0.14em] text-white/65 uppercase">
                <span>{FOUNDER_PROFILE.name}</span>
                <span>{FOUNDER_PROFILE.role} · Budderfly Collection</span>
              </div>
            </div>

            {/* Founder Vision & Verbatim Statement */}
            <div className="lg:col-span-7">
              <p className="text-[10px] font-medium tracking-[0.22em] text-[#C5A567] uppercase">
                03 · Founder &amp; Owner
              </p>

              <blockquote
                className="mt-6 font-serif text-3xl leading-[1.28] font-light italic text-white sm:text-4xl lg:text-[42px]"
                style={{ textWrap: 'balance' }}
              >
                &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
              </blockquote>

              <div className="mt-8 flex items-center gap-4">
                <div className="h-px w-12 bg-[#C5A567]" />
                <div>
                  <p className="font-serif text-2xl font-normal text-white">
                    {FOUNDER_PROFILE.name}
                  </p>
                  <p className="text-xs tracking-[0.16em] text-[#C5A567] uppercase">
                    {FOUNDER_PROFILE.role} · Budderfly Collection
                  </p>
                </div>
              </div>

              <div className="mt-10 border-t border-white/15 pt-8">
                <p className="max-w-xl text-sm leading-relaxed text-white/78">
                  As a Black-owned apparel and art house, Budderfly Collection brings disciplined
                  organic cotton tailoring and heavyweight fleece to corporate leaders, neighborhood
                  shops, and collectors alike.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-7">
                  <button
                    type="button"
                    onClick={onReturnToShop}
                    className="inline-flex items-center gap-2 border-b border-white pb-1 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
                  >
                    <span>Explore Signature Collection</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenProductById('plant-manager-tee')}
                    className="inline-flex items-center border-b border-[#C5A567]/75 pb-1 text-[11px] font-medium tracking-[0.18em] text-[#E3CA94] uppercase transition-colors hover:border-[#E3CA94] hover:text-white"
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
        className="section-lazy scroll-mt-28 border-b border-black/10 bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#9A7B3E] uppercase">
                04 · House Lookbook Folio
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-[#141414] sm:text-5xl">
                From Office Hours to Gallery Nights
              </h2>
            </div>

            <button
              type="button"
              onClick={onReturnToShop}
              className="inline-flex w-fit items-center gap-2 border-b border-[#141414] pb-1 text-[11px] font-medium tracking-[0.16em] text-[#141414] uppercase transition-opacity hover:opacity-70"
            >
              <span>Shop All {PRODUCTS.length} Pieces</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ATELIER_LOOKBOOK.map((chapter) => (
              <MotionCard3D key={chapter.id} intensity={4}>
                <article className="group relative aspect-[3/4] overflow-hidden bg-[#141414]">
                  <button
                    type="button"
                    onClick={() => onOpenProductById(chapter.productId)}
                    className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102017]"
                  >
                    <ResilientImage
                      src={chapter.image.src}
                      srcSm={chapter.image.srcSm}
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                      alt={chapter.image.alt}
                      focalPosition={chapter.image.focalPosition}
                      hoverZoom
                      title={chapter.title}
                    />
                  </button>

                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[10px] font-medium tracking-[0.2em] text-white/80 uppercase">
                      Budderfly Collection
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-light text-white">
                      {chapter.title.replace(/^\d+\.\s*/, '')}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80">
                      {chapter.caption}
                    </p>

                    <button
                      type="button"
                      onClick={() => onOpenProductById(chapter.productId)}
                      className="pointer-events-auto mt-4 inline-flex border-b border-white pb-0.5 text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75"
                    >
                      Shop Now
                    </button>
                  </div>
                </article>
              </MotionCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 05 — Trade Partnerships & AEO Answer Hub */}
      <section id="discover-partnerships" className="scroll-mt-28 bg-[#F7F6F2] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#9A7B3E] uppercase">
                Partnerships &amp; Frequently Asked Questions
              </p>
              <h2
                className="mt-3 font-serif text-3xl font-light text-[#141414] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Built for Enterprise Gifting &amp; Independent Retailers
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#141414]/75">
                Whether you represent a Fortune 500 hospitality or corporate gifting program or a
                family-owned neighborhood shop, we curate tailored garment allocations with personal
                studio support.
              </p>

              <button
                type="button"
                onClick={onOpenPartnership}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 bg-[#102017] px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#1B3527]"
              >
                <span>Inquire About Wholesale &amp; Corporate Gifting</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="divide-y divide-black/10 border-t border-b border-black/10 lg:col-span-7">
              {TRADE_FAQS.map((item) => (
                <div key={item.question} className="py-6">
                  <h3 className="font-serif text-2xl font-normal text-[#141414]">
                    {item.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#141414]/75">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
