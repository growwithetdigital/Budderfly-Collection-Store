import React, { useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/catalog';
import { SITE_CONFIG } from '../config/siteConfig';

interface FaqViewProps {
  onBack: () => void;
}

export const FaqView: React.FC<FaqViewProps> = ({ onBack }) => {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#141414] pb-20">
      <section className="bg-[#102017] text-[#f5f2eb] py-16 md:py-24 px-5 md:px-10">
        <div className="max-w-4xl mx-auto">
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
          <h1 className="font-serif text-4xl sm:text-5xl font-light tracking-tight mb-4">
            Questions &amp; Answers
          </h1>
          <p className="text-sm sm:text-base text-[#e6e1d5] max-w-2xl leading-relaxed">
            Plain answers about shipping, sizing, made-to-order timing, returns, and checking out on Etsy.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 md:px-10 pt-14">
        <div className="divide-y divide-[#dfd8c8] border-y border-[#dfd8c8]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-2">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left min-h-[52px] cursor-pointer"
                >
                  <span className="font-serif text-xl sm:text-2xl text-[#141414]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#1b4332] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 pr-8 text-sm sm:text-base text-[#3d3d3d] leading-relaxed">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-14 p-7 bg-white border border-[#e5dfd3] text-center space-y-3">
          <p className="text-sm text-[#2d2d2d]">{SITE_CONFIG.trustBlock}</p>
          <p className="text-xs text-[#595959]">
            Still have a question? Email{' '}
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="underline text-[#1b4332] hover:text-[#102017]"
            >
              {SITE_CONFIG.supportEmail}
            </a>{' '}
            or message us directly on Etsy.
          </p>
          <p className="font-serif italic text-lg text-[#102017] pt-2">{SITE_CONFIG.houseLine}</p>
        </div>
      </section>
    </main>
  );
};
