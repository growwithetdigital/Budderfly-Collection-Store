import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG, isConfiguredValue } from '../config/siteConfig';
import { subscribeToDispatch } from '../lib/leads';
import { trackDispatchSignup } from '../utils/analytics';

const STORAGE_KEY = 'budderfly_dispatch_popup_dismissed_v2';

export const DispatchPopup: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === 'true') return;
    } catch {
      // ignore storage errors
    }

    // Delayed popup — never shows immediately on page load
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 28000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleClose = () => {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) return;

    setStatus('submitting');
    try {
      const promises: Promise<unknown>[] = [subscribeToDispatch(cleaned)];
      if (isConfiguredValue(SITE_CONFIG.kitFormUrl)) {
        const body = new FormData();
        body.append('email_address', cleaned);
        promises.push(
          fetch(SITE_CONFIG.kitFormUrl, {
            method: 'POST',
            mode: 'no-cors',
            body,
          })
        );
      }
      await Promise.allSettled(promises);
      trackDispatchSignup('popup');
      setStatus('done');
      try {
        localStorage.setItem(STORAGE_KEY, 'true');
      } catch {
        // ignore
      }
    } catch {
      setStatus('error');
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dispatch-popup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative w-full max-w-md bg-[#faf9f6] text-[#141414] border border-[#d8d0c0] p-7 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close newsletter signup"
          className="absolute top-3 right-3 p-2.5 text-[#3a3a3a] hover:text-[#102017] min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-[11px] uppercase tracking-[0.2em] text-[#1b4332] mb-2">
          Every Two Weeks
        </p>
        <h2
          id="dispatch-popup-title"
          className="font-serif text-3xl font-light text-[#102017] mb-3 pr-8"
        >
          The Collector’s Dispatch
        </h2>
        <p className="text-sm text-[#424242] leading-relaxed mb-6">
          Short notes every two weeks with early access to new drops and updates from Eric. No spam, no discount codes.
        </p>

        {status === 'done' ? (
          <div className="space-y-4">
            <p className="text-sm text-[#1b4332] font-medium">
              You’re on the list. Thank you for being here early.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3 bg-[#102017] text-white text-xs uppercase tracking-[0.18em] min-h-[44px] cursor-pointer"
            >
              Back to Browsing
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <label htmlFor="dispatch-popup-email" className="sr-only">
              Email address
            </label>
            <input
              id="dispatch-popup-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 bg-white border border-[#cfc7b6] text-sm text-[#141414] focus:outline-none focus:border-[#102017] min-h-[44px]"
            />
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full py-3 bg-[#102017] hover:bg-[#1b4332] text-white text-xs uppercase tracking-[0.18em] transition-colors min-h-[44px] cursor-pointer disabled:opacity-60"
            >
              {status === 'submitting' ? 'Joining…' : 'Join the Dispatch'}
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="w-full py-2 text-xs text-[#666] hover:text-[#141414] min-h-[40px] cursor-pointer"
            >
              No thanks
            </button>
            {status === 'error' && (
              <p className="text-xs text-red-700">
                Could not save your email right now. Please try again shortly.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
};
