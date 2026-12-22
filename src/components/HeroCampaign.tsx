import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { HERO_CAMPAIGN_MEDIA } from '../data/catalog';
import { CategoryFilter } from '../types/store';

interface HeroCampaignProps {
  onOpenSection: (category: CategoryFilter) => void;
  onOpenElephantWorld: () => void;
  onOpenDiscover: () => void;
  onOpenGiftGuide: () => void;
  onJumpToNewsletter: () => void;
}

export function HeroCampaign({
  onOpenSection,
  onOpenElephantWorld,
  onOpenDiscover,
  onOpenGiftGuide,
  onJumpToNewsletter,
}: HeroCampaignProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const plateY = useTransform(scrollYProgress, [0, 1], ['-2%', '4%']);

  return (
    <section ref={heroRef} id="top" className="relative overflow-hidden bg-[#102017]">
      {/* Responsive Frame: Full 16:9 Uncropped Campaign Scene on Mobile, Full-Bleed Atmospheric Plate on Desktop */}
      <div className="relative w-full overflow-hidden md:h-[80vh] md:min-h-[540px] lg:h-[88vh]">
        <motion.div
          initial={{ opacity: 0.94, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1.05 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: plateY }}
          className="relative flex aspect-[16/9] w-full items-center justify-center will-change-transform md:aspect-auto md:h-full"
        >
          {/* Aspect-locked 16:9 Scene Wrapper guarantees base photo & ambient SVG stay pixel-aligned at every viewport size */}
          <div className="relative aspect-[16/9] min-h-full w-full min-w-full shrink-0">
            <img
              src={HERO_CAMPAIGN_MEDIA.srcSm}
              srcSet={`${HERO_CAMPAIGN_MEDIA.srcSm} 800w, ${HERO_CAMPAIGN_MEDIA.src} 1376w`}
              sizes="100vw"
              width={1376}
              height={768}
              alt={HERO_CAMPAIGN_MEDIA.alt}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />

            {/* Living Ambient Cinema Layer: Noticeably Rippling Ocean Swells, Crashing Cove Surf & Coastal Breeze */}
            {!prefersReducedMotion && (
              <svg
                viewBox="0 0 1376 768"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  {/* Shared base image definition so the browser decodes a single asset for ripples & breeze masks */}
                  <image
                    id="hero-base-img"
                    href={HERO_CAMPAIGN_MEDIA.src}
                    width="1376"
                    height="768"
                  />

                  {/* 1. Open Ocean Clip: strictly excluded from the first model (olive blazer) and other models */}
                  <clipPath id="malibu-ocean-clip">
                    {/* Far-left open Pacific strictly left of the olive-blazer model & above coastal succulents */}
                    <path d="M 0 148 L 280 148 L 280 248 L 215 330 L 158 418 L 0 432 Z" />
                    {/* Mid-bay Pacific strictly between olive-blazer model's back and braids woman */}
                    <path d="M 432 148 L 685 148 L 680 265 L 615 308 L 605 422 L 510 432 L 485 340 L 435 270 Z" />
                  </clipPath>

                  {/* 2. Cove Shoreline Surf Clip: softly breaking waves strictly along the sandy cove between the two women */}
                  <clipPath id="cove-surf-clip">
                    <path d="M 785 204 L 948 204 L 948 362 L 858 362 L 862 280 L 785 235 Z" />
                  </clipPath>

                  <filter id="ocean-ripple-turbulence" x="-5%" y="-5%" width="110%" height="110%">
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.011 0.046"
                      numOctaves="1"
                      seed="4"
                      result="noise"
                    >
                      <animate
                        attributeName="baseFrequency"
                        values="0.011 0.046; 0.014 0.056; 0.011 0.046"
                        keyTimes="0; 0.5; 1"
                        calcMode="spline"
                        keySplines="0.42 0 0.58 1; 0.42 0 0.58 1"
                        dur="10s"
                        repeatCount="indefinite"
                      />
                    </feTurbulence>
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="6.5" />
                  </filter>

                  <filter id="soft-water-glow" x="-15%" y="-25%" width="130%" height="150%">
                    <feGaussianBlur stdDeviation="2.6" />
                  </filter>

                  <filter id="surf-foam-blur" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2.2" />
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

                {/* Live Rippling Ocean Surface Layer (Actual photo water warped smoothly, strictly behind/clear of olive-blazer model) */}
                <g clipPath="url(#malibu-ocean-clip)" opacity="0.86">
                  <g filter="url(#ocean-ripple-turbulence)">
                    <use href="#hero-base-img" />
                  </g>
                </g>

                {/* Unidirectional Rolling Pacific Swells (Dual-Phase Continuous Shoreward Drift — Never Snaps Back) */}
                <g clipPath="url(#malibu-ocean-clip)" filter="url(#soft-water-glow)">
                  {/* Swell Train A (Phase 0s, 10s continuous shoreward roll) */}
                  <g>
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values="-28 -4; 24 6; 28 7; -28 -4"
                      keyTimes="0; 0.86; 0.94; 1"
                      calcMode="spline"
                      keySplines="0.33 0.08 0.55 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="10s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0; 0.68; 0.72; 0; 0"
                      keyTimes="0; 0.25; 0.65; 0.9; 1"
                      calcMode="spline"
                      keySplines="0.42 0 0.58 1; 0.42 0 0.58 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="10s"
                      repeatCount="indefinite"
                    />
                    {/* Distant horizon swells (fine scale) */}
                    <path
                      d="M -25 182 Q 72 178 168 184 T 292 181"
                      stroke="#FFFDF7"
                      strokeWidth="1.6"
                      opacity="0.7"
                      fill="none"
                    />
                    {/* Mid-depth ocean troughs & sunlit crests */}
                    <path
                      d="M -25 224 Q 68 216 160 226 T 296 222"
                      stroke="#707670"
                      strokeWidth="3.2"
                      opacity="0.42"
                      fill="none"
                    />
                    <path
                      d="M -25 220 Q 68 212 160 222 T 296 218"
                      stroke="#FFFFFF"
                      strokeWidth="2.4"
                      opacity="0.82"
                      fill="none"
                    />
                    <path
                      d="M -15 274 Q 78 266 172 276 T 285 272"
                      stroke="#686E68"
                      strokeWidth="3.6"
                      opacity="0.44"
                      fill="none"
                    />
                    <path
                      d="M -15 270 Q 78 262 172 272 T 285 268"
                      stroke="#FFFDF7"
                      strokeWidth="2.7"
                      opacity="0.84"
                      fill="none"
                    />
                    <path
                      d="M -20 332 Q 68 323 152 334 T 236 330"
                      stroke="#6D736D"
                      strokeWidth="3.8"
                      opacity="0.44"
                      fill="none"
                    />
                    <path
                      d="M -20 328 Q 68 319 152 330 T 236 326"
                      stroke="#FFFFFF"
                      strokeWidth="2.8"
                      opacity="0.84"
                      fill="none"
                    />
                    {/* Mid-bay swells right of olive-blazer model */}
                    <path
                      d="M 426 226 Q 514 218 604 228 T 694 224"
                      stroke="#6E746E"
                      strokeWidth="3.2"
                      opacity="0.4"
                      fill="none"
                    />
                    <path
                      d="M 426 222 Q 514 214 604 224 T 694 220"
                      stroke="#FFFDF7"
                      strokeWidth="2.5"
                      opacity="0.8"
                      fill="none"
                    />
                    <path
                      d="M 455 294 Q 542 286 634 296"
                      stroke="#666C66"
                      strokeWidth="3.8"
                      opacity="0.42"
                      fill="none"
                    />
                    <path
                      d="M 455 290 Q 542 282 634 292"
                      stroke="#FFFFFF"
                      strokeWidth="2.9"
                      opacity="0.84"
                      fill="none"
                    />
                    <path
                      d="M 488 352 Q 552 345 616 354"
                      stroke="#FAF6EB"
                      strokeWidth="3.0"
                      opacity="0.8"
                      fill="none"
                    />
                  </g>

                  {/* Swell Train B (Phase -5s: overlaps smoothly so ocean is always moving forward) */}
                  <g>
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values="-28 -4; 24 6; 28 7; -28 -4"
                      keyTimes="0; 0.86; 0.94; 1"
                      calcMode="spline"
                      keySplines="0.33 0.08 0.55 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="10s"
                      begin="-5s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0; 0.68; 0.72; 0; 0"
                      keyTimes="0; 0.25; 0.65; 0.9; 1"
                      calcMode="spline"
                      keySplines="0.42 0 0.58 1; 0.42 0 0.58 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="10s"
                      begin="-5s"
                      repeatCount="indefinite"
                    />
                    <path
                      d="M -18 198 Q 76 193 170 200 T 288 196"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                      opacity="0.72"
                      fill="none"
                    />
                    <path
                      d="M -12 248 Q 75 241 164 250 T 278 246"
                      stroke="#6D726C"
                      strokeWidth="3.2"
                      opacity="0.42"
                      fill="none"
                    />
                    <path
                      d="M -12 244 Q 75 237 164 246 T 278 242"
                      stroke="#FAF6EB"
                      strokeWidth="2.5"
                      opacity="0.82"
                      fill="none"
                    />
                    <path
                      d="M -15 304 Q 72 296 158 306 T 250 302"
                      stroke="#6A706A"
                      strokeWidth="3.5"
                      opacity="0.42"
                      fill="none"
                    />
                    <path
                      d="M -15 300 Q 72 292 158 302 T 250 298"
                      stroke="#FFFFFF"
                      strokeWidth="2.6"
                      opacity="0.82"
                      fill="none"
                    />
                    <path
                      d="M -5 364 Q 72 355 152 366"
                      stroke="#70756F"
                      strokeWidth="3.8"
                      opacity="0.42"
                      fill="none"
                    />
                    <path
                      d="M -5 360 Q 72 351 152 362"
                      stroke="#FFFFFF"
                      strokeWidth="3.0"
                      opacity="0.84"
                      fill="none"
                    />
                    <path
                      d="M 442 258 Q 536 250 642 260"
                      stroke="#6C726C"
                      strokeWidth="3.2"
                      opacity="0.4"
                      fill="none"
                    />
                    <path
                      d="M 442 254 Q 536 246 642 256"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                      opacity="0.8"
                      fill="none"
                    />
                    <path
                      d="M 476 326 Q 548 318 620 328"
                      stroke="#FFFFFF"
                      strokeWidth="2.8"
                      opacity="0.82"
                      fill="none"
                    />
                  </g>

                  {/* Left Cliff Shore Wash (Rolls in slowly & dissolves into water rather than snapping back) */}
                  <g>
                    <path
                      d="M -8 394 Q 68 386 150 400"
                      stroke="#FFFFFF"
                      strokeWidth="4.6"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values="-18 -6; 12 6; 16 7; 14 6; -18 -6"
                      keyTimes="0; 0.45; 0.72; 0.92; 1"
                      calcMode="spline"
                      keySplines="0.25 0.1 0.45 1; 0.3 0 0.6 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="9.6s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0; 0.78; 0.62; 0; 0"
                      keyTimes="0; 0.36; 0.68; 0.92; 1"
                      calcMode="spline"
                      keySplines="0.42 0 0.58 1; 0.42 0 0.58 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="9.6s"
                      repeatCount="indefinite"
                    />
                  </g>
                  <g>
                    <path
                      d="M -8 394 Q 68 386 150 400"
                      stroke="#FAF5E9"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values="-18 -6; 12 6; 16 7; 14 6; -18 -6"
                      keyTimes="0; 0.45; 0.72; 0.92; 1"
                      calcMode="spline"
                      keySplines="0.25 0.1 0.45 1; 0.3 0 0.6 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="9.6s"
                      begin="-4.8s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0; 0.72; 0.58; 0; 0"
                      keyTimes="0; 0.36; 0.68; 0.92; 1"
                      calcMode="spline"
                      keySplines="0.42 0 0.58 1; 0.42 0 0.58 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="9.6s"
                      begin="-4.8s"
                      repeatCount="indefinite"
                    />
                  </g>
                </g>

                {/* Natural Cove Surf: Slow Rolling Swells -> Soft Foam Break -> Gentle Swash Dissolution (Zero Fast Snap-Back) */}
                <g clipPath="url(#cove-surf-clip)" filter="url(#surf-foam-blur)">
                  {/* Wave Set 1: Enters offshore, curls cleanly, washes gently up cove sand, slowly dissolves into wet sheen */}
                  <g>
                    <path
                      d="M 786 214 Q 884 228 914 268 Q 908 308 858 348"
                      stroke="#6E6960"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      opacity="0.32"
                      fill="none"
                    />
                    <path
                      d="M 788 212 Q 884 226 912 266 Q 906 306 858 346"
                      stroke="#FFFFFF"
                      strokeWidth="5.4"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values="-24 -6; 4 1; 18 5; 15 4; -24 -6"
                      keyTimes="0; 0.35; 0.65; 0.92; 1"
                      calcMode="spline"
                      keySplines="0.22 0.1 0.45 1; 0.25 0.05 0.55 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="11.4s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0; 0.58; 0.88; 0.48; 0; 0"
                      keyTimes="0; 0.22; 0.45; 0.68; 0.92; 1"
                      calcMode="spline"
                      keySplines="0.42 0 0.58 1; 0.42 0 0.58 1; 0.42 0 0.58 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="11.4s"
                      repeatCount="indefinite"
                    />
                  </g>

                  {/* Wave Set 2 (Staggered 3.8s behind Wave 1) */}
                  <g>
                    <path
                      d="M 792 218 Q 882 234 910 272 Q 904 310 860 344"
                      stroke="#6E6960"
                      strokeWidth="6"
                      strokeLinecap="round"
                      opacity="0.28"
                      fill="none"
                    />
                    <path
                      d="M 794 216 Q 882 232 908 270 Q 902 308 860 342"
                      stroke="#FFFDF7"
                      strokeWidth="4.8"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values="-24 -6; 4 1; 17 5; 14 4; -24 -6"
                      keyTimes="0; 0.35; 0.65; 0.92; 1"
                      calcMode="spline"
                      keySplines="0.22 0.1 0.45 1; 0.25 0.05 0.55 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="11.4s"
                      begin="-3.8s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0; 0.54; 0.82; 0.44; 0; 0"
                      keyTimes="0; 0.22; 0.45; 0.68; 0.92; 1"
                      calcMode="spline"
                      keySplines="0.42 0 0.58 1; 0.42 0 0.58 1; 0.42 0 0.58 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="11.4s"
                      begin="-3.8s"
                      repeatCount="indefinite"
                    />
                  </g>

                  {/* Wave Set 3 (Staggered 7.6s behind Wave 1 for seamless continuous coastal rhythm) */}
                  <g>
                    <path
                      d="M 800 224 Q 880 242 906 276 Q 900 314 864 340"
                      stroke="#FFFFFF"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values="-22 -5; 4 1; 15 4; 12 3; -22 -5"
                      keyTimes="0; 0.35; 0.65; 0.92; 1"
                      calcMode="spline"
                      keySplines="0.22 0.1 0.45 1; 0.25 0.05 0.55 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="11.4s"
                      begin="-7.6s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0; 0.5; 0.78; 0.42; 0; 0"
                      keyTimes="0; 0.22; 0.45; 0.68; 0.92; 1"
                      calcMode="spline"
                      keySplines="0.42 0 0.58 1; 0.42 0 0.58 1; 0.42 0 0.58 1; 0.42 0 0.58 1; 0 0 1 1"
                      dur="11.4s"
                      begin="-7.6s"
                      repeatCount="indefinite"
                    />
                  </g>
                </g>

                {/* Light Coastal Wind Gently Rustling Real Shrubs & Grasses Around the Models */}
                <g mask="url(#mask-plant-left)">
                  <g>
                    <use href="#hero-base-img" />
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
                    <use href="#hero-base-img" />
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
                    <use href="#hero-base-img" />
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
                    <use href="#hero-base-img" />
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
      <div className="relative bg-[#102017] px-4 pt-5 pb-8 text-center text-white md:pointer-events-none md:absolute md:inset-x-0 md:bottom-0 md:bg-transparent md:px-10 md:pt-0 md:pb-12">
        <div className="mx-auto max-w-4xl text-center md:pointer-events-auto">
          <p className="mx-auto text-center text-xs font-medium tracking-[0.26em] text-white/95 uppercase sm:text-sm md:text-base">
            Budderfly Collection
          </p>

          <h1
            className="mt-2 font-serif text-3xl leading-[1.06] font-light tracking-[-0.01em] text-white sm:mt-2.5 sm:text-5xl lg:text-[66px]"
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

          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm">
            Changing perceptions without announcing that we are changing perceptions.
          </p>

          {/* Primary CTAs: Shop & Newsletter */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenSection('all')}
              className="min-h-[44px] bg-white px-7 text-[11px] font-semibold tracking-[0.16em] text-[#102017] uppercase transition-colors hover:bg-[#E9D19C] cursor-pointer"
            >
              Shop Collection
            </button>
            <button
              type="button"
              onClick={onJumpToNewsletter}
              className="min-h-[44px] border border-white/75 bg-[#102017]/55 px-7 text-[11px] font-medium tracking-[0.16em] text-white uppercase backdrop-blur-xs transition-colors hover:border-white hover:bg-[#102017] cursor-pointer"
            >
              Join the Dispatch
            </button>
          </div>

          {/* Quick Category Links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:mt-5 sm:gap-x-7"
          >
            <button
              type="button"
              onClick={() => onOpenSection('tees')}
              className="min-h-[36px] whitespace-nowrap border-b border-white/70 pb-0.5 text-[11px] font-medium tracking-[0.15em] text-white/95 uppercase transition-colors hover:border-white cursor-pointer"
            >
              Tees
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('hoodies-fleece')}
              className="min-h-[36px] whitespace-nowrap border-b border-white/70 pb-0.5 text-[11px] font-medium tracking-[0.15em] text-white/95 uppercase transition-colors hover:border-white cursor-pointer"
            >
              Hoodies &amp; Fleece
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('polo-knitwear')}
              className="min-h-[36px] whitespace-nowrap border-b border-white/70 pb-0.5 text-[11px] font-medium tracking-[0.15em] text-white/95 uppercase transition-colors hover:border-white cursor-pointer"
            >
              Polo &amp; Knitwear
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('jackets')}
              className="min-h-[36px] whitespace-nowrap border-b border-white/70 pb-0.5 text-[11px] font-medium tracking-[0.15em] text-white/95 uppercase transition-colors hover:border-white cursor-pointer"
            >
              Jackets
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('home')}
              className="min-h-[36px] whitespace-nowrap border-b border-white/70 pb-0.5 text-[11px] font-medium tracking-[0.15em] text-white/95 uppercase transition-colors hover:border-white cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={onOpenGiftGuide}
              className="min-h-[36px] whitespace-nowrap border-b border-[#C5A567] pb-0.5 text-[11px] font-medium tracking-[0.15em] text-[#E9D19C] uppercase transition-colors hover:border-white hover:text-white cursor-pointer"
            >
              Gift Guide
            </button>
            <button
              type="button"
              onClick={onOpenElephantWorld}
              className="min-h-[36px] whitespace-nowrap border-b border-white/55 pb-0.5 text-[11px] font-medium tracking-[0.15em] text-white/85 uppercase transition-colors hover:border-white hover:text-white cursor-pointer"
            >
              Elephant Chronicles
            </button>
            <button
              type="button"
              onClick={onOpenDiscover}
              className="min-h-[36px] whitespace-nowrap border-b border-white/55 pb-0.5 text-[11px] font-medium tracking-[0.15em] text-white/85 uppercase transition-colors hover:border-white hover:text-white cursor-pointer"
            >
              About
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
