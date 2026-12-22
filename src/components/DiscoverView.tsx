import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  ATELIER_LOOKBOOK,
  BRAND_STORY,
  CRAFT_PILLARS,
  FAQ_ITEMS,
  FOUNDER_PROFILE,
  getProductById,
  PRODUCTS,
  STORE_BANNER_MEDIA,
} from '../data/catalog';
import { getProductEtsyUrl } from '../data/etsyLinks';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { formatProductPrice } from '../types/store';
import { trackEtsyClick } from '../utils/analytics';
import { BotanicalMark } from './BotanicalMark';
import { MotionCard3D } from './MotionCard3D';
import { ResilientImage } from './ResilientImage';
import { SocialLinks } from './SocialLinks';

interface DiscoverViewProps {
  onReturnToShop: () => void;
  onOpenProductById: (productId: string) => void;
  onOpenPartnership: () => void;
  onOpenSizeGuide: () => void;
  onOpenFaq: () => void;
}

const MATERIAL_LEDGER = [
  {
    spec: 'Organic Cotton',
    title: 'Marked Clearly',
    detail:
      'Organic tees, mineral-dye pieces, cuff fleece, joggers, organic hats, and the organic apron are labeled plainly.',
  },
  {
    spec: '55% / 45%',
    title: 'Cotton-Poly Knitwear',
    detail:
      'Our Knitted Leaf Sweater, Cardigan, and Sweater Vest are soft cotton-poly blends. Never labeled wool.',
  },
  {
    spec: '100% Recycled',
    title: 'Sherpa & Swimwear',
    detail:
      'Sherpa jackets and vests use recycled polyester sherpa. Swim trunks use quick-dry recycled synthetic fabric.',
  },
  {
    spec: 'Made to Order',
    title: 'Small Runs, Less Waste',
    detail:
      'Every piece is made when you order it and checked out safely on Etsy. Framed posters are printed near you in 30+ countries.',
  },
];

