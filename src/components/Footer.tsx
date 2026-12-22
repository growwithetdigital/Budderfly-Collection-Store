import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { SITE_CONFIG, isConfiguredValue } from '../config/siteConfig';
import { subscribeToDispatch } from '../lib/leads';
import type { CategoryFilter } from '../types/store';
import { trackDispatchSignup } from '../utils/analytics';
import { BotanicalMark } from './BotanicalMark';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  onOpenSection: (cat: CategoryFilter) => void;
  onOpenDiscover: () => void;
  onOpenGiftGuide: () => void;
  onOpenFaq: () => void;
  onOpenElephantWorld: () => void;
  onOpenPartnership: () => void;
  onOpenPrivacy: () => void;
  onOpenQuiz: () => void;
  onOpenSizeGuide: () => void;
}

export function Footer({
  onOpenSection,
  onOpenDiscover,
  onOpenGiftGuide,
  onOpenFaq,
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
      const tasks: Promise<unknown>[] = [subscribeToDispatch(trimmed)];
      if (isConfiguredValue(SITE_CONFIG.kitFormUrl)) {
        const body = new FormData();
        body.append('email_address', trimmed);
        tasks.push(
          fetch(SITE_CONFIG.kitFormUrl, {
            method: 'POST',
            mode: 'no-cors',
            body,
          })
        );
      }
      const results = await Promise.allSettled(tasks);
      if (results[0].status === 'rejected') {
        throw results[0].reason;
      }
      trackDispatchSignup('footer');
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      if (err instanceof Error && err.message === 'VALIDATION_EMAIL') {
        setSubscribeError('Please enter a valid email address.');
      } else {
        setSubscribeError(
          `We could not save your signup right now. Please try again or email ${SITE_CONFIG.supportEmail}.`
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer
      id="dispatch-signup"
      className="section-lazy relative border-t border-black/15 bg-[#102017] text-white"
    >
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
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-0">
          {/* Column 1: Help & Ordering */}
          <div className="lg:col-span-3 lg:pr-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C5A567] uppercase">
              Help &amp; Ordering
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('all')}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Browse All Pieces
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenFaq}
                  className="text-left hover:text-white cursor-pointer"
                >
                  FAQ &amp; Shipping
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Size Chart &amp; Fit Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenGiftGuide}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Gift Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenQuiz}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Style &amp; Gift Quiz
                </button>
              </li>
              <li>{SITE_CONFIG.announcementText}</li>
            </ul>
          </div>

          {/* Column 2: Shop Categories */}
          <div className="lg:col-span-2 lg:border-l lg:border-white/15 lg:px-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C5A567] uppercase">
              Shop
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('tees')}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Tees
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('hoodies-fleece')}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Hoodies &amp; Fleece
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('polo-knitwear')}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Polo &amp; Knitwear
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('headwear')}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Headwear
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('jackets')}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Jackets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('home')}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Budderfly at Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenSection('accessories')}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Accessories
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Budderfly Collection */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/15 lg:px-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C5A567] uppercase">
              Budderfly Collection
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/80">
              <li>
                <button
                  type="button"
                  onClick={onOpenDiscover}
                  className="text-left hover:text-white cursor-pointer"
                >
                  About &amp; House Journal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenElephantWorld}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Elephant Chronicles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPartnership}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Wholesale &amp; Group Gifts
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-left hover:text-white cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}`}
                  className="hover:text-white"
                >
                  {SITE_CONFIG.supportEmail}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: The Collector's Dispatch Newsletter */}
          <div className="sm:col-span-2 lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C5A567] uppercase">
              The Collector&apos;s Dispatch
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF8F4]/80">
              A short note every two weeks with early access to new drops and updates. No spam and
              no discount codes.
            </p>

            {subscribed ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex items-center gap-2 border border-[#FAF8F4]/25 bg-[#FAF8F4]/10 px-4 py-3 text-xs text-[#FAF8F4]"
              >
                <Check className="h-4 w-4 shrink-0 text-[#C5A567]" aria-hidden="true" />
                <span>You are on the list. Thank you for being here early.</span>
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
                    className="min-h-[44px] shrink-0 border border-[#FAF8F4]/30 bg-[#0A140F] px-6 text-[11px] font-semibold tracking-[0.14em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#1A3325] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? 'Saving…' : 'Join'}
                  </button>
                </div>
                {subscribeError && (
                  <p role="alert" className="mt-2.5 text-xs leading-relaxed text-[#F2C6B8]">
                    {subscribeError}
                  </p>
                )}
              </form>
            )}

            <p className="mt-4 text-xs leading-relaxed text-[#FAF8F4]/65">
              Read our{' '}
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="underline underline-offset-4 transition-colors hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>{' '}
              or contact our{' '}
              <button
                type="button"
                onClick={onOpenPartnership}
                className="underline underline-offset-4 transition-colors hover:text-white cursor-pointer"
              >
                wholesale desk
              </button>
              .
            </p>
          </div>
        </div>

        {/* House Brand Mark & Social Channels */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-[#FAF8F4]/15 pt-8 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-3">
              <BotanicalMark className="h-6 w-6" />
              <p className="font-serif text-lg font-normal tracking-[0.22em] uppercase sm:text-xl sm:tracking-[0.24em]">
                BUDDERFLY COLLECTION
              </p>
            </div>
            <p className="mt-2 max-w-xl font-serif italic text-base leading-relaxed text-[#E9D19C]">
              {SITE_CONFIG.houseLine}
            </p>
            <p className="mt-1 text-xs text-white/70">{SITE_CONFIG.socialHandle}</p>
          </div>

          <SocialLinks variant="dark" />
        </div>

        {/* Bottom Copyright & Brand Line */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#FAF8F4]/12 pt-6 text-xs text-[#FAF8F4]/65 sm:flex-row sm:items-center">
          <p>{SITE_CONFIG.footerTagline}</p>
          <p>© {new Date().getFullYear()} Budderfly Collection. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
