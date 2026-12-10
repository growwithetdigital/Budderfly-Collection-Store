import { useState } from 'react';
import { BotanicalMark } from './BotanicalMark';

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
        <BotanicalMark className="mb-3 h-8 w-8 text-[#1B4332]/75" />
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
