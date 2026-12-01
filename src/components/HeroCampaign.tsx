import { ArrowRight } from 'lucide-react';
import { STORE_BANNER_MEDIA } from '../data/catalog';

interface HeroCampaignProps {
  onExploreCollection: () => void;
  onOpenFeaturedProduct: (productId: string) => void;
  onOpenDiscover: () => void;
}

export function HeroCampaign({
  onExploreCollection,
  onOpenFeaturedProduct,
  onOpenDiscover,
}: HeroCampaignProps) {
  return (
    <section id="top" className="border-b border-[#14281D]/12 bg-[#FAF8F4]">
      {/* Authentic Store Banner Plate */}
      <div className="border-b border-[#14281D]/12 bg-[#EFECE5]">
        <div className="mx-auto max-w-[1440px]">
          <div className="relative aspect-[4/1] w-full overflow-hidden sm:aspect-[4.6/1]">
            <img
              src={STORE_BANNER_MEDIA.srcSm}
              srcSet={`${STORE_BANNER_MEDIA.srcSm} 768w, ${STORE_BANNER_MEDIA.src} 1361w`}
              sizes="100vw"
              alt={STORE_BANNER_MEDIA.alt}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Compact Mobile-Only Quick Switch Strip (non-sticky so viewport stays clean) */}
      <div className="border-b border-[#14281D]/12 bg-[#FAF8F4] px-4 py-2.5 lg:hidden">
        <div className="flex items-center justify-between gap-4 text-[11px] font-medium tracking-[0.13em] text-[#14281D]/80 uppercase">
          <button
            type="button"
            onClick={onExploreCollection}
            className="border-b border-[#14281D] pb-0.5 text-[#14281D]"
          >
            Launch Harvest
          </button>
          <button
            type="button"
            onClick={() => onOpenFeaturedProduct('plant-manager-tee')}
            className="transition-colors hover:text-[#14281D]"
          >
            Plant Manager Tee
          </button>
          <button
            type="button"
            onClick={onOpenDiscover}
            className="font-semibold text-[#9A7B3E] transition-colors hover:text-[#14281D]"
          >
            Discover
          </button>
        </div>
      </div>

      {/* Compact Launch Harvest Campaign Band — Elevates First Models Right Into View */}
      <div className="bg-[#14281D] text-[#FAF8F4]">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-6 px-4 py-8 sm:px-10 lg:grid-cols-12 lg:py-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#C5A567] uppercase">
              Launch Harvest · Est. 2020
            </p>
            <h1
              className="mt-2 font-serif text-3xl leading-[1.08] font-medium tracking-[-0.01em] text-[#FAF8F4] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Homegrown Couture, Tailored in Organic Cotton.
            </h1>
          </div>

          <div className="flex flex-col items-start justify-between gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-md text-sm leading-relaxed text-[#FAF8F4]/80">
              Made-to-order heavyweight fleece and structured organic cotton jersey. Take 20% off
              our Launch Harvest with code <strong className="font-semibold text-white">Harvest20</strong>{' '}
              and enjoy Free Shipping over $200.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreCollection}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap bg-[#FAF8F4] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#14281D] uppercase transition-colors duration-200 hover:bg-[#EFECE5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Shop Launch Harvest</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenDiscover}
                className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap border border-[#FAF8F4]/35 px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#FAF8F4] uppercase transition-colors duration-200 hover:border-[#FAF8F4] hover:bg-[#FAF8F4]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Discover Our Story
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
