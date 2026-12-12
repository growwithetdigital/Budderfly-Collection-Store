import { motion } from 'motion/react';

interface BotanicalMarkProps {
  className?: string;
  animated?: boolean;
  decorative?: boolean;
}

/**
 * Official Budderfly Collection Emblem:
 * Renders the authentic five-leaflet emerald cannabis-butterfly house crest
 * across every garment showcase, Elephant mascot pairing, and editorial lockup.
 */
export function BotanicalMark({
  className = 'h-5 w-5',
  animated = false,
  decorative = true,
}: BotanicalMarkProps) {
  if (animated) {
    return (
      <motion.img
        src="/assets/optimized/budderfly-logo-sm.webp"
        srcSet="/assets/optimized/budderfly-logo-sm.webp 128w, /assets/optimized/budderfly-logo.webp 256w"
        sizes="48px"
        alt={decorative ? '' : 'Budderfly Collection emerald butterfly crest'}
        aria-hidden={decorative ? 'true' : undefined}
        initial={{ opacity: 0, scale: 0.86, y: 6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className={`inline-block shrink-0 object-contain select-none ${className}`}
      />
    );
  }

  return (
    <img
      src="/assets/optimized/budderfly-logo-sm.webp"
      srcSet="/assets/optimized/budderfly-logo-sm.webp 128w, /assets/optimized/budderfly-logo.webp 256w"
      sizes="48px"
      alt={decorative ? '' : 'Budderfly Collection emerald butterfly crest'}
      aria-hidden={decorative ? 'true' : undefined}
      className={`inline-block shrink-0 object-contain select-none ${className}`}
    />
  );
}
