import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { STORE_CONFIG } from '../config/storeConfig';
import { subscribeToDispatch } from '../lib/leads';
import { CategoryFilter } from '../types/store';
import { BotanicalMark } from './BotanicalMark';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  onOpenSection: (cat: CategoryFilter) => void;
  onOpenDiscover: () => void;
  onOpenElephantWorld: () => void;
  onOpenPartnership: () => void;
  onOpenPrivacy: () => void;
  onOpenQuiz: () => void;
  onOpenSizeGuide: () => void;
}

export function Footer({
  onOpenSection,
  onOpenDiscover,
  onOpenElephantWorld,
  onOpenPartnership,
  onOpenPrivacy,
  onOpenQuiz,
  onOpenSizeGuide,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribeError, setSubscribeError] = useState<string | null>(null);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    setSubscribeError(null);

    try {
      await subscribeToDispatch(trimmed);
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      if (err instanceof Error && err.message === 'VALIDATION_EMAIL') {
        setSubscribeError('Please enter a valid email address.');
      } else {
        setSubscribeError(
          `We could not save your signup right now. Please try again or email ${STORE_CONFIG.brand.supportEmail}.`
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="section-lazy relative border-t border-black/15 bg-[#102017] text-white">
      {/* Animated Top Hairline Trace */}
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

      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-10 sm:py-16">
        {/* Structured Editorial 4-Column Directory with Clean Vertical Dividers */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-0">
          {/* Column 1: Client Services & Care */}
          <div className="lg:col-span-3 lg:pr-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C5A567] uppercase">
              Client Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('all')}
                  className="text-left hover:text-white"
                >
                  Browse All Pieces
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenQuiz} className="text-left hover:text-white">
                  Style &amp; Gift Concierge
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDiscover}
                  className="text-left hover:text-white"
                >
                  Craft &amp; Production Standards
                </button>
              </li>
              <li>{STORE_CONFIG.etsy.freeShippingSummary}</li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="text-left hover:text-white"
                >
                  Size Chart &amp; Fit Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="text-left hover:text-white"
                >
                  Organic Textile Care &amp; Washing
                </button>
              </li>
              <li>Protected Checkout via Etsy</li>
            </ul>
          </div>

          {/* Column 2: Collections */}
          <div className="lg:col-span-2 lg:border-l lg:border-white/15 lg:px-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C5A567] uppercase">
              Collections
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('launch-harvest')}
                  className="text-left hover:text-white"
                >
                  Signature Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('elephant-shop')}
                  className="text-left hover:text-white"
                >
                  The Elephant Shop
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('wildlife')}
                  className="text-left hover:text-white"
                >
                  Wildlife Preservation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('polos-hats')}
                  className="text-left hover:text-white"
                >
                  Polos &amp; Hats
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('fleece')}
                  className="text-left hover:text-white"
                >
                  Heavyweight Hoodies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('tees')}
                  className="text-left hover:text-white"
                >
                  Tailored Tees
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: World of Budderfly */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/15 lg:px-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C5A567] uppercase">
              World of Budderfly
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/80">
              <li>
                <button
                  type="button"
                  onClick={onOpenElephantWorld}
                  className="text-left hover:text-white"
                >
                  Budderfly Elephant Chronicles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDiscover}
                  className="text-left hover:text-white"
                >
                  Discover Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('wildlife')}
                  className="text-left hover:text-white"
                >
                  Habitat Stewardship
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenQuiz} className="text-left hover:text-white">
                  Style &amp; Gift Quiz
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
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-left hover:text-white"
                >
                  Our Privacy Code
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: The Collector's Dispatch Newsletter */}
          <div className="sm:col-span-2 lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C5A567] uppercase">
              The Collector&apos;s Dispatch
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF8F4]/78">
              Receive private invitations to archival releases, heavyweight fleece, and Wildlife
              Preservation editions.
            </p>

            {subscribed ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex items-center gap-2 border border-[#FAF8F4]/25 bg-[#FAF8F4]/10 px-4 py-3 text-xs text-[#FAF8F4]"
              >
                <Check className="h-4 w-4 shrink-0 text-[#C5A567]" aria-hidden="true" />
                <span>
                  Welcome to The Collector&apos;s Dispatch. Early invitations to upcoming seasonal
                  capsules will arrive in your inbox.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5">
                <div className="flex">
                  <label className="sr-only" htmlFor="newsletter-email">
                    Enter email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    disabled={isSubmitting}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (subscribeError) setSubscribeError(null);
                    }}
                    placeholder="ENTER EMAIL ADDRESS"
                    className="min-h-[44px] flex-1 border border-[#FAF8F4]/30 border-r-0 bg-white px-4 text-xs tracking-[0.06em] text-[#141414] placeholder:text-[#141414]/45 focus:outline-none disabled:opacity-65"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-h-[44px] shrink-0 border border-[#FAF8F4]/30 bg-[#0A140F] px-6 text-[11px] font-semibold tracking-[0.14em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#1A3325] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? 'Saving…' : 'Submit'}
                  </button>
                </div>
                {subscribeError && (
                  <p
                    role="alert"
                    className="mt-2.5 text-xs leading-relaxed text-[#F2C6B8]"
                  >
                    {subscribeError}
                  </p>
                )}
              </form>
            )}

            <p className="mt-4 text-xs leading-relaxed text-[#FAF8F4]/65">
              Click to review{' '}
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="underline underline-offset-4 transition-colors hover:text-white"
              >
                Our Privacy Code
              </button>{' '}
              or reach our{' '}
              <button
                type="button"
                onClick={onOpenPartnership}
                className="underline underline-offset-4 transition-colors hover:text-white"
              >
                client atelier
              </button>
              .
            </p>
          </div>
        </div>

        {/* House Brand Mark & Social Channels Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-[#FAF8F4]/15 pt-8 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-3">
              <BotanicalMark className="h-6 w-6" />
              <p className="font-serif text-lg font-normal tracking-[0.22em] uppercase sm:text-xl sm:tracking-[0.24em]">
                BUDDERFLY COLLECTION
              </p>
            </div>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-white/65">
              Homegrown Couture crafted from sustainable harvests and organic cotton blends.
              Tailored apparel, accessories, wildlife preservation editions, and studio prints built
              with restraint.
            </p>
          </div>

          <SocialLinks variant="dark" />
        </div>

        {/* Bottom Copyright & Founding Year Sign-Off */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#FAF8F4]/12 pt-6 text-xs text-[#FAF8F4]/60 sm:flex-row sm:items-center">
          <p>© Budderfly Collection · Homegrown Couture. All rights reserved.</p>
          <p>Sustainable Harvests · Organic Blends · Est. 2020</p>
        </div>
      </div>
    </footer>
  );
}
