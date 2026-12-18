import React, { useEffect, useRef, useState } from 'react';
import { COMMON_PATIENT_CONCERNS } from '../../config/clinicData';
import { prefersReducedMotion } from '../../utils/motion';
import { AppLink } from '../../utils/router';
import { LensRing } from '../hero/HeroLens';
import { SkinArt } from './SkinArt';
import { ART, DEPTHS } from './skinGeometry';

/** Which concerns begin at which depth */
const AT_DEPTH: Record<(typeof DEPTHS)[number]['id'], string[]> = {
  surface: ['pigmentation-and-melasma', 'chemical-peels-and-skin-brightening'],
  deeper: ['acne-and-acne-scars'],
  root: ['hair-fall-and-thinning', 'patchy-hair-loss', 'prp-and-hair-growth-therapies'],
};

const SCALE = [0.84, 0.92, 1];
const ART_TO_LENS = 2.5;

const mix = (values: readonly number[], p: number) => {
  const i = Math.min(values.length - 2, Math.floor(p));
  return values[i] + (values[i + 1] - values[i]) * (p - i);
};
/** Rests at each depth and travels between them */
const settle = (p: number) => {
  const i = Math.floor(p);
  const t = Math.max(0, Math.min(1, (p - i - 0.18) / 0.64));
  return i + t * t * (3 - 2 * t);
};

/**
 * "What most patients come to us for", told by depth: a fixed lens looks at the
 * hero's drawing and sinks from the surface to the hair root as the page scrolls.
 */
export const DepthJourney: React.FC = () => {
  const lensRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const lens = lensRef.current;
    const art = artRef.current;
    const stepsEl = stepsRef.current;
    if (!lens || !art || !stepsEl) return;
    const steps = Array.from(stepsEl.children) as HTMLElement[];
    const still = prefersReducedMotion();
    let size = lens.clientWidth;
    let raf = 0;
    let last = 0;
    let current = -1;
    let inView = false;
    let shown = 0;

    const read = () => {
      // On phones the lens sits above the text, so the reading line is lower
      const eye = window.innerHeight * (window.innerWidth < 1024 ? 0.68 : 0.5);
      const mids = steps.map((s) => {
        const r = s.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      if (eye <= mids[0]) return 0;
      for (let i = 0; i < mids.length - 1; i++) {
        if (eye < mids[i + 1]) return i + (eye - mids[i]) / (mids[i + 1] - mids[i]);
      }
      return mids.length - 1;
    };
    const draw = (p: number) => {
      const q = still ? Math.round(p) : settle(Math.min(p, 1.9999));
      const k = (size * ART_TO_LENS) / ART;
      const s = mix(SCALE, q);
      const x = mix(DEPTHS.map((d) => d.x), q) * k * s;
      const y = mix(DEPTHS.map((d) => d.y), q) * k * s;
      art.style.transform = `translate3d(${size / 2 - x}px, ${size / 2 - y}px, 0) scale(${s})`;
      if (markerRef.current) markerRef.current.style.transform = `translate3d(0, ${(q / 2) * 100}%, 0)`;
      const a = Math.round(p);
      if (a !== shown) {
        shown = a;
        setActive(a);
      }
    };
    const tick = (now: number) => {
      raf = 0;
      const goal = read();
      const dt = Math.min(50, now - last);
      last = now;
      current += (goal - current) * (still ? 1 : 1 - Math.exp(-dt / 90));
      if (Math.abs(goal - current) < 0.0008) current = goal;
      draw(current);
      if (current !== goal && inView) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (raf || !inView) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const reset = () => {
      size = lens.clientWidth;
      current = read();
      draw(current);
    };
    const ro = new ResizeObserver(reset);
    ro.observe(lens);
    reset();
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        wake();
      },
      { rootMargin: '20%' },
    );
    io.observe(stepsEl);
    window.addEventListener('scroll', wake, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('scroll', wake);
    };
  }, []);

  return (
    <div className="journey">
      <div className="journey-view" aria-hidden="true">
        <div className="journey-lens-wrap">
          <div ref={lensRef} className="journey-lens look-lens-glass" data-depth={active}>
            <div ref={artRef} className="look-lens-art" style={{ width: `${ART_TO_LENS * 100}%` }}>
              <SkinArt mode="close" />
            </div>
          </div>
          <LensRing />
        </div>
        <div className="journey-gauge">
          <span ref={markerRef} className="journey-gauge-travel">
            <span className="journey-gauge-dot" />
          </span>
        </div>
      </div>

      <div ref={stepsRef} className="journey-steps">
        {DEPTHS.map((depth) => (
          <div key={depth.id} className="journey-step">
            <h3 className="journey-title">{depth.title}</h3>
            <p className="journey-note">{depth.text}</p>
            <ul className="journey-list">
              {COMMON_PATIENT_CONCERNS.filter((c) => AT_DEPTH[depth.id].includes(c.id)).map((item) => (
                <li key={item.id}>
                  <AppLink
                    to={`/book?treatment=${encodeURIComponent(item.bookingParam)}&concern=${encodeURIComponent(item.category)}`}
                    className="journey-link"
                  >
                    <span className="journey-link-title">{item.title}</span>
                    <span className="journey-link-text">{item.description}</span>
                    <span className="journey-link-action">Ask about this</span>
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
