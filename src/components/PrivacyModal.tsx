import { Lock, ShieldCheck, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import { BotanicalMark } from './BotanicalMark';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRIVACY_CHAPTERS = [
  {
    code: '01',
    title: 'Client Discretion & Measured Collection',
    body: 'Budderfly Collection collects only the personal details strictly required to fulfill tailored garment orders, prepare complimentary organic dust bags, and deliver requested styling notes—specifically your name, delivery destination, preferred contact email, and telephone number.',
  },
  {
    code: '02',
    title: 'Atelier Payment Integrity & Local Safeguards',
    body: 'All checkout details are handled over encrypted transport channels. Payment selections and local order histories stored in your browser remain strictly on your device so returning clients may revisit sizing or receipts privately at any hour.',
  },
  {
    code: '03',
    title: 'Zero Third-Party Data Brokerage',
    body: "We do not sell, rent, trade, or syndicate client profiles, purchase preferences, or email addresses to external advertising brokers or data aggregators. The Collector's Dispatch invitations are issued exclusively by Budderfly Collection.",
  },
  {
    code: '04',
    title: 'Minimal Telemetry & Cookie Restraint',
    body: 'Our digital flagship operates without invasive behavioral surveillance trackers. Essential storage is reserved solely for preserving your shopping bag, saved pieces, and stated wardrobe preferences between sessions.',
  },
  {
    code: '05',
    title: 'Global & Regional Client Rights',
    body: 'Under California (CCPA/CPRA), European (GDPR), and international privacy standards, clients retain full authority to inspect, amend, export, or erase personal records at any moment by contacting concierge@budderflycollection.com.',
  },
];

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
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
            Every Budderfly Collection garment is guided by quiet restraint—and our stewardship of
            your personal information follows that exact house discipline.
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
              Direct inquiries: concierge@budderflycollection.com · Los Angeles &amp; Malibu Atelier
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
