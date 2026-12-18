import React, { useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion, useReveal } from '../utils/motion';
import { fittedSizes, preloadImage, responsiveImage } from '../utils/images';

export interface SliderPhoto {
  id: string;
  stage: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface BeforeAfterSliderProps {
  before: SliderPhoto;
  after: SliderPhoto;
  caseTitle: string;
  eager?: boolean;
  onInspect: (photoId: string, event: React.MouseEvent<HTMLElement>) => void;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

/**
 * Editorial Before & After Comparison Slider
 * - Driven by a single CSS variable `--pos` (0..100) updated inside requestAnimationFrame
 * - Zero cropping, zero color filters, object-contain inside aspect-[4/3]
 * - Excluded from hover image zoom
 * - Plays a gentle one-time intro sweep when 60% visible (cancelled immediately on user input)
 * - Supports drag (0ms), tap-to-move (300ms eased), keyboard arrows (5%, 150ms),
 *   "Play comparison" single sweep, and "Slide | Side by side" toggle
 */
export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  before,
  after,
  caseTitle,
  eager = false,
  onInspect,
}) => {
  const [viewMode, setViewMode] = useState<'slide' | 'side-by-side'>('slide');
  const [imagesReady, setImagesReady] = useState<boolean>(false);
  const [posState, setPosState] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef<number>(50);
  const rafRef = useRef<number | null>(null);
  const pauseTimeoutRef = useRef<number | null>(null);
  const hasInteractedRef = useRef<boolean>(false);
  const introPlayedRef = useRef<boolean>(false);
  const pointerDownInfoRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const { ref: revealRef, revealed } = useReveal<HTMLDivElement>({
    threshold: 0.15,
    immediate: eager,
  });

  // Decode both photos before the reveal/intro sweep. The first case loads at once;
  // later ones start when they are within about a screen and a half of view.
  useEffect(() => {
    const track = trackRef.current;
    let cancelled = false;
    const load = () => {
      Promise.all(
        [before, after].map((p) => preloadImage(p.src, fittedSizes(p.width, p.height))),
      ).then(() => {
        if (!cancelled) setImagesReady(true);
      });
    };
    let observer: IntersectionObserver | null = null;
    if (eager || !track || typeof IntersectionObserver === 'undefined') {
      load();
    } else {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer?.disconnect();
          load();
        },
        { rootMargin: '1200px 0px' },
      );
      observer.observe(track);
    }
    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [before, after, eager]);

  // Apply `--pos` directly via CSS variable inside rAF for silky 60fps dragging
  const applyPos = useCallback((nextPos: number) => {
    const clamped = Math.max(0, Math.min(100, nextPos));
    posRef.current = clamped;
    if (trackRef.current) {
      trackRef.current.style.setProperty('--pos', clamped.toFixed(3));
    }
    setPosState(clamped);
  }, []);

  const cancelRunningAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (pauseTimeoutRef.current !== null) {
      window.clearTimeout(pauseTimeoutRef.current);
      pauseTimeoutRef.current = null;
    }
    setIsAnimating(false);
    setIsPlaying(false);
  }, []);

  // Animate `--pos` smoothly from current value to target
  const animateToPos = useCallback(
    (target: number, durationMs: number, easing = easeOutCubic, onComplete?: () => void) => {
      cancelRunningAnimation();
      const clampedTarget = Math.max(0, Math.min(100, target));

      if (prefersReducedMotion() || durationMs <= 0) {
        applyPos(clampedTarget);
        onComplete?.();
        return;
      }

      const startPos = posRef.current;
      const delta = clampedTarget - startPos;
      if (Math.abs(delta) < 0.05) {
        applyPos(clampedTarget);
        onComplete?.();
        return;
      }

      setIsAnimating(true);
      const startTime = performance.now();

      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        const eased = easing(t);
        applyPos(startPos + delta * eased);

        if (t < 1) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
          setIsAnimating(false);
          onComplete?.();
        }
      };

      rafRef.current = window.requestAnimationFrame(tick);
    },
    [applyPos, cancelRunningAnimation]
  );

  // Sync CSS variable when switching back into Slide view
  useEffect(() => {
    if (viewMode === 'slide' && trackRef.current) {
      trackRef.current.style.setProperty('--pos', posRef.current.toFixed(3));
    }
  }, [viewMode]);

  // One-time gentle intro sweep (50 -> 32 -> 68 -> 50 over ~2.4s) when 60% visible
  useEffect(() => {
    if (viewMode !== 'slide' || !imagesReady || introPlayedRef.current || hasInteractedRef.current) {
      return;
    }
    if (prefersReducedMotion()) {
      introPlayedRef.current = true;
      return;
    }

    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            observer.disconnect();
            if (introPlayedRef.current || hasInteractedRef.current) return;
            introPlayedRef.current = true;

            // Total duration ~2400ms across 3 eased legs: 50 -> 32 (650ms) -> 68 (1100ms) -> 50 (650ms)
            const segments = [
              { from: 50, to: 32, dur: 650 },
              { from: 32, to: 68, dur: 1100 },
              { from: 68, to: 50, dur: 650 },
            ];
            let segIdx = 0;
            let segStart = performance.now();
            setIsAnimating(true);

            const step = (now: number) => {
              if (hasInteractedRef.current) {
                rafRef.current = null;
                setIsAnimating(false);
                return;
              }
              const seg = segments[segIdx];
              const t = Math.min(1, (now - segStart) / seg.dur);
              const val = seg.from + (seg.to - seg.from) * easeInOutSine(t);
              applyPos(val);

              if (t < 1) {
                rafRef.current = window.requestAnimationFrame(step);
              } else {
                segIdx += 1;
                if (segIdx < segments.length) {
                  segStart = now;
                  rafRef.current = window.requestAnimationFrame(step);
                } else {
                  rafRef.current = null;
                  setIsAnimating(false);
                }
              }
            };

            rafRef.current = window.requestAnimationFrame(step);
            break;
          }
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [viewMode, imagesReady, applyPos]);

  // Clean up any running rAF/timer on unmount
  useEffect(() => {
    return () => cancelRunningAnimation();
  }, [cancelRunningAnimation]);

  // Calculate percentage position from clientX
  const getPercentFromClientX = (clientX: number): number => {
    const el = trackRef.current;
    if (!el) return posRef.current;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return posRef.current;
    return Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    hasInteractedRef.current = true;
    cancelRunningAnimation();

    pointerDownInfoRef.current = { x: e.clientX, y: e.clientY, moved: false };
    setIsDragging(true);

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !pointerDownInfoRef.current) return;
    const dx = Math.abs(e.clientX - pointerDownInfoRef.current.x);
    if (dx > 3) {
      pointerDownInfoRef.current.moved = true;
    }

    const nextPct = getPercentFromClientX(e.clientX);
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      applyPos(nextPct);
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const downInfo = pointerDownInfoRef.current;
    pointerDownInfoRef.current = null;
    setIsDragging(false);

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }

    // If it was a tap/click without dragging, ease smoothly to tapped position over 300ms
    if (downInfo && !downInfo.moved) {
      const targetPct = getPercentFromClientX(e.clientX);
      animateToPos(targetPct, 300);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    hasInteractedRef.current = true;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      animateToPos(posRef.current - 5, 150);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      animateToPos(posRef.current + 5, 150);
    } else if (e.key === 'Home') {
      e.preventDefault();
      animateToPos(0, 150);
    } else if (e.key === 'End') {
      e.preventDefault();
      animateToPos(100, 150);
    }
  };

  // "Play comparison": sweeps 100 (Before) -> 0 (After) over 2.2s, pauses 400ms, then returns control
  const handlePlayComparison = () => {
    hasInteractedRef.current = true;
    cancelRunningAnimation();

    if (prefersReducedMotion()) {
      applyPos(0);
      return;
    }

    setIsPlaying(true);
    applyPos(100);

    // Start smooth 2.2s sweep on next frame so initial Before state paints first
    rafRef.current = window.requestAnimationFrame(() => {
      const startTime = performance.now();
      const duration = 2200;
      setIsAnimating(true);

      const sweep = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = easeInOutSine(t);
        applyPos(100 * (1 - eased));

        if (t < 1) {
          rafRef.current = window.requestAnimationFrame(sweep);
        } else {
          rafRef.current = null;
          setIsAnimating(false);
          pauseTimeoutRef.current = window.setTimeout(() => {
            pauseTimeoutRef.current = null;
            setIsPlaying(false);
          }, 400);
        }
      };

      rafRef.current = window.requestAnimationFrame(sweep);
    });
  };

  const showBeforeLabel = posState >= 15;
  const showAfterLabel = posState <= 85;
  const revealReady = revealed && imagesReady;

  return (
    <div className="space-y-4">
      {/* Quiet Editorial Control Bar: Slide | Side by side + Play comparison */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--line)]">
        <div
          className="inline-flex items-center gap-3 text-xs"
          role="group"
          aria-label={`Comparison view mode for ${caseTitle}`}
        >
          <button
            type="button"
            onClick={() => setViewMode('slide')}
            aria-pressed={viewMode === 'slide'}
            className={`cursor-pointer transition-colors pb-0.5 border-b ${
              viewMode === 'slide'
                ? 'text-[var(--ink)] font-semibold border-[var(--accent)]'
                : 'text-[var(--ink-soft)] border-transparent hover:text-[var(--ink)]'
            }`}
          >
            Slide
          </button>
          <span className="text-[var(--line)]" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => {
              cancelRunningAnimation();
              setViewMode('side-by-side');
            }}
            aria-pressed={viewMode === 'side-by-side'}
            className={`cursor-pointer transition-colors pb-0.5 border-b ${
              viewMode === 'side-by-side'
                ? 'text-[var(--ink)] font-semibold border-[var(--accent)]'
                : 'text-[var(--ink-soft)] border-transparent hover:text-[var(--ink)]'
            }`}
          >
            Side by side
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          {viewMode === 'slide' && (
            <button
              type="button"
              onClick={handlePlayComparison}
              disabled={isPlaying}
              className="motion-link text-[var(--accent)] hover:text-[var(--accent-hover)] disabled:opacity-60 font-medium underline decoration-[var(--accent)] decoration-1 underline-offset-4 transition-colors cursor-pointer"
            >
              {isPlaying ? 'Playing comparison...' : 'Play comparison'}
            </button>
          )}
          <div className="flex items-center gap-3 text-[var(--ink-soft)]">
            <button
              type="button"
              onClick={(e) => onInspect(before.id, e)}
              className="motion-link hover:text-[var(--accent)] underline decoration-[var(--line)] hover:decoration-[var(--accent)] decoration-1 underline-offset-4 transition-colors cursor-pointer"
            >
              Full-size before
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={(e) => onInspect(after.id, e)}
              className="motion-link hover:text-[var(--accent)] underline decoration-[var(--line)] hover:decoration-[var(--accent)] decoration-1 underline-offset-4 transition-colors cursor-pointer"
            >
              Full-size after
            </button>
          </div>
        </div>
      </div>

      {/* Stable Comparison Viewport */}
      {viewMode === 'slide' ? (
        <div key="slide-view" className="motion-crossfade-300">
          <div
            ref={revealRef}
            data-reveal="image"
            data-revealed={revealReady ? 'true' : 'false'}
            className="max-w-3xl mx-auto"
          >
            <div
              ref={trackRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={
                {
                  '--pos': '50',
                  touchAction: 'pan-y',
                  cursor: 'ew-resize',
                } as React.CSSProperties
              }
              className="relative w-full aspect-[4/3] bg-[var(--bg-alt)] border border-[var(--line-soft)] rounded-2xl overflow-hidden select-none shadow-[var(--shadow-sm)]"
            >
              {/* Placeholder hairline frame while both images decode (CLS 0) */}
              {!imagesReady && (
                <div
                  className="absolute inset-0 bg-[var(--bg-alt)] flex items-center justify-center text-xs text-[var(--ink-soft)]"
                  aria-hidden="true"
                >
                  Loading patient photographs...
                </div>
              )}

              {/* Base Layer: Before photograph (left side 0..pos%) */}
              <img
                {...responsiveImage(before.src, fittedSizes(before.width, before.height))}
                alt={before.alt}
                width={before.width}
                height={before.height}
                loading={eager ? 'eager' : 'lazy'}
                decoding="async"
                referrerPolicy="no-referrer"
                draggable={false}
                className="absolute inset-0 w-full h-full object-contain pointer-events-none"
              />

              {/* Clipped Layer: After photograph (right side pos..100%) */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  clipPath: 'inset(0 0 0 calc(var(--pos, 50) * 1%))',
                  willChange: isDragging || isAnimating ? 'clip-path' : 'auto',
                }}
              >
                <img
                  {...responsiveImage(after.src, fittedSizes(after.width, after.height))}
                  alt={after.alt}
                  width={after.width}
                  height={after.height}
                  loading={eager ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="w-full h-full object-contain bg-[var(--bg-alt)] pointer-events-none"
                />
              </div>

              {/* Quiet Editorial Before / After Labels (fade out when covered) */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-3 left-3 px-2.5 py-1 text-[11px] uppercase tracking-widest font-semibold bg-[var(--field)]/90 text-[var(--ink)] border border-[var(--line)] rounded-md transition-opacity duration-200 ${
                  showBeforeLabel ? 'opacity-100' : 'opacity-0'
                }`}
              >
                Before
              </span>
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-3 right-3 px-2.5 py-1 text-[11px] uppercase tracking-widest font-semibold bg-[var(--accent)]/90 text-[var(--accent-ink)] border border-[var(--accent)] rounded-md transition-opacity duration-200 ${
                  showAfterLabel ? 'opacity-100' : 'opacity-0'
                }`}
              >
                After
              </span>

              {/* Vertical Hairline Divider + Accessible Keyboard Slider Grip */}
              <div
                className="absolute top-0 bottom-0 -translate-x-1/2 pointer-events-none flex items-center justify-center"
                style={{
                  left: 'calc(var(--pos, 50) * 1%)',
                  willChange: isDragging || isAnimating ? 'left' : 'auto',
                }}
              >
                <div className="w-px h-full bg-[var(--accent)]" />
                <button
                  type="button"
                  role="slider"
                  aria-label={`Before and after comparison for ${caseTitle}. Use Left and Right arrow keys to adjust.`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(posState)}
                  aria-valuetext={`${Math.round(posState)}% Before, ${Math.round(100 - posState)}% After`}
                  onKeyDown={handleKeyDown}
                  onPointerDown={(e) => {
                    // Focus grip for keyboard accessibility while letting track handle drag
                    e.currentTarget.focus();
                  }}
                  style={{
                    transform: isDragging ? 'scale(1.1)' : 'scale(1)',
                    transition: 'transform 150ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="pointer-events-auto absolute w-9 h-9 rounded-full bg-[var(--field)] border border-[var(--accent)] text-[var(--accent)] flex items-center justify-center cursor-ew-resize focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
                >
                  <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path
                      d="M7 6L3.5 10L7 14M13 6L16.5 10L13 14"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <p className="mt-2.5 text-xs text-[var(--ink-soft)] text-center">
              Drag the divider or use arrow keys to compare before and after treatment.
            </p>
          </div>
        </div>
      ) : (
        <div
          key="side-by-side-view"
          className="motion-crossfade-300 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {[before, after].map((photo, idx) => {
            const isAfter = photo.stage === 'After Treatment';
            return (
              <figure
                key={photo.id}
                className="motion-row-enter flex flex-col gap-3"
                style={{ '--row-delay': `${idx * 80}ms` } as React.CSSProperties}
              >
                <div className="flex items-baseline justify-between gap-4 pb-2 border-b border-[var(--line)]">
                  <figcaption
                    className={`text-xs uppercase tracking-widest font-semibold ${
                      isAfter ? 'text-[var(--accent)]' : 'text-[var(--ink-soft)]'
                    }`}
                  >
                    {photo.stage}
                  </figcaption>
                  <button
                    type="button"
                    onClick={(e) => onInspect(photo.id, e)}
                    className="motion-link text-xs text-[var(--ink-soft)] hover:text-[var(--accent)] underline decoration-[var(--line)] hover:decoration-[var(--accent)] decoration-1 underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    View full size
                  </button>
                </div>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={(e) => onInspect(photo.id, e)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onInspect(photo.id, e as unknown as React.MouseEvent<HTMLElement>);
                    }
                  }}
                  aria-label={`Inspect ${photo.stage} photograph in full size`}
                  className="motion-lift relative w-full aspect-[4/3] bg-[var(--bg-alt)] border border-[var(--line-soft)] rounded-2xl overflow-hidden flex items-center justify-center cursor-pointer shadow-[var(--shadow-sm)] hover:border-[var(--accent)]"
                >
                  <img
                    {...responsiveImage(photo.src, fittedSizes(photo.width, photo.height))}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading={eager ? 'eager' : 'lazy'}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
              </figure>
            );
          })}
        </div>
      )}
    </div>
  );
};
