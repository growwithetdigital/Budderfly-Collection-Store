import { useEffect } from 'react';

/**
 * Locks document body scrolling while a modal/drawer is open,
 * supporting nested overlays safely with a module-level counter.
 */
let activeLocks = 0;
let previousOverflow = '';

export function useBodyScrollLock(isLocked: boolean): void {
  useEffect(() => {
    if (!isLocked) return;

    if (activeLocks === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    activeLocks += 1;

    return () => {
      activeLocks = Math.max(0, activeLocks - 1);
      if (activeLocks === 0) {
        document.body.style.overflow = previousOverflow;
      }
    };
  }, [isLocked]);
}
