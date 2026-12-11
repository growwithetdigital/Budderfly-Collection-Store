import { motion } from 'motion/react';

interface BotanicalMarkProps {
  className?: string;
  animated?: boolean;
}

/**
 * Exact Budderfly Collection Cannabis-Leaf Butterfly Emblem:
 * Five distinct botanical leaf blades radiating like butterfly wings,
 * paired with the slender curved butterfly body and dual antennae.
 */
export function BotanicalMark({
  className = 'h-5 w-5',
  animated = false,
}: BotanicalMarkProps) {
  const leafPaths = [
    // Tall apex top wing leaflet
    'M20.5 23.5 C19.5 16.5, 20.5 9.5, 24.5 3.5 C26.2 10.5, 25.0 17.5, 21.5 23.5 Z',
    // Upper-left main wing leaflet
    'M19.8 24.2 C15.2 17.5, 11.8 11.2, 10.6 5.4 C15.2 9.4, 18.4 15.6, 20.6 23.6 Z',
    // Mid-left wing leaflet
    'M19.2 25.0 C13.2 21.6, 8.2 17.8, 4.4 14.0 C10.0 15.6, 14.8 19.2, 19.6 24.2 Z',
    // Lower-left wing leaflet
    'M19.2 26.2 C14.6 25.4, 10.6 24.2, 7.6 22.8 C11.4 22.4, 15.4 23.4, 19.4 25.4 Z',
    // Lower-right balancing small leaflet
    'M21.2 26.6 C24.6 25.2, 27.4 23.2, 29.6 20.8 C27.2 21.8, 24.4 23.6, 21.4 25.8 Z',
  ];

  const bodyPath =
    'M16.5 30.2 C19.8 27.8, 23.8 24.8, 27.5 21.5 M27.5 21.5 C28.8 19.8, 30.8 18.6, 32.8 18.5 M27.5 21.5 C29.5 21.2, 31.4 21.6, 33.2 22.8';

  if (animated) {
    return (
      <svg
        viewBox="0 0 36 34"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        {leafPaths.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
            fill="currentColor"
            initial={{ pathLength: 0, fillOpacity: 0 }}
            animate={{ pathLength: 1, fillOpacity: 0.92 }}
            transition={{
              pathLength: { duration: 0.75, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
              fillOpacity: { duration: 0.45, delay: 0.45 + i * 0.06 },
            }}
          />
        ))}
        <motion.path
          d={bodyPath}
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 36 34"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {leafPaths.map((d) => (
        <path
          key={d}
          d={d}
          fill="currentColor"
          fillOpacity="0.92"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
      ))}
      <path
        d={bodyPath}
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}
