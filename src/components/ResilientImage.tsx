import { useEffect, useState } from 'react';
import { BotanicalMark } from './BotanicalMark';

interface ResilientImageProps {
  src: string;
  srcSm?: string;
  srcSetWidths?: [number, number];
  sizes?: string;
  alt: string;
  focalPosition?: string;
  className?: string;
  title?: string;
  hoverZoom?: boolean;
  priority?: boolean;
  decorative?: boolean;
}

export function ResilientImage({
  src,
  srcSm,
  srcSetWidths = [500, 1000],
  sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 32vw',
  alt,
  focalPosition = 'center center',
  className = '',
  title,
  hoverZoom = false,
  priority = false,
  decorative = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  // Reset error fallback whenever the image source changes (e.g., colorway/gallery switch)
  useEffect(() => {
    setHasError(false);
  }, [src, srcSm]);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-[#EFECE5] px-6 text-center ${className}`}
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : alt}
        aria-hidden={decorative ? 'true' : undefined}
      >
        <BotanicalMark className="mb-3 h-8 w-8 text-[#1B4332]/75" />
        <p className="font-serif text-base font-medium text-[#14281D]">
          {title || 'Budderfly Collection'}
        </p>
        <p className="mt-1 text-xs text-[#14281D]/60">Homegrown Couture</p>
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
        srcSet={
          srcSm ? `${srcSm} ${srcSetWidths[0]}w, ${src} ${srcSetWidths[1]}w` : undefined
        }
        sizes={srcSm ? sizes : undefined}
        alt={decorative ? '' : alt}
        aria-hidden={decorative ? 'true' : undefined}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setHasError(true)}
        style={{ objectPosition: focalPosition }}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
