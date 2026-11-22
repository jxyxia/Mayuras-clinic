import { useEffect, useRef, useState } from 'react';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface UseRevealOptions {
  threshold?: number;
  rootMargin?: string;
  immediate?: boolean;
  disabled?: boolean;
  failsafeMs?: number;
}

/**
 * Single reusable IntersectionObserver reveal hook.
 * - threshold: 0.15, rootMargin: "0px 0px -8% 0px"
 * - Plays once, then unobserves
 * - Elements already in viewport on mount reveal immediately
 * - 2.5s failsafe guarantees nothing stays hidden
 * - Respects prefers-reduced-motion
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.15,
  rootMargin = '0px 0px -8% 0px',
  immediate = false,
  disabled = false,
  failsafeMs = 2500,
}: UseRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const [revealed, setRevealed] = useState<boolean>(() => {
    if (disabled || prefersReducedMotion()) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (disabled || revealed) return;

    if (prefersReducedMotion()) {
      setRevealed(true);
      return;
    }

    if (immediate) {
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setRevealed(true);
        });
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        if (raf2) window.cancelAnimationFrame(raf2);
      };
    }

    const el = ref.current;
    if (!el) return;

    // Reveal immediately if already inside the viewport on load
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    if (rect.top < vh * 0.96 && rect.bottom > 0) {
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setRevealed(true);
        });
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        if (raf2) window.cancelAnimationFrame(raf2);
      };
    }

    // Failsafe timer: reveal after 2.5s regardless of observer state
    const failsafeId = window.setTimeout(() => {
      setRevealed(true);
    }, failsafeMs);

    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      window.clearTimeout(failsafeId);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
            observer.disconnect();
            window.clearTimeout(failsafeId);
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.clearTimeout(failsafeId);
    };
  }, [threshold, rootMargin, disabled, revealed, failsafeMs]);

  return { ref, revealed };
}
