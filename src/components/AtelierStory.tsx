import { ArrowUpRight } from 'lucide-react';
import { ATELIER_LOOKBOOK } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface AtelierStoryProps {
  onOpenProductById: (productId: string) => void;
}

export function AtelierStory({ onOpenProductById }: AtelierStoryProps) {
  return (
    <section
      id="atelier"
      className="section-lazy border-t border-[#14281D]/12 bg-[#EFECE5]/65 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-10">
        {/* Editorial Introduction */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#14281D]/12 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.16em] text-[#9A7B3E] uppercase">
              Budderfly Collection Craftsmanship · Est. 2020
            </p>
            <h2
              className="mt-3 font-serif text-3xl font-medium tracking-[-0.01em] text-[#14281D] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Sustainable Harvests, Woven With Architectural Restraint.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-[#141414]/75">
              Every Budderfly Collection garment begins with long-staple organic cotton and
              high-density 440–500 GSM French terry milled for generational wear. Printed and
              inspected in numbered runs, finished with water-based botanical inks.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#14281D]">
              <span>GOTS-Certified Yarns</span>
              <span aria-hidden="true">·</span>
              <span>Small-Batch Screen Finishing</span>
              <span aria-hidden="true">·</span>
              <span>Plastic-Free Dispatch</span>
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
