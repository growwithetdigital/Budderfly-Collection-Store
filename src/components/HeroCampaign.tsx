import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { HERO_CAMPAIGN_MEDIA } from '../data/catalog';
import { CategoryFilter } from '../types/store';

interface HeroCampaignProps {
  onOpenSection: (category: CategoryFilter) => void;
  onOpenElephantWorld: () => void;
  onOpenDiscover: () => void;
}

export function HeroCampaign({
  onOpenSection,
  onOpenElephantWorld,
  onOpenDiscover,
}: HeroCampaignProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const plateY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  return (
    <section ref={heroRef} id="top" className="relative overflow-hidden bg-[#102017]">
      {/* Responsive Frame: Full 16:9 Uncropped Campaign Scene on Mobile, Full-Bleed Atmospheric Plate on Desktop */}
      <div className="relative w-full overflow-hidden md:h-[80vh] md:min-h-[540px] lg:h-[88vh]">
        <motion.div
          initial={{ opacity: 0.94, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: plateY }}
          className="relative flex aspect-[16/9] w-full items-center justify-center will-change-transform md:aspect-auto md:h-full"
        >
          {/* Aspect-locked 16:9 Scene Wrapper guarantees base photo & ambient SVG stay pixel-aligned at every viewport size */}
          <div className="relative aspect-[16/9] min-h-full w-full min-w-full shrink-0">
            <img
              src={HERO_CAMPAIGN_MEDIA.srcSm}
              srcSet={`${HERO_CAMPAIGN_MEDIA.srcSm} 800w, ${HERO_CAMPAIGN_MEDIA.src} 1600w`}
              sizes="100vw"
              alt={HERO_CAMPAIGN_MEDIA.alt}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />

            {/* Living Ambient Cinema Layer: Swaying Ocean, Softly Crashing Cove Surf, Single Northbound White Car & Coastal Breeze */}
            {!prefersReducedMotion && (
              <svg
                viewBox="0 0 1376 768"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  {/* 1. Open Ocean & Cove Clip: strictly excluded from the first model (olive blazer) and other models */}
                  <clipPath id="malibu-ocean-clip">
                    {/* Far-left open Pacific strictly left of the olive-blazer model & above coastal succulents */}
                    <path d="M 0 148 L 282 148 L 282 248 L 218 330 L 160 418 L 0 432 Z" />
                    {/* Mid-bay Pacific strictly between olive-blazer model's back and braids woman */}
                    <path d="M 430 148 L 685 148 L 680 265 L 615 308 L 605 422 L 510 432 L 485 340 L 435 270 Z" />
                  </clipPath>

                  {/* 2. Cove Shoreline Surf Clip: softly breaking waves strictly along the sandy cove between the two women */}
                  <clipPath id="cove-surf-clip">
                    <path d="M 785 204 L 948 204 L 948 362 L 858 362 L 862 280 L 785 235 Z" />
                  </clipPath>

                  {/* 3. PCH Asphalt Highway Clip: strictly inside the paved road corridor, never touching mountain or cliffs */}
                  <clipPath id="pch-highway-clip">
                    <path d="M 940 82 L 1055 102 L 1182 128 L 1244 166 L 1255 215 L 1218 278 L 1178 308 L 1138 298 L 1184 242 L 1196 198 L 1166 164 L 1090 138 L 940 106 Z" />
                  </clipPath>

                  <filter id="soft-water-glow" x="-10%" y="-20%" width="120%" height="140%">
                    <feGaussianBlur stdDeviation="2.3" />
                  </filter>

                  <filter id="surf-foam-blur" x="-15%" y="-20%" width="130%" height="140%">
                    <feGaussianBlur stdDeviation="1.9" />
                  </filter>

                  <filter id="road-telephoto-blur" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="1.25" />
                  </filter>

                  {/* Soft feathered blur filter for natural coastal plant breeze masks */}
                  <filter id="plant-mask-feather" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="10" />
                  </filter>

                  {/* Feathered Plant Cluster Masks (strictly over real greenery/brush, clear of models) */}
                  <mask id="mask-plant-left">
                    <ellipse
                      cx="78"
                      cy="575"
                      rx="76"
                      ry="95"
                      fill="#FFFFFF"
                      filter="url(#plant-mask-feather)"
                    />
                  </mask>
                  <mask id="mask-plant-mid-left">
                    <ellipse
                      cx="555"
                      cy="488"
                      rx="56"
                      ry="50"
                      fill="#FFFFFF"
                      filter="url(#plant-mask-feather)"
                    />
                  </mask>
                  <mask id="mask-plant-mid-right">
                    <ellipse
                      cx="908"
                      cy="505"
                      rx="46"
                      ry="58"
                      fill="#FFFFFF"
                      filter="url(#plant-mask-feather)"
                    />
                  </mask>
                  <mask id="mask-plant-right">
                    <ellipse
                      cx="1255"
                      cy="515"
                      rx="115"
                      ry="105"
                      fill="#FFFFFF"
                      filter="url(#plant-mask-feather)"
                    />
                  </mask>
                </defs>

                {/* Gentle Ocean Swells Swaying Behind & Beside the First Model (Never in Front) */}
                <g clipPath="url(#malibu-ocean-clip)" filter="url(#soft-water-glow)">
                  <g opacity="0.34">
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values="-14 0; 14 2.5; -14 0"
                      dur="8.5s"
                      repeatCount="indefinite"
                    />
                    <path
                      d="M -15 215 Q 75 210 165 217 T 290 214"
                      stroke="#FFFDF5"
                      strokeWidth="1.7"
                      fill="none"
                    />
                    <path
                      d="M 10 268 Q 95 262 180 270 T 275 266"
                      stroke="#F7F1DE"
                      strokeWidth="1.9"
                      fill="none"
                    />
                    <path
                      d="M -10 328 Q 75 321 155 330 T 230 326"
                      stroke="#FFFDF5"
                      strokeWidth="1.6"
                      fill="none"
                    />
                    <path
                      d="M 435 232 Q 520 227 605 234 T 688 230"
                      stroke="#FFFDF5"
                      strokeWidth="1.6"
                      fill="none"
                    />
                    <path
                      d="M 465 305 Q 540 299 620 307"
                      stroke="#F7F1DE"
                      strokeWidth="1.8"
                      fill="none"
                    />
                  </g>

                  <g opacity="0.28">
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values="12 -1.5; -12 2; 12 -1.5"
                      dur="11.5s"
                      repeatCount="indefinite"
                    />
                    <path
                      d="M 0 185 Q 88 181 175 186 T 288 183"
                      stroke="#FFFFFF"
                      strokeWidth="1.3"
                      fill="none"
                    />
                    <path
                      d="M 0 382 Q 68 376 142 384"
                      stroke="#FFF8E8"
                      strokeWidth="2.1"
                      fill="none"
                    />
                    <path
                      d="M 455 268 Q 545 264 645 270"
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                      fill="none"
                    />
                    <path
                      d="M 495 362 Q 555 358 612 365"
                      stroke="#FAF6EA"
                      strokeWidth="1.8"
                      fill="none"
                    />
                  </g>
                </g>

                {/* Softly Crashing Cove Shoreline Waves Washing Gently Onto the Sand */}
                <g clipPath="url(#cove-surf-clip)" filter="url(#surf-foam-blur)">
                  <g>
                    <path
                      d="M 792 214 Q 886 230 916 268 Q 912 308 860 348"
                      stroke="#FFFDF9"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values="-10 -2; 8 3; -4 0; -10 -2"
                      keyTimes="0; 0.52; 0.85; 1"
                      dur="7.5s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.08; 0.56; 0.24; 0.08"
                      keyTimes="0; 0.5; 0.85; 1"
                      dur="7.5s"
                      repeatCount="indefinite"
                    />
                  </g>

                  <g>
                    <path
                      d="M 808 228 Q 882 246 906 276 Q 902 312 864 342"
                      stroke="#FAF5E9"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values="-9 -2; 7 2.5; -3 0; -9 -2"
                      keyTimes="0; 0.52; 0.85; 1"
                      dur="7.5s"
                      begin="-2.5s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.06; 0.45; 0.18; 0.06"
                      keyTimes="0; 0.5; 0.85; 1"
                      dur="7.5s"
                      begin="-2.5s"
                      repeatCount="indefinite"
                    />
                  </g>

                  <g>
                    <path
                      d="M 822 244 Q 880 260 898 286 Q 894 316 868 338"
                      stroke="#FFFFFF"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values="-8 -1; 6 2; -2 0; -8 -1"
                      keyTimes="0; 0.52; 0.85; 1"
                      dur="7.5s"
                      begin="-5s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.05; 0.38; 0.14; 0.05"
                      keyTimes="0; 0.5; 0.85; 1"
                      dur="7.5s"
                      begin="-5s"
                      repeatCount="indefinite"
                    />
                  </g>
                </g>

                {/* Single White Car on Inside Northbound PCH Lane (Strictly Inside Lane Until Out of Frame, Loop) */}
                <g clipPath="url(#pch-highway-clip)" filter="url(#road-telephoto-blur)">
                  <g>
                    <g>
                      <ellipse cx="0" cy="0.8" rx="6.8" ry="2.6" fill="#1F2420" opacity="0.42" />
                      <ellipse cx="0" cy="-0.3" rx="6.2" ry="2.7" fill="#EFEBE1" opacity="0.96" />
                      <ellipse cx="-0.4" cy="-0.7" rx="3.4" ry="1.8" fill="#FAF8F2" opacity="0.98" />
                      <animateTransform
                        attributeName="transform"
                        type="scale"
                        values="1.12; 0.88; 0.44"
                        keyTimes="0; 0.48; 1"
                        dur="26s"
                        repeatCount="indefinite"
                      />
                    </g>
                    <animateMotion
                      path="M 1166 318 C 1205 270 1236 226 1220 190 C 1205 162 1172 142 1110 126 C 1045 112 985 102 938 89"
                      dur="26s"
                      repeatCount="indefinite"
                      rotate="auto"
                    />
                    <animate
                      attributeName="opacity"
                      values="0; 0.95; 0.95; 0"
                      keyTimes="0; 0.07; 0.9; 1"
                      dur="26s"
                      repeatCount="indefinite"
                    />
                  </g>
                </g>

                {/* Light Coastal Wind Gently Rustling Real Shrubs & Grasses Around the Models */}
                <g mask="url(#mask-plant-left)">
                  <g>
                    <image href={HERO_CAMPAIGN_MEDIA.src} width="1376" height="768" />
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      values="-1.1 78 655; 1.1 78 655; -1.1 78 655"
                      dur="6.8s"
                      repeatCount="indefinite"
                    />
                  </g>
                </g>

                <g mask="url(#mask-plant-mid-left)">
                  <g>
                    <image href={HERO_CAMPAIGN_MEDIA.src} width="1376" height="768" />
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      values="1.3 555 538; -1.3 555 538; 1.3 555 538"
                      dur="5.8s"
                      begin="-1.4s"
                      repeatCount="indefinite"
                    />
                  </g>
                </g>

                <g mask="url(#mask-plant-mid-right)">
                  <g>
                    <image href={HERO_CAMPAIGN_MEDIA.src} width="1376" height="768" />
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      values="-1.4 908 558; 1.4 908 558; -1.4 908 558"
                      dur="6.4s"
                      begin="-2.6s"
                      repeatCount="indefinite"
                    />
                  </g>
                </g>

                <g mask="url(#mask-plant-right)">
                  <g>
                    <image href={HERO_CAMPAIGN_MEDIA.src} width="1376" height="768" />
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      values="1.05 1255 605; -1.05 1255 605; 1.05 1255 605"
                      dur="7.2s"
                      begin="-3.1s"
                      repeatCount="indefinite"
                    />
                  </g>
                </g>
              </svg>
            )}
          </div>
        </motion.div>

        {/* Measured Gradient Scrim for Seamless Editorial Transition */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#102017] via-[#102017]/60 to-transparent md:inset-0 md:h-full md:bg-gradient-to-t md:from-black/75 md:via-black/20 md:to-transparent"
        />
      </div>

      {/* Bottom-Centered Editorial Lockup */}
      <div className="relative bg-[#102017] px-4 pt-3 pb-7 text-center text-white md:pointer-events-none md:absolute md:inset-x-0 md:bottom-0 md:bg-transparent md:px-10 md:pt-0 md:pb-12">
        <div className="mx-auto max-w-4xl md:pointer-events-auto">
          <p className="text-[10px] font-medium tracking-[0.24em] text-white/90 uppercase">
            Budderfly Collection · House Archive
          </p>

          <h1
            className="mt-1.5 font-serif text-3xl leading-[1.06] font-light tracking-[-0.01em] text-white sm:mt-2 sm:text-5xl lg:text-[68px]"
            style={{ textWrap: 'balance' }}
          >
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              >
                Homegrown Couture
              </motion.span>
            </span>
          </h1>

          {/* Understated White Underlined Section Links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 sm:mt-5 sm:gap-x-8"
          >
            <button
              type="button"
              onClick={() => onOpenSection('all')}
              className="min-h-[34px] whitespace-nowrap border-b border-white pb-0.5 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Shop All
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('tees')}
              className="min-h-[34px] whitespace-nowrap border-b border-white/75 pb-0.5 text-[11px] font-medium tracking-[0.18em] text-white/95 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Tees
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('polos-hats')}
              className="min-h-[34px] whitespace-nowrap border-b border-white/75 pb-0.5 text-[11px] font-medium tracking-[0.18em] text-white/95 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Polos &amp; Hats
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('fleece')}
              className="min-h-[34px] whitespace-nowrap border-b border-white/75 pb-0.5 text-[11px] font-medium tracking-[0.18em] text-white/95 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Hoodies
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('wildlife')}
              className="min-h-[34px] whitespace-nowrap border-b border-white/75 pb-0.5 text-[11px] font-medium tracking-[0.18em] text-white/95 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Wildlife
            </button>
            <button
              type="button"
              onClick={onOpenElephantWorld}
              className="min-h-[34px] whitespace-nowrap border-b border-[#C5A567]/85 pb-0.5 text-[11px] font-medium tracking-[0.18em] text-[#E9D19C] uppercase transition-colors hover:border-[#E9D19C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Elephant World
            </button>
            <button
              type="button"
              onClick={onOpenDiscover}
              className="min-h-[34px] whitespace-nowrap border-b border-white/55 pb-0.5 text-[11px] font-medium tracking-[0.18em] text-white/85 uppercase transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Discover
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
