import { useState } from 'react';
import { CropMode } from '../types/store';

interface ResilientImageProps {
  src: string;
  alt: string;
  cropMode?: CropMode;
  focalPosition?: string;
  className?: string;
  title?: string;
  hoverZoom?: boolean;
}

export function ResilientImage({
  src,
  alt,
  cropMode = 'full-bleed',
  focalPosition = 'center center',
  className = '',
  title,
  hoverZoom = false,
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

  // Uploaded mockups contain white studio margins inside 1:1 canvases:
  // portrait-inset has ~16.7% white side borders; landscape-inset has ~17% top/bottom bars.
  // Inner crop scale lives on <img>, while outer wrapper handles optional hover zoom cleanly.
  const cropTransform =
    cropMode === 'portrait-inset'
      ? 'scale-[1.30]'
      : cropMode === 'landscape-inset'
        ? 'scale-[1.62]'
        : '';

  return (
    <div
      className={`h-full w-full overflow-hidden ${
        hoverZoom
          ? 'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]'
          : ''
      } ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        style={{ objectPosition: focalPosition }}
        className={`h-full w-full object-cover ${cropTransform}`}
      />
    </div>
  );
}
