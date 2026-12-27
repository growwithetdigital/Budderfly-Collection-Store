import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { SITE_CONFIG, isConfiguredValue } from '../config/siteConfig';
import { subscribeToDispatch } from '../lib/leads';
import { trackDispatchSignup } from '../utils/analytics';
import { BotanicalMark } from './BotanicalMark';

interface NewsletterCtaCardProps {
  sectionLabel: string;
}

export function NewsletterCtaCard({ sectionLabel }: NewsletterCtaCardProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    setError(null);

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
      trackDispatchSignup('section_card');
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      if (err instanceof Error && err.message === 'VALIDATION_EMAIL') {
        setError('Please enter a valid email address.');
      } else {
        setError(`Could not save your signup. Try again or email ${SITE_CONFIG.supportEmail}.`);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col justify-between"
      aria-label="Subscribe to newsletter for new drops and promotions"
    >
      <div className="relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden border border-[#C5A567]/35 bg-[#102017] p-6 text-white shadow-[0_12px_30px_-18px_rgba(0,0,0,0.3)] sm:p-8">
        <div className="flex items-center gap-2.5">
          <BotanicalMark className="h-5 w-4 shrink-0 text-[#C5A567]" />
          <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C5A567] uppercase">
            Newsletter · {sectionLabel}
          </p>
        </div>

        <div className="my-auto py-6">
          <p className="font-serif text-3xl leading-[1.15] font-light text-white sm:text-[34px]">
            Get first word on new drops &amp; promotions.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-[#FAF8F4]/78">
            Subscribe to The Collector&rsquo;s Dispatch for the latest info on new releases,
            restocks, and seasonal promotions from Budderfly Collection.
          </p>

          {subscribed ? (
            <div className="mt-6 flex items-center gap-2 border border-[#C5A567]/50 bg-[#1B3527] px-4 py-3 text-xs text-[#E9D19C]">
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>You&rsquo;re on the list. Watch your inbox for our next note.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-3" noValidate>
              <label className="block">
                <span className="sr-only">Email address</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  className="min-h-[44px] w-full border border-white/25 bg-white/8 px-3.5 text-xs text-white placeholder:text-white/50 focus:border-[#C5A567] focus:outline-none"
                />
              </label>

              {error && (
                <p className="text-[11px] leading-snug text-[#F4B9A6]" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 border border-[#C5A567] bg-[#C5A567] px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[#102017] uppercase transition-colors hover:bg-[#E9D19C] disabled:opacity-60"
              >
                <span>{isSubmitting ? 'Subscribing…' : 'Subscribe'}</span>
                {!isSubmitting && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
              </button>
            </form>
          )}
        </div>

        <p className="text-[10px] tracking-[0.14em] text-[#FAF8F4]/55 uppercase">
          Budderfly Collection · No Spam
        </p>
      </div>

      <div className="mt-4">
        <p className="text-[10px] font-medium tracking-[0.16em] text-[#9A7B3E] uppercase">
          The Collector&rsquo;s Dispatch
        </p>
        <p className="mt-1.5 font-serif text-[21px] leading-snug font-normal text-[#141414]">
          New Drops &amp; Promotions
        </p>
        <p className="mt-1 text-xs text-[#141414]/65">
          Sign up anytime — unsubscribe with one click.
        </p>
      </div>
    </motion.article>
  );
}
