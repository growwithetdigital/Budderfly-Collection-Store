import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getProductById } from '../data/catalog';
import { getProductEtsyUrl } from '../data/etsyLinks';
import { SITE_CONFIG } from '../config/siteConfig';
import { formatProductPrice, type Product } from '../types/store';
import { trackEtsyClick } from '../utils/analytics';
import { ResilientImage } from './ResilientImage';

interface GiftGuideViewProps {
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
}

type GiftGuideGroupId = 'all' | 'home' | 'accessories' | 'headwear' | 'tees' | 'hoodies-fleece';

interface GiftGuideSelection {
  id: Exclude<GiftGuideGroupId, 'all'>;
  label: string;
  productIds: [string, string];
}

// Exactly 10 curated items: 2 home goods, 2 accessories, 2 headwear, 2 tees, 2 hoodies/fleece
const GIFT_GUIDE_GROUPS: GiftGuideSelection[] = [
  {
    id: 'home',
    label: 'Home Goods',
    productIds: ['oakmoss-and-amber-candle', 'sherpa-fleece-throw-blanket'],
  },
  {
    id: 'accessories',
    label: 'Accessories',
    productIds: ['embroidered-leaf-scarf', 'knitted-leaf-pet-sweater'],
  },
  {
    id: 'headwear',
    label: 'Headwear',
    productIds: ['embroidered-leaf-classic-dad-hat', 'classic-cuffed-beanie'],
  },
  {
    id: 'tees',
    label: 'Tees',
    productIds: ['plant-manager-tee', 'love-botanical-tee'],
  },
  {
    id: 'hoodies-fleece',
    label: 'Hoodies & Fleece',
    productIds: ['love-botanical-hoodie', 'golden-hour-pullover'],
  },
];

const FILTER_TABS: { id: GiftGuideGroupId; label: string }[] = [
  { id: 'all', label: 'All 10 Picks' },
  { id: 'home', label: 'Home Goods (2)' },
  { id: 'accessories', label: 'Accessories (2)' },
  { id: 'headwear', label: 'Headwear (2)' },
  { id: 'tees', label: 'Tees (2)' },
  { id: 'hoodies-fleece', label: 'Hoodies & Fleece (2)' },
];

export const GiftGuideView: React.FC<GiftGuideViewProps> = ({ onBack, onSelectProduct }) => {
  const [activeGroup, setActiveGroup] = useState<GiftGuideGroupId>('all');

  const curatedGroups = useMemo(() => {
    const groups =
      activeGroup === 'all'
        ? GIFT_GUIDE_GROUPS
        : GIFT_GUIDE_GROUPS.filter((group) => group.id === activeGroup);

    return groups.map((group) => ({
      ...group,
      items: group.productIds
        .map((id) => getProductById(id))
        .filter((p): p is Product => Boolean(p)),
    }));
  }, [activeGroup]);

  const totalShown = useMemo(
    () => curatedGroups.reduce((acc, group) => acc + group.items.length, 0),
    [curatedGroups]
  );

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#141414] pb-20">
      {/* Header */}
      <section className="bg-[#102017] text-[#f5f2eb] py-16 md:py-24 px-5 md:px-10">
        <div className="max-w-6xl mx-auto">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#d8c499] hover:text-white transition-colors mb-8 min-h-[44px] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Store
          </button>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#d8c499] mb-3">
            Budderfly Collection · 10 Curated Pieces
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-tight mb-5">
            Gift Guide
          </h1>
          <p className="text-sm sm:text-base text-[#e6e1d5] max-w-2xl leading-relaxed">
            Ten favorites picked to make gifting easy: two home goods, two accessories, two
            headwear pieces, two tees, and two hoodies &amp; fleece layers.{' '}
            {SITE_CONFIG.giftGuideShippingLine}
          </p>
        </div>
      </section>

      {/* Filter Bar + 10-Item Grid */}
      <section className="max-w-6xl mx-auto px-5 md:px-10 pt-14">
        <div className="mb-10 border-b border-[#e5dfd3] pb-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#1b4332]">
              The 10-Piece Edit · Showing {totalShown}{' '}
              {totalShown === 1 ? 'Item' : 'Items'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gift guide">
            {FILTER_TABS.map((tab) => {
              const isActive = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveGroup(tab.id)}
                  className={`px-4 py-2.5 text-xs uppercase tracking-[0.14em] border transition-colors min-h-[44px] cursor-pointer ${
                    isActive
                      ? 'bg-[#102017] text-white border-[#102017]'
                      : 'bg-white text-[#141414] border-[#d6cfc0] hover:border-[#102017]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-14">
          {curatedGroups.map((group) => (
            <div key={group.id}>
              <div className="mb-5 flex items-baseline justify-between border-b border-[#e5dfd3]/80 pb-2.5">
                <h2 className="font-serif text-2xl md:text-3xl font-light text-[#141414]">
                  {group.label}
                </h2>
                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#1b4332]">
                  {group.items.length} Picks
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {group.items.map((product) => {
                  const etsyUrl = getProductEtsyUrl(product);
                  return (
                    <article
                      key={product.id}
                      className="group bg-white border border-[#ece7dc] hover:border-[#1b4332] transition-colors flex flex-col overflow-hidden sm:flex-row"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="aspect-[3/4] w-full shrink-0 overflow-hidden bg-[#ece7dc] sm:w-48 md:w-56 cursor-pointer"
                        aria-label={`View details for ${product.name}`}
                      >
                        <ResilientImage
                          src={product.images[0].src}
                          srcSm={product.images[0].srcSm}
                          alt={product.images[0].alt}
                          focalPosition={product.images[0].focalPosition}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </button>

                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.16em] text-[#5c5a54]">
                            {product.categoryLabel}
                          </span>
                          <h3 className="mt-1.5 font-serif text-2xl leading-snug text-[#141414]">
                            <button
                              type="button"
                              onClick={() => onSelectProduct(product)}
                              className="text-left hover:text-[#1b4332] cursor-pointer"
                            >
                              {product.name}
                            </button>
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#4a4a4a]">
                            {product.description}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#ece7dc] pt-4">
                          <span className="text-sm font-medium text-[#1b4332] tabular-nums">
                            {formatProductPrice(product)}
                          </span>
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => onSelectProduct(product)}
                              className="min-h-[36px] border-b border-[#141414]/35 pb-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#141414] hover:border-[#141414] cursor-pointer"
                            >
                              Details
                            </button>
                            <a
                              href={etsyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => trackEtsyClick(product.slug, product.price)}
                              className="inline-flex min-h-[36px] items-center gap-1 border-b border-[#C5A567] pb-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#102017] hover:text-[#9A7B3E]"
                            >
                              <span>Buy on Etsy</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#9A7B3E]" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Plain Trust + House Line */}
      <section className="max-w-3xl mx-auto px-5 md:px-10 pt-20 text-center">
        <p className="text-sm text-[#3a3a3a] mb-3">{SITE_CONFIG.trustBlock}</p>
        <p className="font-serif italic text-xl text-[#102017]">{SITE_CONFIG.houseLine}</p>
      </section>
    </main>
  );
};
