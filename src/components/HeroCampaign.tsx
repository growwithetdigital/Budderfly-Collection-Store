import { ArrowRight } from 'lucide-react';
import { STORE_BANNER_IMAGE } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface HeroCampaignProps {
  onExploreCollection: () => void;
  onOpenFeaturedProduct: (productId: string) => void;
}

export function HeroCampaign({
  onExploreCollection,
  onOpenFeaturedProduct,
}: HeroCampaignProps) {
  return (
    <section id="top" className="border-b border-[#14281D]/12 bg-[#FAF8F4]">
      {/* Authentic Budderfly Collection House Banner Plate */}
      <div className="border-b border-[#14281D]/12 bg-[#EFECE5]">
        <div className="mx-auto max-w-[1440px]">
          <div className="relative aspect-[4/1] w-full overflow-hidden sm:aspect-[4.6/1]">
            <img
              src={STORE_BANNER_IMAGE}
              alt="Budderfly Collection — Homegrown Couture, Sustainable Harvests, Organic Blends, Est. 2020"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Ralph Lauren Editorial Split Campaign */}
      <div className="mx-auto max-w-[1380px] px-5 py-10 sm:px-10 lg:py-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Lead Column */}
          <div className="flex flex-col justify-between bg-[#14281D] p-8 text-[#FAF8F4] sm:p-12 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#C5A567] uppercase">
                Autumn / Harvest Flagship · Est. 2020
              </p>

              <h1
                className="mt-5 font-serif text-4xl leading-[1.08] font-medium tracking-[-0.01em] text-[#FAF8F4] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Homegrown Couture, Tailored in Organic Cotton.
              </h1>

              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#FAF8F4]/80">
                Architectural heavy fleece, combed GOTS-certified jersey, and archival botanical
                emblems—cut in small atelier batches for enduring wardrobe permanence.
              </p>
            </div>

            <div className="mt-10 space-y-6 border-t border-[#FAF8F4]/15 pt-8">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreCollection}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap bg-[#FAF8F4] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#14281D] uppercase transition-colors duration-200 hover:bg-[#EFECE5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Explore the Collection</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenFeaturedProduct('plant-manager-tee')}
                  className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap border border-[#FAF8F4]/35 px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#FAF8F4] uppercase transition-colors duration-200 hover:border-[#FAF8F4] hover:bg-[#FAF8F4]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Shop Tailored Tee
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#FAF8F4]/65">
                <span>280–500 GSM Organic Blends</span>
                <span aria-hidden="true">·</span>
                <span>Small-Batch Craftsmanship</span>
                <span aria-hidden="true">·</span>
                <span>Concierge Checkout</span>
              </div>
            </div>
          </div>

          {/* Primary Campaign Imagery Pair (Strict items-stretch symmetry) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <button
              type="button"
              onClick={() => onOpenFeaturedProduct('plant-manager-tee')}
              className="group relative flex flex-col overflow-hidden bg-[#EFECE5] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14281D]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden lg:h-full">
                <ResilientImage
                  src="/assets/aistudio/16_681fca70.png"
                  alt="Plant Manager Tailored Tee styled beneath a wool houndstooth blazer"
                  cropMode="portrait-inset"
                  focalPosition="center 18%"
                  hoverZoom
                  title="Plant Manager Tailored Tee"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6 text-[#FAF8F4]">
                <p className="text-[11px] tracking-[0.16em] text-[#C5A567] uppercase">
                  Look 01 · Signature Jersey
                </p>
                <p className="mt-1 font-serif text-xl font-medium">Plant Manager Tailored Tee</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenFeaturedProduct('organic-tracksuit-hoodie')}
              className="group relative flex flex-col overflow-hidden bg-[#EFECE5] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14281D]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden lg:h-full">
                <ResilientImage
                  src="/assets/aistudio/20_75b4961f.png"
                  alt="Organic Leaf Signature Hoodie in Warm Sand and Savanna Elephant Gallery Hoodie"
                  cropMode="portrait-inset"
                  focalPosition="center 20%"
                  hoverZoom
                  title="Organic Heavyweight Fleece"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6 text-[#FAF8F4]">
                <p className="text-[11px] tracking-[0.16em] text-[#C5A567] uppercase">
                  Look 02 · Heavyweight Fleece
                </p>
                <p className="mt-1 font-serif text-xl font-medium">Organic Signature Capsule</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
