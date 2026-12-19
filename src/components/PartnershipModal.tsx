import { Building2, CheckCircle2, Store, X } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useEffect, useState } from 'react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

interface PartnershipModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PartnershipModal({ isOpen, onClose }: PartnershipModalProps) {
  const [partnerType, setPartnerType] = useState<'corporate' | 'boutique'>('corporate');
  const [contactName, setContactName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [estimatedUnits, setEstimatedUnits] = useState('25–100 pieces');
  const [notes, setNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !organization.trim() || !email.trim()) return;
    const code = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`BC-TRADE-${code}`);
  };

  const resetAndClose = () => {
    if (submittedRef) {
      setContactName('');
      setOrganization('');
      setEmail('');
      setEstimatedUnits('25–100 pieces');
      setNotes('');
    }
    setSubmittedRef(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-0 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Corporate Gifting and Boutique Stockist Inquiries"
      onClick={resetAndClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[100dvh] w-full max-w-[740px] overflow-y-auto bg-white p-6 shadow-2xl sm:max-h-[92vh] sm:p-10"
      >
        <div className="flex items-start justify-between border-b border-black/10 pb-5">
          <div>
            <p className="text-[10px] font-medium tracking-[0.2em] text-[#9A7B3E] uppercase">
              Budderfly Collection · Trade &amp; Corporate Desk
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light text-[#141414]">
              Wholesale &amp; Corporate Gifting
            </h2>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close partnership inquiry"
            className="flex h-9 w-9 items-center justify-center text-[#141414]/65 transition-colors hover:text-[#141414]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submittedRef ? (
          <div className="py-10">
            <div className="flex items-center gap-3 text-[#102017]">
              <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] uppercase">
                Inquiry Logged · Reference #{submittedRef}
              </p>
            </div>
            <h3 className="mt-4 font-serif text-3xl font-light text-[#141414]">
              Thank you, {contactName}.
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#141414]/75">
              Our founder-led studio team has recorded your{' '}
              {partnerType === 'corporate'
                ? 'corporate executive gifting'
                : 'independent boutique stockist'}{' '}
              request for <strong className="font-medium text-[#141414]">{organization}</strong> (
              {estimatedUnits}). A tailored line sheet and studio schedule will be sent to{' '}
              <strong className="font-medium text-[#141414]">{email}</strong> within one business
              day.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-8 inline-flex min-h-[44px] items-center bg-[#102017] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#1B3527]"
            >
              Return to Storefront
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            <p className="text-sm leading-relaxed text-[#141414]/75">
              Whether outfitting a Fortune 500 leadership retreat or curating a neighborhood retail
              rack, every allocation is tailored in small batches from organic cotton fibers.
            </p>

            {/* Track Selector */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPartnerType('corporate')}
                className={`flex items-start gap-3 border p-4 text-left transition-colors ${
                  partnerType === 'corporate'
                    ? 'border-[#102017] bg-[#F7F6F2]'
                    : 'border-black/15 bg-white hover:border-black/35'
                }`}
              >
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#102017]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#141414] uppercase">
                    Corporate &amp; Executive Gifting
                  </p>
                  <p className="mt-1 text-xs text-[#141414]/65">
                    Custom gift kits, brand events &amp; Fortune 500 team allocations.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPartnerType('boutique')}
                className={`flex items-start gap-3 border p-4 text-left transition-colors ${
                  partnerType === 'boutique'
                    ? 'border-[#102017] bg-[#F7F6F2]'
                    : 'border-black/15 bg-white hover:border-black/35'
                }`}
              >
                <Store className="mt-0.5 h-4 w-4 shrink-0 text-[#102017]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#141414] uppercase">
                    Independent Shop &amp; Boutique
                  </p>
                  <p className="mt-1 text-xs text-[#141414]/65">
                    Low-minimum capsule assortments tailored for neighborhood storefronts.
                  </p>
                </div>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="trade-contact-name"
                  className="block text-[11px] font-medium tracking-[0.1em] text-[#141414]/70 uppercase"
                >
                  Your Name *
                </label>
                <input
                  id="trade-contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Morgan Ellis"
                  className="mt-1.5 min-h-[42px] w-full border border-black/20 bg-white px-3.5 text-sm text-[#141414] focus:border-[#102017] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="trade-organization"
                  className="block text-[11px] font-medium tracking-[0.1em] text-[#141414]/70 uppercase"
                >
                  Company or Shop Name *
                </label>
                <input
                  id="trade-organization"
                  type="text"
                  required
                  autoComplete="organization"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Company or Boutique LLC"
                  className="mt-1.5 min-h-[42px] w-full border border-black/20 bg-white px-3.5 text-sm text-[#141414] focus:border-[#102017] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="trade-email"
                  className="block text-[11px] font-medium tracking-[0.1em] text-[#141414]/70 uppercase"
                >
                  Work Email *
                </label>
                <input
                  id="trade-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="buyers@company.com"
                  className="mt-1.5 min-h-[42px] w-full border border-black/20 bg-white px-3.5 text-sm text-[#141414] focus:border-[#102017] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="trade-volume"
                  className="block text-[11px] font-medium tracking-[0.1em] text-[#141414]/70 uppercase"
                >
                  Estimated Volume
                </label>
                <select
                  id="trade-volume"
                  value={estimatedUnits}
                  onChange={(e) => setEstimatedUnits(e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full border border-black/20 bg-white px-3.5 text-sm text-[#141414] focus:border-[#102017] focus:outline-none"
                >
                  <option value="15–25 pieces (Boutique Trial)">15–25 pieces (Boutique Trial)</option>
                  <option value="25–100 pieces">25–100 pieces</option>
                  <option value="100–500 pieces">100–500 pieces</option>
                  <option value="500+ pieces (Enterprise Program)">
                    500+ pieces (Enterprise Program)
                  </option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="trade-notes"
                  className="block text-[11px] font-medium tracking-[0.1em] text-[#141414]/70 uppercase"
                >
                  Silhouettes, Timeline or Packaging Notes
                </label>
                <textarea
                  id="trade-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us your target launch date, garment mix, or custom presentation needs..."
                  className="mt-1.5 w-full border border-black/20 bg-white px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#102017] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex min-h-[48px] w-full items-center justify-center bg-[#102017] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#1B3527]"
            >
              Request Line Sheet &amp; Allocation
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
