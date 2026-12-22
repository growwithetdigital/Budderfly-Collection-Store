import { Lock, ShieldCheck, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { BotanicalMark } from './BotanicalMark';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRIVACY_CHAPTERS = [
  {
    code: '01',
    title: 'What We Collect',
    body: 'Budderfly Collection only collects what you choose to send — your email if you join The Collector’s Dispatch, questions sent to the concierge chat, or details submitted for wholesale and group gifts.',
  },
  {
    code: '02',
    title: 'Etsy Checkout & Security',
    body: 'Every purchase happens on Etsy through Etsy’s encrypted checkout. Your payment info never passes through or stays on this website.',
  },
  {
    code: '03',
    title: 'We Never Sell Your Info',
    body: 'We do not sell, rent, or trade email addresses or shopper details to advertisers or data brokers. The Collector’s Dispatch emails come only from Budderfly Collection.',
  },
  {
    code: '04',
    title: 'Cookies & Basic Analytics',
    body: 'We keep tracking simple. Local browser storage saves your liked items and popup preference. When enabled, basic Google Analytics 4 helps us see which pages and Etsy links people click.',
  },
  {
    code: '05',
    title: 'Your Privacy Rights',
    body: 'Under California (CCPA/CPRA) and international privacy laws, you can ask to view, update, or delete your info anytime by emailing concierge@budderflycollection.com.',
  },
];

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-0 backdrop-blur-xs sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Budderfly Collection Privacy Code"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[100dvh] w-full max-w-[820px] overflow-y-auto bg-[#FAF8F4] text-[#141414] shadow-2xl sm:max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/10 bg-[#102017] px-6 py-5 text-white sm:px-9">
          <div className="flex items-center gap-3">
            <BotanicalMark className="h-5 w-5" />
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#C5A567] uppercase">
                Budderfly Collection · House Governance
              </p>
              <h2 className="mt-0.5 font-serif text-2xl font-light sm:text-3xl">
                Our Privacy Code
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Privacy Code"
            className="flex h-9 w-9 items-center justify-center border border-white/20 text-white/80 transition-colors hover:border-white hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Editorial Preamble */}
        <div className="border-b border-black/10 bg-white px-6 py-8 sm:px-10">
          <div className="flex flex-wrap items-center gap-4 text-[10px] font-semibold tracking-[0.18em] text-[#1B4332] uppercase">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Client Confidentiality Charter
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Global Data Stewardship
            </span>
          </div>
          <p className="mt-4 font-serif text-xl leading-relaxed font-light text-[#141414] sm:text-2xl">
            We keep your information simple and private. You browse here, and checkout happens securely on Etsy.
          </p>
        </div>

        {/* Chapters */}
        <div className="divide-y divide-black/10 px-6 py-4 sm:px-10">
          {PRIVACY_CHAPTERS.map((chapter) => (
            <section key={chapter.code} className="py-6">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-2xl font-light text-[#C5A567]">
                  {chapter.code}
                </span>
                <h3 className="font-serif text-xl font-normal text-[#141414] sm:text-2xl">
                  {chapter.title}
                </h3>
              </div>
              <p className="mt-2.5 pl-8 text-sm leading-relaxed text-[#141414]/80">
                {chapter.body}
              </p>
            </section>
          ))}
        </div>

        {/* Footer Sign-Off */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-black/10 bg-[#F3EFE6] px-6 py-6 sm:flex-row sm:items-center sm:px-10">
          <div className="text-xs leading-relaxed text-[#141414]/75">
            <p className="font-semibold tracking-[0.14em] text-[#102017] uppercase">
              Client Privacy Concierge
            </p>
            <p className="mt-0.5">
              Questions: concierge@budderflycollection.com · Playa del Rey, California
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] shrink-0 bg-[#102017] px-6 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#1B3527]"
          >
            Acknowledge &amp; Return
          </button>
        </div>
      </motion.div>
    </div>
  );
}
