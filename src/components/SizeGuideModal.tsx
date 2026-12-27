import { Droplets, Ruler, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { BotanicalMark } from './BotanicalMark';

export type SizeGuideTab = 'tops' | 'fleece' | 'headwear';

interface SizeGuideModalProps {
  isOpen: boolean;
  initialTab?: SizeGuideTab;
  onClose: () => void;
}

interface MeasurementRow {
  size: string;
  chestIn: [number, number];
  lengthIn: number;
  shoulderIn: number;
}

const TOPS_ROWS: MeasurementRow[] = [
  { size: 'XS', chestIn: [34, 36], lengthIn: 27, shoulderIn: 16.5 },
  { size: 'S', chestIn: [36, 38], lengthIn: 28, shoulderIn: 17.5 },
  { size: 'M', chestIn: [39, 41], lengthIn: 29, shoulderIn: 18.5 },
  { size: 'L', chestIn: [42, 44], lengthIn: 30, shoulderIn: 19.5 },
  { size: 'XL', chestIn: [45, 48], lengthIn: 31, shoulderIn: 20.5 },
  { size: '2XL', chestIn: [49, 52], lengthIn: 32, shoulderIn: 21.5 },
  { size: '3XL', chestIn: [53, 56], lengthIn: 33, shoulderIn: 22.5 },
];

const FLEECE_ROWS: MeasurementRow[] = [
  { size: 'XS', chestIn: [35, 37], lengthIn: 26.5, shoulderIn: 18.5 },
  { size: 'S', chestIn: [38, 40], lengthIn: 27.5, shoulderIn: 19.5 },
  { size: 'M', chestIn: [41, 43], lengthIn: 28.5, shoulderIn: 20.5 },
  { size: 'L', chestIn: [44, 46], lengthIn: 29.5, shoulderIn: 21.5 },
  { size: 'XL', chestIn: [47, 50], lengthIn: 30.5, shoulderIn: 22.5 },
  { size: '2XL', chestIn: [51, 54], lengthIn: 31.5, shoulderIn: 23.5 },
  { size: '3XL', chestIn: [55, 58], lengthIn: 32.5, shoulderIn: 24.5 },
];

function toCm(inches: number): string {
  return (inches * 2.54).toFixed(1).replace(/\.0$/, '');
}

function formatRange(range: [number, number], unit: 'in' | 'cm'): string {
  return unit === 'in'
    ? `${range[0]}–${range[1]}"`
    : `${toCm(range[0])}–${toCm(range[1])} cm`;
}

function formatSingle(val: number, unit: 'in' | 'cm'): string {
  return unit === 'in' ? `${val}"` : `${toCm(val)} cm`;
}

export function SizeGuideModal({
  isOpen,
  initialTab = 'tops',
  onClose,
}: SizeGuideModalProps) {
  const [activeTab, setActiveTab] = useState<SizeGuideTab>(initialTab);
  const [unit, setUnit] = useState<'in' | 'cm'>('in');

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const rows = activeTab === 'fleece' ? FLEECE_ROWS : TOPS_ROWS;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/65 p-0 backdrop-blur-xs sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[100dvh] w-full max-w-[820px] overflow-y-auto bg-[#FAF8F4] text-[#141414] shadow-2xl sm:max-h-[90vh]"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#C5A567]/30 bg-[#102017] px-6 py-5 text-white sm:px-8">
          <div className="flex items-center gap-3">
            <BotanicalMark className="h-5 w-4 shrink-0" />
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#C5A567] uppercase">
                Budderfly Collection · Fit &amp; Textile Care
              </p>
              <h2 id="size-guide-title" className="mt-0.5 font-serif text-2xl font-light sm:text-3xl">
                Size Chart &amp; Fit Guide
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="flex h-9 w-9 cursor-pointer items-center justify-center text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A567]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-7 p-6 sm:p-8">
          {/* Category Tabs & Unit Switcher */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#102017]/12 pb-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Garment category">
              {(
                [
                  { id: 'tops', label: 'Tees, Polos & Knits' },
                  { id: 'fleece', label: 'Hoodies & Fleece' },
                  { id: 'headwear', label: 'Headwear & Care' },
                ] as const
              ).map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`cursor-pointer border px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                      selected
                        ? 'border-[#102017] bg-[#102017] text-[#FAF8F4]'
                        : 'border-[#102017]/20 bg-white text-[#141414]/75 hover:border-[#102017] hover:text-[#141414]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab !== 'headwear' && (
              <div className="inline-flex w-fit border border-[#102017]/20 bg-white">
                {(['in', 'cm'] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    aria-pressed={unit === u}
                    onClick={() => setUnit(u)}
                    className={`cursor-pointer px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                      unit === u
                        ? 'bg-[#102017] text-[#FAF8F4]'
                        : 'text-[#141414]/70 hover:text-[#141414]'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            )}
          </div>

          {activeTab === 'headwear' ? (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-[#102017]/12 bg-white p-5">
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-[#9A7B3E] uppercase">
                    Embroidered Caps &amp; Snapbacks
                  </p>
                  <p className="mt-2 font-serif text-xl text-[#141414]">Adjustable One Size</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#141414]/75">
                    Low-to-mid profile brushed twill crown with rear strap adjuster fitting most
                    head sizes from 21.5&quot; to 24&quot; (54.5–61 cm).
                  </p>
                </div>

                <div className="border border-[#102017]/12 bg-white p-5">
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-[#9A7B3E] uppercase">
                    Cuffed Rib Beanies
                  </p>
                  <p className="mt-2 font-serif text-xl text-[#141414]">Flexible Rib Knit</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#141414]/75">
                    Turn-up cuff that holds its shape after wear. Note: the Organic Leaf Beanie
                    runs snug/small — keep that in mind if you prefer a looser fit.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="overflow-x-auto border border-[#102017]/15 bg-white">
                <table className="w-full min-w-[460px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#102017]/15 bg-[#F4F1EA] text-[10px] font-semibold tracking-[0.16em] text-[#102017] uppercase">
                      <th className="px-4 py-3">Size</th>
                      <th className="px-4 py-3">Chest Circumference</th>
                      <th className="px-4 py-3">Body Length</th>
                      <th className="px-4 py-3">Shoulder Width</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#102017]/10 tabular-nums">
                    {rows.map((row) => (
                      <tr key={row.size} className="hover:bg-[#FAF8F4]">
                        <td className="px-4 py-3 font-semibold text-[#102017]">{row.size}</td>
                        <td className="px-4 py-3 text-[#141414]/85">
                          {formatRange(row.chestIn, unit)}
                        </td>
                        <td className="px-4 py-3 text-[#141414]/85">
                          {formatSingle(row.lengthIn, unit)}
                        </td>
                        <td className="px-4 py-3 text-[#141414]/85">
                          {formatSingle(row.shoulderIn, unit)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 gap-4 text-xs leading-relaxed text-[#141414]/75 sm:grid-cols-2">
                <div className="flex gap-3 border border-[#102017]/10 bg-white p-4">
                  <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7B3E]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#141414]">How to Measure</p>
                    <p className="mt-1">
                      Measure around the fullest part of your chest with a soft tape held flat.
                      Body length runs from the high shoulder seam down to the bottom hem.
                    </p>
                  </div>
                </div>

                <div className="border border-[#102017]/10 bg-white p-4">
                  <p className="font-semibold text-[#141414]">
                    {activeTab === 'fleece' ? 'Hoodies & Fleece Fit' : 'Tees, Polos & Knitwear Fit'}
                  </p>
                  <p className="mt-1">
                    {activeTab === 'fleece'
                      ? `Unisex classic male-driven cut that layers easily over a tee. ${SITE_CONFIG.betweenSizesNote}`
                      : `Classic fit across tees, polos, quarter-zips, and knitwear (knits are a soft 55/45 cotton-poly blend, not wool). ${SITE_CONFIG.betweenSizesNote}`}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Organic Textile Care & Laundering */}
          <div className="border-t border-[#102017]/12 pt-6">
            <div className="flex items-start gap-3">
              <Droplets className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4332]" aria-hidden="true" />
              <div className="space-y-2">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#102017] uppercase">
                  Garment Care
                </p>
                <p className="text-xs leading-relaxed text-[#141414]/75">
                  Every piece is made to order. We tell you exactly what each piece is made of right on its listing page. Take care of it and it will hold up for years.
                </p>
                <ul className="grid grid-cols-1 gap-1.5 pt-1 text-xs text-[#141414]/80 sm:grid-cols-2">
                  <li>· Wash cold inside-out with mild detergent</li>
                  <li>· Hang or lay flat to dry to protect shape and embroidery</li>
                  <li>· Skip bleach and high heat</li>
                  <li>· Steam lightly on the reverse side away from prints</li>
                </ul>
              </div>
            </div>
          </div>

          <p className="border-t border-[#102017]/10 pt-4 text-[11px] leading-relaxed text-[#141414]/60">
            Measurements are general guidance across Budderfly Collection pieces. Check exact dimensions, sizes, and colors directly on each Etsy listing before ordering.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
