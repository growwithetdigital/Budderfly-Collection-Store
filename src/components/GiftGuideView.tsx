import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { GIFT_GUIDE_SETS, PRODUCTS, getProductById } from '../data/catalog';
import { getProductEtsyUrl } from '../data/etsyLinks';
import { SITE_CONFIG } from '../config/siteConfig';
import { formatProductPrice, type GiftPersonGroup, type Product } from '../types/store';
import { trackEtsyClick } from '../utils/analytics';
import { ResilientImage } from './ResilientImage';

interface GiftGuideViewProps {
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
}

const PRICE_TIERS = [
  { id: 'under-50', label: 'Under $50', test: (p: Product) => p.price < 50 },
  { id: 'under-100', label: 'Under $100', test: (p: Product) => p.price >= 50 && p.price <= 100 },
  { id: 'over-100', label: 'The Estate (Over $100)', test: (p: Product) => p.price > 100 },
] as const;

const PERSON_GROUPS: { id: GiftPersonGroup; label: string; note: string }[] = [
  {
    id: 'the-plant-manager',
    label: 'The Plant Manager',
    note: 'Easy everyday picks for the person who keeps everything green and growing.',
  },
  {
    id: 'the-host',
    label: 'The Host',
    note: 'Candles, tea towels, aprons, polos, and porch-ready gifts.',
  },
  {
    id: 'the-collector',
    label: 'The Collector',
    note: 'Sanctuary hoodies, duck cloth jackets, and embroidered pieces.',
  },
  {
    id: 'housewarming',
    label: 'Housewarming',
    note: 'Leaf pillows, sherpa throw blanket, canvas art, candle, apron, and tea towel.',
  },
  {
    id: 'for-anybody',
    label: 'For Anybody',
    note: 'Dad hats, tees, scarves, and socks that fit right in.',
  },
];

export const GiftGuideView: React.FC<GiftGuideViewProps> = ({ onBack, onSelectProduct }) => {
  const [activePrice, setActivePrice] = useState<'under-50' | 'under-100' | 'over-100'>('under-50');
  const [activePerson, setActivePerson] = useState<GiftPersonGroup>('the-plant-manager');

  const priceProducts = useMemo(() => {
    const tier = PRICE_TIERS.find((t) => t.id === activePrice)!;
    return PRODUCTS.filter(tier.test).slice(0, 8);
  }, [activePrice]);

  const personProducts = useMemo(() => {
    return PRODUCTS.filter((p) => p.giftGroups?.includes(activePerson)).slice(0, 8);
  }, [activePerson]);

  const activePersonMeta = PERSON_GROUPS.find((g) => g.id === activePerson)!;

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
            Budderfly Collection
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-tight mb-5">
            Gift Guide
          </h1>
          <p className="text-sm sm:text-base text-[#e6e1d5] max-w-2xl leading-relaxed">
            {SITE_CONFIG.giftGuideShippingLine}
          </p>
        </div>
      </section>

      {/* Sets — Pairs Well With */}
      <section className="max-w-6xl mx-auto px-5 md:px-10 pt-16">
        <div className="mb-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#1b4332] mb-2">
            Pairs Well With
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-light">Ready-Made Gift Sets</h2>
          <p className="text-sm text-[#4a4a4a] mt-2">
            Each item opens separately on Etsy so you can grab one piece or the whole set.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {GIFT_GUIDE_SETS.map((set) => (
            <article
              key={set.id}
              className="bg-white border border-[#e5dfd3] flex flex-col overflow-hidden"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#eae5d9]">
                <ResilientImage
                  src={set.image}
                  srcSm={set.image}
                  alt={set.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h3 className="font-serif text-2xl text-[#141414]">{set.name}</h3>
                  <span className="text-xs font-medium text-[#1b4332] whitespace-nowrap">
                    {set.priceLabel}
                  </span>
                </div>
                <p className="text-sm text-[#4a4a4a] leading-relaxed mb-5">{set.description}</p>
                <ul className="space-y-2.5 border-t border-[#ece7dc] pt-4 mt-auto">
                  {set.items.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    return (
                      <li
                        key={item.productId}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left text-[#141414] hover:text-[#1b4332] underline underline-offset-4 cursor-pointer min-h-[36px]"
                        >
                          {item.label}
                        </button>
                        <a
                          href={getProductEtsyUrl(product)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackEtsyClick(product.slug, product.price)}
                          className="inline-flex items-center gap-1 text-[#1b4332] hover:text-[#102017] font-medium shrink-0 min-h-[36px]"
                        >
                          Etsy <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Shop by Price */}
      <section className="max-w-6xl mx-auto px-5 md:px-10 pt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-[#e5dfd3] pb-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#1b4332] mb-2">
              Shop by Price
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-light">Pick a Budget</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {PRICE_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setActivePrice(tier.id)}
                className={`px-4 py-2.5 text-xs uppercase tracking-[0.14em] border transition-colors min-h-[44px] cursor-pointer ${
                  activePrice === tier.id
                    ? 'bg-[#102017] text-white border-[#102017]'
                    : 'bg-white text-[#141414] border-[#d6cfc0] hover:border-[#102017]'
                }`}
              >
                {tier.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {priceProducts.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className="group text-left bg-white border border-[#ece7dc] hover:border-[#1b4332] transition-colors flex flex-col cursor-pointer"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#ece7dc]">
                <ResilientImage
                  src={product.images[0].src}
                  srcSm={product.images[0].srcSm}
                  alt={product.images[0].alt}
                  focalPosition={product.images[0].focalPosition}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#5c5a54]">
                  {product.categoryLabel}
                </span>
                <span className="font-serif text-lg leading-snug text-[#141414]">
                  {product.name}
                </span>
                <span className="text-xs font-medium text-[#1b4332]">
                  {formatProductPrice(product)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Shop by Person */}
      <section className="max-w-6xl mx-auto px-5 md:px-10 pt-20">
        <div className="mb-8 border-b border-[#e5dfd3] pb-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#1b4332] mb-2">
            Shop by Person
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-light mb-5">Who Are You Buying For?</h2>
          <div className="flex flex-wrap gap-2">
            {PERSON_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setActivePerson(group.id)}
                className={`px-4 py-2.5 text-xs uppercase tracking-[0.14em] border transition-colors min-h-[44px] cursor-pointer ${
                  activePerson === group.id
                    ? 'bg-[#102017] text-white border-[#102017]'
                    : 'bg-white text-[#141414] border-[#d6cfc0] hover:border-[#102017]'
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
          <p className="text-sm text-[#4a4a4a] mt-4">{activePersonMeta.note}</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {personProducts.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className="group text-left bg-white border border-[#ece7dc] hover:border-[#1b4332] transition-colors flex flex-col cursor-pointer"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#ece7dc]">
                <ResilientImage
                  src={product.images[0].src}
                  srcSm={product.images[0].srcSm}
                  alt={product.images[0].alt}
                  focalPosition={product.images[0].focalPosition}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#5c5a54]">
                  {product.categoryLabel}
                </span>
                <span className="font-serif text-lg leading-snug text-[#141414]">
                  {product.name}
                </span>
                <span className="text-xs font-medium text-[#1b4332]">
                  {formatProductPrice(product)}
                </span>
              </div>
            </button>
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
