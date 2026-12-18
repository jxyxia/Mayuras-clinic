import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../utils/motion';
import { SkinArt } from '../look/SkinArt';
import { ART, DEPTHS, depthAt, HAIRS } from '../look/skinGeometry';

const ZOOM = 2.1;
const TOUR_HOLD_MS = 3400;
const REST_BEFORE_TOUR_MS = 2600;

/**
 * Homepage hero picture: the clinic's line drawing of skin with a round lens over it.
 * The lens shows the same drawing larger and in colour. It wanders gently from the
 * surface down to the hair root, follows a cursor or finger, and goes to a depth when
 * its name is pressed. Everything per frame is a transform on an existing layer.
 */
export const HeroLens: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const goToRef = useRef<(depth: number) => void>(() => {});
  const [depth, setDepth] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    const lens = lensRef.current;
    const inner = innerRef.current;
    if (!stage || !lens || !inner) return;

    const still = prefersReducedMotion();
    const hairs = Array.from(stage.querySelectorAll<SVGElement>('[data-hair]'));
    let size = 0;
    let lensSize = 0;
    let raf = 0;
    let inView = false;
    let last = 0;
    let shown = -1;
    let tourStep = 0;
    let tourAt = performance.now() + 2600; // let the drawing arrive first
    let held = false;
    let breeze = 0;
    const pos = { x: DEPTHS[0].x as number, y: DEPTHS[0].y as number };
    const target = { ...pos };

    const place = () => {
      const k = size / ART;
      const cx = pos.x * k;
      const cy = pos.y * k;
      lens.style.transform = `translate3d(${cx - lensSize / 2}px, ${cy - lensSize / 2}px, 0)`;
      inner.style.transform = `translate3d(${lensSize / 2 - cx * ZOOM}px, ${lensSize / 2 - cy * ZOOM}px, 0)`;
      const d = depthAt(pos.y);
      if (d !== shown) {
        shown = d;
        setDepth(d);
      }
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - last || 16);
      last = now;
      if (!held && now > tourAt) {
        tourStep = (depthAt(target.y) + 1) % DEPTHS.length;
        target.x = DEPTHS[tourStep].x;
        target.y = DEPTHS[tourStep].y;
        tourAt = now + TOUR_HOLD_MS;
      }
      // Quick under a hand, unhurried on its own
      const ease = 1 - Math.exp(-dt / (held ? 70 : 420));
      const dx = (target.x - pos.x) * ease;
      pos.x += dx;
      pos.y += (target.y - pos.y) * ease;
      breeze += (Math.max(-5, Math.min(5, dx * 0.9)) - breeze) * (1 - Math.exp(-dt / 160));
      place();
      hairs.forEach((hair, i) => {
        const n = i % HAIRS.length;
        const sway = Math.sin(now / 1500 + n * 1.3) * 1.5 + Math.sin(now / 2700 + n) * 0.7;
        hair.style.transform = `rotate(${(sway + breeze * (1.2 - n * 0.15)).toFixed(3)}deg)`;
      });
      if (inView && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const run = () => {
      if (!still && inView && !raf && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const jump = () => {
      pos.x = target.x;
      pos.y = target.y;
      place();
    };

    const measure = () => {
      size = stage.clientWidth;
      lensSize = lens.offsetWidth;
      place();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    measure();

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      run();
    });
    io.observe(stage);
    document.addEventListener('visibilitychange', run);

    const aim = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      const k = ART / r.width;
      // Lift the lens above a fingertip so the finger never covers it
      const lift = e.pointerType === 'mouse' ? 0 : 54;
      target.x = Math.max(80, Math.min(ART - 80, (e.clientX - r.left) * k));
      target.y = Math.max(100, Math.min(ART - 136, (e.clientY - r.top - lift) * k));
      held = true;
      if (still) jump();
    };
    const release = () => {
      held = false;
      tourAt = performance.now() + REST_BEFORE_TOUR_MS;
    };
    stage.addEventListener('pointerdown', aim);
    stage.addEventListener('pointermove', aim);
    stage.addEventListener('pointerleave', release);
    stage.addEventListener('pointercancel', release);
    stage.addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && release());

    goToRef.current = (d) => {
      target.x = DEPTHS[d].x;
      target.y = DEPTHS[d].y;
      held = false;
      tourAt = performance.now() + TOUR_HOLD_MS * 2;
      if (still) jump();
    };

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', run);
      stage.removeEventListener('pointerdown', aim);
      stage.removeEventListener('pointermove', aim);
      stage.removeEventListener('pointerleave', release);
      stage.removeEventListener('pointercancel', release);
    };
  }, []);

  return (
    <figure className="hero-look">
      <div
        ref={stageRef}
        className="hero-stage"
        role="img"
        aria-label="Drawing of skin layers and hair follicles, with a lens showing them close up"
      >
        <div className="hero-sheet">
          <SkinArt mode="line" drawIn />
        </div>
        <div ref={lensRef} className="look-lens">
          <div className="look-lens-in">
            <div className="look-lens-glass" data-depth={depth}>
              <div ref={innerRef} className="look-lens-art" style={{ width: `calc(100cqw * ${ZOOM})` }}>
                <SkinArt mode="close" />
              </div>
            </div>
            <LensRing />
          </div>
        </div>
      </div>
      <div className="hero-depths" role="group" aria-label="Look at a layer">
        {DEPTHS.map((d, i) => (
          <button
            key={d.id}
            type="button"
            className="hero-depth"
            aria-pressed={depth === i}
            onClick={() => goToRef.current(i)}
          >
            <span className="hero-depth-title">{d.title}</span>
            <span className="hero-depth-text">{d.text}</span>
          </button>
        ))}
      </div>
    </figure>
  );
};

/** The rim of the examining lens, with the fine scale a dermatoscope carries. */
export const LensRing: React.FC = () => (
  <svg className="look-lens-ring" viewBox="0 0 200 200" fill="none" aria-hidden="true">
    <circle cx="100" cy="100" r="97" stroke="var(--accent)" strokeWidth="2.6" />
    <circle cx="100" cy="100" r="94.6" stroke="#FFFCF9" strokeOpacity="0.85" strokeWidth="1.6" />
    <circle
      cx="100"
      cy="100"
      r="90"
      pathLength={360}
      stroke="var(--accent)"
      strokeOpacity="0.55"
      strokeWidth="5"
      strokeDasharray="0.7 5.3"
    />
    <path d="M24 62A86 86 0 0 1 66 22" stroke="#FFFCF9" strokeOpacity="0.8" strokeWidth="3.4" strokeLinecap="round" />
  </svg>
);
