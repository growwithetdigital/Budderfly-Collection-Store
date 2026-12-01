import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  srcSm?: string;
  sizes?: string;
  alt: string;
  focalPosition?: string;
  className?: string;
  title?: string;
  hoverZoom?: boolean;
  priority?: boolean;
}

export function ResilientImage({
  src,
  srcSm,
  sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 32vw',
  alt,
  focalPosition = 'center center',
  className = '',
  title,
  hoverZoom = false,
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-[#EFECE5] px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="34"
          height="34"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#1B4332]/70"
        >
          <path
            d="M18 4C19.8 10.5 22.5 14.5 28 18C22.5 19.5 19.5 23 18 32C16.5 23 13.5 19.5 8 18C13.5 14.5 16.2 10.5 18 4Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M18 4L18 32M11 11C14 13.5 16 16 18 18M25 11C22 13.5 20 16 18 18"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
        <p className="font-serif text-base font-medium text-[#14281D]">
          {title || 'Budderfly Collection'}
        </p>
        <p className="mt-1 text-xs text-[#14281D]/60">Homegrown Couture · Est. 2020</p>
      </div>
    );
  }

  return (
    <div
      className={`h-full w-full overflow-hidden ${
        hoverZoom
          ? 'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]'
          : ''
      } ${className}`}
    >
      <img
        src={srcSm || src}
        srcSet={srcSm ? `${srcSm} 520w, ${src} 1000w` : undefined}
        sizes={srcSm ? sizes : undefined}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setHasError(true)}
        style={{ objectPosition: focalPosition }}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