export function DiscoverView({
  onReturnToShop,
  onOpenProductById,
  onOpenPartnership,
  onOpenSizeGuide,
  onOpenFaq,
}: DiscoverViewProps) {
  const [activePlateIndex, setActivePlateIndex] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useBodyScrollLock(activePlateIndex !== null);

  useEffect(() => {
    if (activePlateIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePlateIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActivePlateIndex((prev) =>
          prev === null ? 0 : (prev + 1) % ATELIER_LOOKBOOK.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActivePlateIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + ATELIER_LOOKBOOK.length) % ATELIER_LOOKBOOK.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePlateIndex]);

  const activePlate =
    activePlateIndex !== null ? ATELIER_LOOKBOOK[activePlateIndex] : null;
  const activePlateProduct = activePlate ? getProductById(activePlate.productId) : undefined;

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="bg-white text-[#141414]">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] bg-[#C5A567]"
      />

      {/* Sub-Nav */}
      <div className="border-b border-black/10 bg-[#F7F6F2]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-10">
          <button
            type="button"
            onClick={onReturnToShop}
            className="inline-flex min-h-[44px] items-center gap-2 text-[11px] font-medium tracking-[0.15em] text-[#141414] uppercase transition-colors hover:text-[#9A7B3E] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Shop</span>
          </button>

          <nav
            aria-label="About Chapters"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium tracking-[0.14em] text-[#141414]/70 uppercase"
          >
            <button type="button" onClick={() => scrollToChapter('discover-story')} className="hover:text-[#141414] cursor-pointer">
              01 · About
            </button>
            <button type="button" onClick={() => scrollToChapter('discover-craft')} className="hover:text-[#141414] cursor-pointer">
              02 · Materials
            </button>
            <button type="button" onClick={() => scrollToChapter('discover-founder')} className="hover:text-[#141414] cursor-pointer">
              03 · Note from Eric
            </button>
            <button type="button" onClick={() => scrollToChapter('discover-lookbook')} className="hover:text-[#141414] cursor-pointer">
              04 · Lookbook
            </button>
            <button type="button" onClick={() => scrollToChapter('discover-partnerships')} className="hover:text-[#141414] cursor-pointer">
              05 · FAQ
            </button>
          </nav>
        </div>
      </div>

      {/* Masthead */}
      <header className="border-b border-black/10 bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.22em] text-[#9A7B3E] uppercase">
                <BotanicalMark className="h-3.5 w-3.5 text-[#1B4332]" />
                <span>About · House Journal</span>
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
                Black-Owned · Playa del Rey, California
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#141414]/75">
                Online-first fashion and home goods made to order and checked out safely on Etsy.
                Ships nationwide across the U.S.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onReturnToShop}
                  className="inline-flex min-h-[40px] items-center gap-2 border-b border-[#141414] pb-1 text-[11px] font-semibold tracking-[0.16em] text-[#141414] uppercase transition-colors hover:border-[#9A7B3E] hover:text-[#9A7B3E] cursor-pointer"
                >
                  <span>Shop All Pieces</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenPartnership}
                  className="min-h-[40px] border-b border-black/30 pb-1 text-[11px] font-medium tracking-[0.16em] text-[#141414]/75 uppercase transition-colors hover:border-[#141414] hover:text-[#141414] cursor-pointer"
                >
                  Wholesale &amp; Group Gifts
                </button>
              </div>
              <SocialLinks variant="light" className="mt-6 border-t border-black/10 pt-5" />
            </div>
          </div>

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

      {/* Chapter 01 — Manifesto & About */}
      <section id="discover-story" className="scroll-mt-28 border-b border-black/10 bg-white py-16 sm:py-24">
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
                About the Brand
              </p>
              <div className="mt-4 h-px w-16 bg-black/20" />
              <p className="mt-5 font-serif italic text-lg text-[#102017] leading-relaxed">
                {SITE_CONFIG.houseLine}
              </p>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <p className="font-serif text-2xl leading-[1.45] font-light text-[#141414] sm:text-3xl">
                {BRAND_STORY.paragraphs[0]}
              </p>
              <p className="text-base leading-relaxed text-[#141414]/82">
                {BRAND_STORY.paragraphs[1]}
              </p>
              <p className="text-base leading-relaxed text-[#141414]/82">
                {BRAND_STORY.paragraphs[2]}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Chapter 02 — Honest Materials */}
      <section id="discover-craft" className="scroll-mt-28 border-b border-black/10 bg-[#F7F6F2] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#9A7B3E] uppercase">
                02 · Honest Materials
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-[#141414] sm:text-5xl">
                We Tell You Exactly What It Is Made Of
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="w-fit min-h-[40px] cursor-pointer border-b border-[#102017] pb-1 text-[11px] font-semibold tracking-[0.16em] text-[#102017] uppercase transition-colors hover:border-[#9A7B3E] hover:text-[#9A7B3E]"
            >
              Size Chart &amp; Care Guide
            </button>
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
                  <span className="font-serif text-3xl font-light text-[#C5A567]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-normal text-[#141414]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#141414]/80">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-8 h-px w-full bg-black/10" />
              </motion.div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MATERIAL_LEDGER.map((item) => (
              <div key={item.title} className="border border-black/10 bg-[#FAF8F4] p-5">
                <p className="font-serif text-2xl font-light text-[#102017]">{item.spec}</p>
                <p className="mt-1 text-[11px] font-semibold tracking-[0.12em] text-[#9A7B3E] uppercase">
                  {item.title}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#141414]/75">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 03 — A Note from Eric Thomas */}
      <section id="discover-founder" className="scroll-mt-28 bg-[#102017] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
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

            <div className="lg:col-span-7">
              <p className="text-[10px] font-medium tracking-[0.22em] text-[#C5A567] uppercase">
                03 · A Note from Eric Thomas
              </p>

              <blockquote
                className="mt-6 font-serif text-3xl leading-[1.28] font-light italic text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
              </blockquote>

              <div className="mt-8 space-y-4 text-sm leading-relaxed text-white/85 sm:text-base">
                {FOUNDER_PROFILE.noteParagraphs.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>

              <p className="mt-8 font-serif italic text-xl text-[#E9D19C]">{SITE_CONFIG.houseLine}</p>

              <div className="mt-8 flex flex-wrap items-center gap-7">
                <button
                  type="button"
                  onClick={onReturnToShop}
                  className="inline-flex min-h-[40px] items-center gap-2 border-b border-white pb-1 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75 cursor-pointer"
                >
                  <span>Browse the Collection</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenProductById('plant-manager-tee')}
                  className="inline-flex min-h-[40px] items-center border-b border-[#C5A567]/75 pb-1 text-[11px] font-medium tracking-[0.18em] text-[#E3CA94] uppercase transition-colors hover:border-[#E3CA94] hover:text-white cursor-pointer"
                >
                  See Plant Manager Tee
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 04 — Lookbook */}
      <section id="discover-lookbook" className="section-lazy scroll-mt-28 border-b border-black/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#9A7B3E] uppercase">
                04 · Lookbook
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-[#141414] sm:text-5xl">
                Worn Out in Real Life
              </h2>
            </div>

            <button
              type="button"
              onClick={onReturnToShop}
              className="inline-flex w-fit min-h-[40px] items-center gap-2 border-b border-[#141414] pb-1 text-[11px] font-medium tracking-[0.16em] text-[#141414] uppercase transition-opacity hover:opacity-70 cursor-pointer"
            >
              <span>Shop All {PRODUCTS.length} Pieces</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {ATELIER_LOOKBOOK.map((chapter, index) => {
              const linkedProduct = getProductById(chapter.productId);
              const plateNumber = String(index + 1).padStart(2, '0');
              return (
                <MotionCard3D key={chapter.id} intensity={3}>
                  <article className="group flex h-full flex-col overflow-hidden border border-black/10 bg-[#FAF8F4]">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#141414]">
                      <button
                        type="button"
                        onClick={() => setActivePlateIndex(index)}
                        aria-label={`Open full view for ${chapter.title}`}
                        className="block h-full w-full cursor-pointer text-left"
                      >
                        <ResilientImage
                          src={chapter.image.src}
                          srcSm={chapter.image.srcSm}
                          sizes="(max-width: 768px) 92vw, 46vw"
                          alt={chapter.image.alt}
                          focalPosition={chapter.image.focalPosition}
                          hoverZoom
                          title={chapter.title}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setActivePlateIndex(index)}
                        aria-label={`Expand ${chapter.title}`}
                        className="absolute right-4 bottom-4 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border border-white/40 bg-[#102017]/80 px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] text-white uppercase backdrop-blur-xs hover:border-[#C5A567]"
                      >
                        <Maximize2 className="h-3 w-3 text-[#C5A567]" aria-hidden="true" />
                        <span>View Photo</span>
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#9A7B3E] uppercase">
                          Study {plateNumber}
                        </p>
                        <h3 className="mt-1.5 font-serif text-2xl font-light text-[#141414] sm:text-[28px]">
                          {chapter.title.replace(/^\d+\.\s*/, '')}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#141414]/75">
                          {chapter.caption}
                        </p>
                      </div>

                      {linkedProduct && (
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
                          <div>
                            <p className="font-serif text-base text-[#141414]">
                              {linkedProduct.name}
                            </p>
                            <p className="text-xs text-[#1b4332] font-medium">
                              {formatProductPrice(linkedProduct)}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenProductById(linkedProduct.id)}
                            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border-b border-[#102017] pb-0.5 text-[11px] font-semibold tracking-[0.14em] text-[#102017] uppercase hover:border-[#9A7B3E] hover:text-[#9A7B3E]"
                          >
                            <span>View Piece</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                </MotionCard3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chapter 05 — FAQ & Wholesale */}
      <section id="discover-partnerships" className="scroll-mt-28 bg-[#F7F6F2] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#9A7B3E] uppercase">
                Questions &amp; Wholesale
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light text-[#141414] sm:text-4xl">
                Plain Answers &amp; Group Orders
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#141414]/75">
                {SITE_CONFIG.trustBlock} Looking for bulk team gifts or boutique orders? Reach out
                and we will work through options with you directly.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenPartnership}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#102017] px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#1B3527] cursor-pointer"
                >
                  <span>Wholesale Inquiry</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenFaq}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#102017] px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-[#102017] uppercase transition-colors hover:bg-[#102017] hover:text-white cursor-pointer"
                >
                  <span>Full FAQ Page</span>
                </button>
              </div>
            </div>

            <div className="divide-y divide-black/10 border-t border-b border-black/10 lg:col-span-7">
              {FAQ_ITEMS.slice(0, 5).map((item) => (
                <div key={item.id} className="py-5">
                  <h3 className="font-serif text-2xl font-normal text-[#141414]">
                    {item.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#141414]/80">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {activePlate && activePlateIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A140F]/92 p-0 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Lookbook Photo: ${activePlate.title}`}
          onClick={() => setActivePlateIndex(null)}
        >
          <motion.div
            key={activePlate.id}
            initial={{ opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[100dvh] w-full max-w-[1060px] grid-cols-1 overflow-y-auto bg-[#FAF8F4] text-[#141414] shadow-2xl sm:max-h-[90vh] lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setActivePlateIndex(null)}
              aria-label="Close photo"
              className="fixed top-4 right-4 z-20 flex h-11 w-11 cursor-pointer items-center justify-center border border-black/15 bg-white/95 text-[#141414] hover:bg-[#102017] hover:text-white sm:absolute"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="bg-[#141414] lg:col-span-7">
              <div className="aspect-[4/5] w-full overflow-hidden lg:h-full lg:aspect-auto">
                <ResilientImage
                  src={activePlate.image.src}
                  srcSm={activePlate.image.srcSm}
                  sizes="(max-width: 1024px) 100vw, 620px"
                  alt={activePlate.image.alt}
                  focalPosition={activePlate.image.focalPosition}
                  priority
                />
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#9A7B3E] uppercase">
                  Photo {String(activePlateIndex + 1).padStart(2, '0')} of{' '}
                  {String(ATELIER_LOOKBOOK.length).padStart(2, '0')}
                </p>
                <h3 className="mt-3 font-serif text-3xl font-light text-[#141414]">
                  {activePlate.title.replace(/^\d+\.\s*/, '')}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#141414]/80">
                  {activePlate.caption}
                </p>

                {activePlateProduct && (
                  <div className="mt-6 space-y-3 border-t border-black/12 pt-5 text-xs leading-relaxed text-[#141414]/75">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-serif text-xl text-[#141414]">
                        {activePlateProduct.name}
                      </p>
                      <span className="text-sm font-medium text-[#141414] tabular-nums">
                        {formatProductPrice(activePlateProduct)}
                      </span>
                    </div>
                    <p>{activePlateProduct.fabricSpec}</p>
                    <p>{activePlateProduct.materialNote}</p>

                    <div className="flex flex-wrap gap-3 pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          setActivePlateIndex(null);
                          onOpenProductById(activePlateProduct.id);
                        }}
                        className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center bg-[#102017] px-5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#1B3527]"
                      >
                        See Sizes &amp; Colors
                      </button>
                      <a
                        href={getProductEtsyUrl(activePlateProduct)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEtsyClick(activePlateProduct.slug, activePlateProduct.price)
                        }
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#C5A567] bg-white px-4 text-[11px] font-semibold tracking-[0.14em] text-[#102017] uppercase hover:bg-[#102017] hover:text-white"
                      >
                        <span>Buy on Etsy</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-black/12 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    setActivePlateIndex(
                      (activePlateIndex - 1 + ATELIER_LOOKBOOK.length) % ATELIER_LOOKBOOK.length
                    )
                  }
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#102017] uppercase hover:text-[#9A7B3E]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActivePlateIndex((activePlateIndex + 1) % ATELIER_LOOKBOOK.length)
                  }
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#102017] uppercase hover:text-[#9A7B3E]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </article>
  );
}
