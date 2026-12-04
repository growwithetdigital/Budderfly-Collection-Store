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
    <section id="top" className="border-b border-black/10 bg-white">
      {/* Full-Bleed Store Banner Plate */}
      <div className="border-b border-black/8 bg-[#F5F4F0]">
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

      {/* Compact Mobile-Only Quick Switch Strip */}
      <div className="border-b border-black/8 bg-white px-4 py-2.5 lg:hidden">
        <div className="flex items-center justify-between gap-4 text-[11px] font-medium tracking-[0.14em] text-[#141414]/80 uppercase">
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
            Plant Manager Tee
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

      {/* Centered Editorial Campaign Lockup (RalphLauren.com Signature Composition) */}
      <div className="bg-[#102017] px-4 py-8 text-center text-white sm:px-10 sm:py-11">
        <div className="mx-auto max-w-3xl">
          <p className="text-[10px] font-medium tracking-[0.26em] text-[#C5A567] uppercase">
            Launch Harvest · 2026
          </p>

          <h1
            className="mt-2.5 font-serif text-3xl leading-[1.08] font-light tracking-[-0.01em] text-white sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Homegrown Couture, Tailored in Organic Cotton
          </h1>

          {/* Signature Minimalist Underlined Links */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <button
              type="button"
              onClick={onExploreCollection}
              className="border-b border-white pb-1 text-[11px] font-medium tracking-[0.2em] text-white uppercase transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Shop Now
            </button>
            <button
              type="button"
              onClick={() => onOpenFeaturedProduct('plant-manager-tee')}
              className="border-b border-white/60 pb-1 text-[11px] font-medium tracking-[0.2em] text-white/90 uppercase transition-colors duration-200 hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Plant Manager Tee
            </button>
            <button
              type="button"
              onClick={onOpenDiscover}
              className="border-b border-[#C5A567]/75 pb-1 text-[11px] font-medium tracking-[0.2em] text-[#E3CA94] uppercase transition-colors duration-200 hover:border-[#E3CA94] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Discover
            </button>
          </div>

          <p className="mt-4 text-xs tracking-[0.03em] text-white/65">
            20% off Launch Harvest with code{' '}
            <strong className="font-medium text-white">Harvest20</strong> · Free Shipping over
            $200
          </p>
        </div>
      </div>
    </section>
  );
}
