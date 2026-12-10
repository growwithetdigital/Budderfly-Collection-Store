interface BotanicalMarkProps {
  className?: string;
}

/**
 * Custom bespoke Budderfly Collection botanical emblem — zero stock AI icons.
 */
export function BotanicalMark({ className = 'h-4 w-4' }: BotanicalMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 3C19.8 9.6 22.8 14 29 17.5C23 19.3 19.6 23.2 18 33C16.4 23.2 13 19.3 7 17.5C13.2 14 16.2 9.6 18 3Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M18 3.5V32.5M10.5 10.5C13.6 13.2 16 15.8 18 18M25.5 10.5C22.4 13.2 20 15.8 18 18"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
