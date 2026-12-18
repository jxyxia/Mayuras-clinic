import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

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
}

/**
 * Single reusable IntersectionObserver reveal hook.
 * - threshold: 0.15, rootMargin: "0px 0px -8% 0px"
 * - Plays once, then unobserves
 * - Elements already in viewport on mount reveal immediately
 * - Content shows anyway when printing, without IntersectionObserver, or with reduced motion
 * - Respects prefers-reduced-motion
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.15,
  rootMargin = '0px 0px -8% 0px',
  immediate = false,
  disabled = false,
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

    // No scroll detection available: just show the content
    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Reveal at the usual share of the element, or once a 160px strip of a
          // very tall element is on screen (so tall blocks can never stay hidden).
          const enough =
            entry.intersectionRatio >= threshold || entry.intersectionRect.height >= 160;
          if (entry.isIntersecting && enough) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: [0, 0.02, 0.05, 0.1, threshold], rootMargin }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [threshold, rootMargin, disabled, revealed]);

  return { ref, revealed };
}

/**
 * Gentle scroll parallax: returns a small vertical offset (±range/2 px) that
 * follows the element's position in the viewport. Only on wide screens with a
 * fine pointer, and never for visitors who prefer reduced motion.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(range = 24) {
  const ref = useRef<T | null>(null);
  const [offset, setOffset] = useState(0);
  const offsetRef = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const wide = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el || !wide.matches) {
        if (offsetRef.current !== 0) {
          offsetRef.current = 0;
          setOffset(0);
        }
        return;
      }
      const rect = el.getBoundingClientRect();
      // Measure without the offset we applied ourselves, to avoid feedback
      const center = rect.top - offsetRef.current + rect.height / 2;
      const viewport = window.innerHeight;
      const progress = Math.max(-1, Math.min(1, (center - viewport / 2) / viewport));
      const next = Math.round(progress * (range / 2) * 10) / 10;
      if (next !== offsetRef.current) {
        offsetRef.current = next;
        setOffset(next);
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [range]);

  return { ref, offset };
}

/**
 * Animates a layout change (e.g. filtering a grid): elements marked
 * data-vt-card="<id>" glide from their old to their new position; cards that
 * appear or leave simply fade. Only cards on screen take part, to keep it light.
 * Falls back to an instant update without View Transitions or with reduced motion.
 */
export function runLayoutTransition(update: () => void, selector = '[data-vt-card]') {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };
  if (!doc.startViewTransition || prefersReducedMotion()) {
    update();
    return;
  }

  const nameVisible = () => {
    const vh = window.innerHeight;
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.viewTransitionName = r.bottom > -40 && r.top < vh + 40 ? `card-${el.dataset.vtCard}` : '';
    });
  };
  const clear = () =>
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => (el.style.viewTransitionName = ''));

  nameVisible();
  document.documentElement.dataset.vtLayout = '';
  const transition = doc.startViewTransition(() => {
    clear();
    flushSync(update);
    nameVisible();
  });
  transition.finished.finally(() => {
    clear();
    delete document.documentElement.dataset.vtLayout;
  });
}
