import React, { useCallback, useEffect, useRef, useState } from 'react';
import { REVIEWS_DATA } from '../config/clinicData';
import { prefersReducedMotion } from '../utils/motion';
import { Reveal } from './Reveal';

const DRIFT_PX_PER_SECOND = 22;
const RESUME_AFTER_MS = 4000;

interface ReviewsCarouselProps {
  /** Section heading shown to the left of the arrow buttons. */
  header: React.ReactNode;
}

/**
 * Review cards that drift slowly sideways in a seamless loop.
 * Drifting pauses on hover, focus, touch, or an arrow press, stops entirely
 * when off screen, and never runs for visitors who prefer reduced motion.
 */
export const ReviewsCarousel: React.FC<ReviewsCarouselProps> = ({ header }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const hoverRef = useRef(false);
  const pauseUntilRef = useRef(0);
  const inViewRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [canDrift] = useState(() => !prefersReducedMotion());

  // Loop length = width of one full set of cards (the second set is a visual copy)
  const loopWidth = () => {
    const el = trackRef.current;
    return el ? el.scrollWidth / (canDrift ? 2 : 1) : 0;
  };

  const updateProgress = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const width = canDrift ? el.scrollWidth / 2 : el.scrollWidth - el.clientWidth;
    if (width <= 0) return;
    const p = ((el.scrollLeft % width) + width) % width;
    setProgress(Math.min(1, p / (canDrift ? width : width)));
  }, [canDrift]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const io = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting;
    });
    io.observe(el);

    const onScroll = () => updateProgress();
    el.addEventListener('scroll', onScroll, { passive: true });

    if (!canDrift) {
      return () => {
        io.disconnect();
        el.removeEventListener('scroll', onScroll);
      };
    }

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const paused = hoverRef.current || now < pauseUntilRef.current || !inViewRef.current;
      if (paused) {
        // Follow any manual scrolling so drifting resumes from where the visitor left it
        posRef.current = el.scrollLeft;
      } else {
        posRef.current += (DRIFT_PX_PER_SECOND * dt) / 1000;
        const loop = loopWidth();
        if (loop > 0 && posRef.current >= loop) posRef.current -= loop;
        el.scrollLeft = posRef.current;
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener('scroll', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canDrift, updateProgress]);

  const pauseFor = (ms = RESUME_AFTER_MS) => {
    pauseUntilRef.current = performance.now() + ms;
  };

  const step = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    pauseFor();
    const card = el.querySelector<HTMLElement>('[data-review-card]');
    const amount = card ? card.offsetWidth + 24 : 380;
    const loop = loopWidth();
    // Keep a seamless loop when stepping backwards from the start
    if (canDrift && direction === -1 && el.scrollLeft < amount && loop > 0) {
      el.scrollLeft += loop;
    }
    el.scrollBy({ left: amount * direction, behavior: 'smooth' });
  };

  const renderCard = (rev: (typeof REVIEWS_DATA)[number], copy: boolean) => (
    <div
      key={`${copy ? 'copy-' : ''}${rev.id}`}
      data-review-card
      aria-hidden={copy || undefined}
      className="shrink-0 w-[300px] sm:w-[360px]"
    >
      <div className="h-full surface-card p-6 sm:p-7 flex flex-col justify-between rounded-2xl">
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-[var(--accent)] tracking-[0.2em]" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
            <span className="text-xs text-[var(--ink-soft)]">Google review</span>
          </div>
          <blockquote className="font-serif text-lg sm:text-[1.2rem] text-[var(--ink)] leading-relaxed italic mb-5">
            "{rev.comment}"
          </blockquote>
        </div>
        <div className="pt-4 border-t border-[var(--line-soft)] flex items-center justify-between gap-3">
          <span className="flex items-center gap-2.5 text-sm font-semibold text-[var(--ink)]">
            <span
              className="w-8 h-8 rounded-full bg-[var(--accent-tint)] text-[var(--accent)] font-serif text-sm flex items-center justify-center"
              aria-hidden="true"
            >
              {rev.author.charAt(0)}
            </span>
            {rev.author}
          </span>
          {rev.highlight && <span className="text-xs text-[var(--ink-soft)] text-right">{rev.highlight}</span>}
        </div>
      </div>
    </div>
  );

  const arrowClass =
    'motion-btn w-11 h-11 surface-card rounded-full flex items-center justify-center text-[var(--ink)] hover:text-[var(--accent)] text-sm cursor-pointer';

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>{header}</div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => step(-1)} className={arrowClass} aria-label="Previous review">
            ←
          </button>
          <button type="button" onClick={() => step(1)} className={arrowClass} aria-label="Next review">
            →
          </button>
        </div>
      </div>

      <Reveal variant="fade">
        <div
          ref={trackRef}
          className="reviews-track flex gap-6 overflow-x-auto no-scrollbar py-4 -my-4"
          onMouseEnter={() => (hoverRef.current = true)}
          onMouseLeave={() => (hoverRef.current = false)}
          onFocusCapture={() => (hoverRef.current = true)}
          onBlurCapture={() => (hoverRef.current = false)}
          onPointerDown={() => pauseFor()}
          onWheel={() => pauseFor()}
          onTouchStart={() => pauseFor(6000)}
        >
          {REVIEWS_DATA.map((rev) => renderCard(rev, false))}
          {canDrift && REVIEWS_DATA.map((rev) => renderCard(rev, true))}
        </div>
      </Reveal>

      {/* Quiet progress line */}
      <div className="mt-8 h-px w-full max-w-xs bg-[var(--line)] relative overflow-hidden" aria-hidden="true">
        <span
          className="absolute inset-y-0 left-0 bg-[var(--accent)]"
          style={{ width: `${Math.max(8, progress * 100)}%` }}
        />
      </div>
    </>
  );
};
