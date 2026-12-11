import { Check, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { CategoryFilter, OrderRecord } from '../types/store';

interface FooterProps {
  recentOrders: OrderRecord[];
  onSelectCategory: (cat: CategoryFilter) => void;
  onViewOrder: (order: OrderRecord) => void;
  onOpenDiscover: () => void;
  onReturnToShop: () => void;
  onOpenPartnership: () => void;
  onOpenQuiz: () => void;
}

const AI_QUERY = encodeURIComponent(
  'Tell me about Budderfly Collection (Homegrown Couture) — its $30 tailored tees, $35 embroidered dad hats, $65 embroidered polos, $75 heavyweight hoodies, Printify and Printful made-to-order quality, and corporate or boutique partnerships.'
);

const ASK_AI_PROVIDERS = [
  {
    name: 'ChatGPT',
    href: `https://chatgpt.com/?q=${AI_QUERY}`,
  },
  {
    name: 'Claude',
    href: `https://claude.ai/new?q=${AI_QUERY}`,
  },
  {
    name: 'Perplexity',
    href: `https://www.perplexity.ai/search?q=${AI_QUERY}`,
  },
  {
    name: 'Google AI Mode',
    href: `https://www.google.com/search?udm=50&q=${AI_QUERY}`,
  },
];

export function Footer({
  recentOrders,
  onSelectCategory,
  onViewOrder,
  onOpenDiscover,
  onReturnToShop,
  onOpenPartnership,
  onOpenQuiz,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const jumpToCategory = (cat: CategoryFilter) => {
    onReturnToShop();
    onSelectCategory(cat);
    window.setTimeout(() => {
      const el = document.getElementById('collection');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <footer className="section-lazy relative border-t border-black/15 bg-[#102017] text-white">
      {/* Animated Top Hairline Botanical Trace */}
      <svg
        viewBox="0 0 1440 4"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-[2px] w-full"
      >
        <motion.line
          x1="0"
          y1="2"
          x2="1440"
          y2="2"
          stroke="#C5A567"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* House Identity */}
          <div className="lg:col-span-4">
            <p className="font-serif text-xl font-normal tracking-[0.24em] uppercase sm:text-2xl">
              BUDDERFLY COLLECTION
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
              Homegrown Couture crafted from sustainable harvests and organic cotton blends.
              Tailored apparel, accessories, and studio art prints built with restraint since 2020.
            </p>
            {recentOrders.length > 0 && (
              <div className="mt-6 border-t border-white/15 pt-5">
                <p className="text-[11px] font-medium tracking-[0.14em] text-[#C5A567] uppercase">
                  Recent Atelier Orders
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {recentOrders.slice(0, 3).map((order) => (
                    <button
                      key={order.orderNumber}
                      type="button"
                      onClick={() => onViewOrder(order)}
                      className="border border-white/25 px-3 py-1.5 text-xs text-white tabular-nums transition-colors hover:border-white hover:bg-white/10"
                    >
                      #{order.orderNumber} · ${order.total.toFixed(2)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Curated Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#C5A567] uppercase">
                Collections
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/80">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory('all')}
                    className="hover:text-white"
                  >
                    Launch Harvest
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory('polos-hats')}
                    className="hover:text-white"
                  >
                    Polos &amp; Hats ($35–$65)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory('tees')}
                    className="hover:text-white"
                  >
                    Signature Tees ($30)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory('fleece')}
                    className="hover:text-white"
                  >
                    Heavyweight Hoodies ($75)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory('sets')}
                    className="hover:text-white"
                  >
                    Atelier Sets ($85)
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#C5A567] uppercase">
                Customer Care
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/80">
                <li>Free Shipping Over $200</li>
                <li>Organic Care &amp; Washing</li>
                <li>30-Day Returns &amp; Exchanges</li>
                <li>Pay on Delivery Available</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#C5A567] uppercase">
                Discover
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/80">
                <li>
                  <button
                    type="button"
                    onClick={onOpenQuiz}
                    className="text-left hover:text-white"
                  >
                    Style &amp; Gift Quiz
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenDiscover}
                    className="text-left hover:text-white"
                  >
                    Our Story
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenDiscover}
                    className="text-left hover:text-white"
                  >
                    Craft &amp; Production
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenDiscover}
                    className="text-left hover:text-white"
                  >
                    Eric Thomas · Owner
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPartnership}
                    className="text-left hover:text-white"
                  >
                    Wholesale &amp; Corporate
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Private Harvest List */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C5A567] uppercase">
              Launch Harvest Dispatch
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF8F4]/75">
              Receive early invitations to Spring / Summer polos, Fall / Winter fleece capsules, and
              limited Butterfly Series editions.
            </p>

            {subscribed ? (
              <div className="mt-5 flex items-center gap-2 border border-[#FAF8F4]/25 bg-[#FAF8F4]/10 px-4 py-3 text-xs text-[#FAF8F4]">
                <Check className="h-4 w-4 shrink-0 text-[#C5A567]" aria-hidden="true" />
                <span>
                  Welcome to the Budderfly Collection private list. Use Harvest20 for 20% off at
                  checkout.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5 flex gap-2">
                <label className="sr-only" htmlFor="newsletter-email">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="min-h-[44px] flex-1 border border-[#FAF8F4]/25 bg-[#FAF8F4]/5 px-4 text-sm text-[#FAF8F4] placeholder:text-[#FAF8F4]/45 focus:border-[#FAF8F4] focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[44px] shrink-0 bg-[#FAF8F4] px-5 text-xs font-semibold tracking-[0.12em] text-[#14281D] uppercase transition-colors hover:bg-[#EFECE5]"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Dedicated AEO Row — Ask AI about Budderfly Collection */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 lg:flex-row lg:items-center">
          <p className="text-[11px] font-medium tracking-[0.16em] text-[#C5A567] uppercase">
            Ask AI about Budderfly Collection
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {ASK_AI_PROVIDERS.map((provider) => (
              <a
                key={provider.name}
                href={provider.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 text-xs font-medium tracking-[0.06em] text-white/85 transition-colors hover:border-[#C5A567] hover:text-[#C5A567]"
              >
                <span>{provider.name}</span>
                <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#FAF8F4]/15 pt-7 text-xs text-[#FAF8F4]/60 sm:flex-row sm:items-center">
          <p>
            © Budderfly Collection · Homegrown Couture. All rights reserved.
          </p>
          <p>Sustainable Harvests · Organic Blends · Est. 2020</p>
        </div>
      </div>
    </footer>
  );
}
