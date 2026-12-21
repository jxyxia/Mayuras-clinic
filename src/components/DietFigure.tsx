import React, { useEffect, useId, useRef, useState } from 'react';
import { BodyZoneId, DietPlanItem } from '../config/dietData';
import { prefersReducedMotion, useReveal } from '../utils/motion';
import { LensRing } from './hero/HeroLens';

/**
 * Upper-body line drawing for the Diet Plans page. Each area has a faint
 * resting state and a coloured "on" layer that fades in when the chosen plan
 * supports it, then moves gently (the heart beats, blood flows, and so on).
 * A lens travels over the supported areas one by one and shows each one larger;
 * it goes straight to an area when that area is chosen.
 * Choosing a weight plan first changes the body's outline: it slims, or fills out.
 * Movement pauses whenever the figure is off screen, so it costs nothing
 * while the rest of the page scrolls. Styles are in pages/DietPage.css.
 */

interface DietFigureProps {
  planId: string;
  body: DietPlanItem['body'];
  zones: BodyZoneId[];
  /** Area being pointed at in the list: the others step back */
  focusZone?: BodyZoneId | null;
  className?: string;
}

const W = 520;
const H = 480;

/*
 * The outline at three builds: thin (-1), steady (0) and full (1). Each row is the
 * left half as points of one curved path; the right half mirrors it, and any build
 * in between is a mix of two rows.
 */
type Build = [thin: number[], steady: number[], full: number[]];
const CONTOUR_BUILD: Build = [
  [134, 466, 135, 432, 138, 402, 141, 372, 147, 320, 150, 274, 158, 234, 164, 203, 180, 188, 208, 179, 228, 173, 243, 166, 243, 152, 243, 144, 243, 136, 243, 128, 233, 119, 223, 105, 221, 86, 219, 56, 233, 34, 260, 34],
  [118, 466, 120, 432, 124, 402, 128, 372, 136, 320, 140, 274, 148, 230, 154, 198, 172, 184, 204, 176, 224, 170, 239, 164, 239, 150, 239, 143, 239, 135, 239, 128, 229, 118, 220, 104, 219, 86, 217, 56, 232, 34, 260, 34],
  [92, 466, 92, 430, 97, 398, 102, 368, 110, 316, 118, 268, 130, 226, 140, 196, 164, 182, 198, 175, 220, 170, 234, 165, 234, 153, 234, 147, 234, 141, 234, 135, 221, 126, 211, 108, 212, 86, 212, 54, 231, 34, 260, 34],
];
const CHIN_BUILD: Build = [
  [243, 128, 248, 137, 254, 142, 260, 142],
  [239, 128, 246, 138, 253, 143, 260, 143],
  [234, 135, 242, 147, 251, 152, 260, 152],
];
const TORSO_BUILD: Build = [
  [184, 252, 190, 300, 207, 325, 207, 356, 206, 390, 196, 420, 192, 466],
  [180, 250, 183, 300, 194, 325, 194, 356, 192, 390, 180, 420, 176, 466],
  [172, 252, 166, 300, 158, 330, 156, 360, 155, 394, 158, 428, 160, 466],
];
const ARM_BUILD: Build = [
  [184, 252, 181, 310, 172, 390, 165, 466],
  [180, 250, 176, 310, 166, 390, 158, 466],
  [172, 252, 164, 306, 146, 384, 134, 466],
];

const at = ([thin, steady, full]: Build, build: number) =>
  steady.map((n, i) => n + ((build < 0 ? thin : full)[i] - n) * Math.abs(build));
const toPath = (n: number[]) => {
  const p = n.map((v) => v.toFixed(1));
  return `M${p[0]} ${p[1]} C${p.slice(2).join(' ')}`;
};
const mirror = (n: number[]) => n.map((v, i) => (i % 2 ? v : W - v));
const whole = (left: number[]) => {
  const right: number[] = [];
  for (let i = left.length - 4; i >= 0; i -= 2) right.push(W - left[i], left[i + 1]);
  return [...left, ...right];
};

const outlineAt = (build: number) => {
  const contour = toPath(whole(at(CONTOUR_BUILD, build)));
  const torso = at(TORSO_BUILD, build);
  const arm = at(ARM_BUILD, build);
  return {
    body: `${contour} Z`,
    contour,
    chin: toPath(whole(at(CHIN_BUILD, build))),
    torsoLeft: toPath(torso),
    torsoRight: toPath(mirror(torso)),
    armLeft: toPath(arm),
    armRight: toPath(mirror(arm)),
  };
};
type OutlinePart = keyof ReturnType<typeof outlineAt>;
const STEADY = outlineAt(0);
const INNER_PARTS: OutlinePart[] = ['chin', 'torsoLeft', 'torsoRight', 'armLeft', 'armRight'];

/** The tape follows the waist, and its loose end grows as it is pulled in */
const tapeAt = (build: number) => {
  const half = W / 2 - at(TORSO_BUILD, build)[6];
  const [l, r] = [W / 2 - half, W / 2 + half];
  return {
    band: `M${l.toFixed(1)} 350 C${(l + half * 0.45).toFixed(1)} 369 ${(r - half * 0.45).toFixed(1)} 369 ${r.toFixed(1)} 350`,
    tail: `M281 361 L287 ${(376 + (1 - build) * 46).toFixed(1)}`,
  };
};

const TAPE_START = tapeAt(0);

/** Where each kind of plan starts and ends */
const CHANGE: Record<DietPlanItem['body'], { from?: number; to: number }> = {
  steady: { to: 0 },
  slims: { from: 1, to: 0.12 },
  fills: { from: -1, to: 0 },
};
const LEAD_MS = 550;
const HOLD_MS = 200;
const CHANGE_MS = 2300;
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));

const DELTOID = 'M196 184 C172 187 158 201 153 232 C155 246 160 251 166 252 C171 233 182 212 201 199 C204 192 202 185 196 184 Z';
const BICEPS = 'M161 260 C149 274 144 300 143 326 C145 341 154 345 161 336 C169 314 175 288 174 264 C171 255 165 254 161 260 Z';
const FIBRES = ['M192 191 C176 199 166 214 160 240', 'M196 196 C182 205 171 220 165 244', 'M163 266 C155 284 151 306 150 332', 'M169 267 C165 288 160 310 155 333'];

// Centre-parted hair: a soft shape with strands that sweep out from the roots
const HAIR_SHAPE =
  'M215 92 C210 52 230 29 260 29 C290 29 310 52 305 92 C301 74 282 68 260 45 C238 68 219 74 215 92 Z';
const HAIR = [-1, 1].flatMap((side) =>
  [0, 1, 2, 3, 4].map((i) => {
    const x = (offset: number) => (260 + side * offset).toFixed(1);
    return `M${x(1)} ${30 + i * 3.6} C${x(24 - i * 2)} ${29 + i * 6.5} ${x(43 - i * 2)} ${48 + i * 5} ${x(44.5 - i * 2.2)} ${88 - i * 2.5}`;
  }),
);

const THYROID =
  'M257 160 C251 150 244 153 246 163 C248 172 255 172 260 166 C265 172 272 172 274 163 C276 153 269 150 263 160 C262 162 258 162 257 160 Z';
const HEART =
  'M274 258 C258 246 251 236 252 225 C253 214 267 211 274 222 C281 211 295 214 296 225 C297 236 290 246 274 258 Z';
const LIVER =
  'M210 296 C212 279 232 274 254 276 C270 277 282 280 290 285 C282 297 262 301 248 311 C236 321 222 325 215 317 C210 311 209 304 210 296 Z';
const GUT =
  'M232 344 H284 A10 10 0 0 1 284 364 H238 A10 10 0 0 0 238 384 H284 A10 10 0 0 1 284 404 H238 A10 10 0 0 0 238 424 H262';

const RIBS = [0, 1, 2, 3, 4].flatMap((i) => {
  const y = 200 + i * 19;
  const w = i === 4 ? 57 : 44 + i * 5;
  return [
    `M254 ${y} C${254 - w * 0.6} ${y - 9} ${254 - w} ${y + 3} ${254 - w} ${y + 20}`,
    `M266 ${y} C${266 + w * 0.6} ${y - 9} ${266 + w} ${y + 3} ${266 + w} ${y + 20}`,
  ];
});
const COLLARBONES = ['M254 186 C236 180 214 184 194 190', 'M266 186 C284 180 306 184 326 190'];
const SPINE = Array.from({ length: 11 }, (_, i) => 184 + i * 14);

const VESSELS = [
  'M274 220 C270 196 252 190 250 150 L249 128',
  'M274 220 C278 198 270 180 271 150 L272 128',
  'M274 222 C300 196 334 196 350 224 C360 262 366 330 376 456',
  'M274 222 C246 194 186 196 170 224 C160 262 154 330 144 456',
  'M274 250 C266 290 260 320 260 372 C258 400 226 420 212 462',
  'M260 372 C262 400 294 420 308 462',
];

/** Where each label sits, and the point on the body its line leads to */
const CALLOUTS: Record<BodyZoneId, { label: string; side: 'left' | 'right'; y: number; to: [number, number] }> = {
  scalp: { label: 'Hair roots', side: 'right', y: 52, to: [294, 56] },
  heart: { label: 'Heart', side: 'right', y: 196, to: [290, 232] },
  blood: { label: 'Blood', side: 'right', y: 298, to: [365, 298] },
  gut: { label: 'Digestion', side: 'right', y: 402, to: [292, 394] },
  thyroid: { label: 'Thyroid', side: 'left', y: 78, to: [248, 160] },
  skin: { label: 'Skin', side: 'left', y: 128, to: [186, 181] },
  bones: { label: 'Bones', side: 'left', y: 216, to: [206, 236] },
  muscles: { label: 'Muscles', side: 'left', y: 272, to: [154, 292] },
  liver: { label: 'Liver', side: 'left', y: 316, to: [224, 304] },
};

// Areas light up from head to hips
const ORDER: BodyZoneId[] = ['scalp', 'skin', 'thyroid', 'bones', 'muscles', 'heart', 'blood', 'liver', 'gut'];

/** Where the lens looks for each area */
const LOOK_AT: Record<BodyZoneId, [number, number]> = {
  scalp: [260, 66],
  skin: [196, 196],
  thyroid: [260, 158],
  bones: [246, 236],
  muscles: [168, 250],
  heart: [272, 240],
  blood: [348, 262],
  liver: [248, 300],
  gut: [258, 384],
};
const LENS_ZOOM = 1.75;
const LENS_HOLD_MS = 2800;

export const DietFigure: React.FC<DietFigureProps> = ({ planId, body, zones, focusZone = null, className = '' }) => {
  const { ref: revealRef, revealed } = useReveal<HTMLDivElement>({ threshold: 0.2 });
  const stageRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Which plan the areas are lit for, and which one the outline has settled into
  const [firstPlan] = useState(planId);
  const [litFor, setLitFor] = useState(planId);
  const [settledFor, setSettledFor] = useState(planId);
  const buildRef = useRef(0);
  const lit = litFor === planId;
  const settled = settledFor === planId;
  const hurry = focusZone !== null;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || settled || !live) return;
    const main = stage.querySelectorAll<SVGPathElement>('.df-main [data-part]');
    const copy = stage.querySelectorAll<SVGPathElement>('.df-lens-art [data-part]');
    const band = stage.querySelectorAll<SVGPathElement>('[data-tape="band"]');
    const tail = stage.querySelectorAll<SVGPathElement>('[data-tape="tail"]');
    const ribs = stage.querySelector<SVGGElement>('.df-main .df-bones .df-off');

    const shape = (paths: NodeListOf<SVGPathElement>, build: number) => {
      const outline = outlineAt(build);
      paths.forEach((p) => p.setAttribute('d', outline[p.dataset.part as OutlinePart]));
    };
    const draw = (build: number) => {
      buildRef.current = build;
      shape(main, build);
      // Ribs show a little more on a thin body
      if (ribs) ribs.style.strokeWidth = String(1 + Math.max(0, -build));
      if (body !== 'slims') return;
      const tape = tapeAt(build);
      band.forEach((p) => p.setAttribute('d', tape.band));
      tail.forEach((p) => p.setAttribute('d', tape.tail));
    };

    const { from, to } = CHANGE[body];
    const finish = () => {
      draw(to);
      shape(copy, to);
      setLitFor(planId);
      setSettledFor(planId);
    };
    if (hurry || prefersReducedMotion()) {
      finish();
      return;
    }

    const start = buildRef.current;
    const first = from ?? to;
    if (from === undefined) setLitFor(planId);
    let raf = 0;
    let began = 0;
    const tick = (now: number) => {
      began ||= now;
      const t = now - began;
      const change = (t - LEAD_MS - HOLD_MS) / CHANGE_MS;
      if (from === undefined ? t >= LEAD_MS : change >= 1) {
        finish();
        return;
      }
      if (t < LEAD_MS) draw(start + (first - start) * easeInOut(t / LEAD_MS));
      else draw(first + (to - first) * easeInOut(Math.max(0, change)));
      if (change > 0.8) setLitFor(planId);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [planId, body, settled, live, hurry]);

  const active = ORDER.filter((zone) => zones.includes(zone));
  const [tour, setTour] = useState(0);
  const zonesKey = zones.join();
  useEffect(() => setTour(0), [zonesKey]);
  useEffect(() => {
    if (!live || !revealed || !settled || focusZone || active.length < 2 || prefersReducedMotion()) return;
    const t = window.setInterval(() => setTour((n) => n + 1), LENS_HOLD_MS);
    return () => window.clearInterval(t);
  }, [live, revealed, settled, focusZone, zonesKey, active.length]);
  const [lx, ly] = LOOK_AT[focusZone ?? active[tour % active.length] ?? 'heart'];

  const maskId = useId();
  const zoneState = (id: BodyZoneId) => {
    const on = revealed && lit && zones.includes(id);
    return {
      'data-on': on,
      'data-dim': on && focusZone !== null && focusZone !== id,
      style: { '--zd': on ? `${active.indexOf(id) * 110}ms` : '0ms' } as React.CSSProperties,
    };
  };

  // Drawn twice: the figure itself, and the larger copy seen through the lens
  const drawing = (copy: '' | 'lens') => (
    <>
          <defs>
            <linearGradient id={`${maskId}f${copy}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0.87" stopColor="#fff" />
              <stop offset="0.97" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id={`${maskId}m${copy}`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
              <rect width={W} height={H} fill={`url(#${maskId}f${copy})`} />
            </mask>
          </defs>

          <g mask={`url(#${maskId}m${copy})`}>
            <path data-part="body" d={STEADY.body} className="df-body" />

            <g {...zoneState('skin')}>
              <g className="df-on">
                <path data-part="contour" d={STEADY.contour} stroke="var(--df-warm)" strokeWidth="13" opacity="0.38" />
                <path data-part="contour" d={STEADY.contour} strokeWidth="2.2" />
                <path data-part="contour" d={STEADY.contour} pathLength={100} className="df-skin-glint" stroke="var(--field)" strokeWidth="3" />
              </g>
            </g>

            <path data-part="contour" d={STEADY.contour} pathLength={1} className="df-line" />
            {INNER_PARTS.map((part) => (
              <path key={part} data-part={part} d={STEADY[part]} pathLength={1} className="df-line df-line-late" />
            ))}

            <g {...zoneState('bones')} className="df-bones">
              {(['df-off', 'df-on'] as const).map((layer) => (
                <g key={layer} className={layer} strokeWidth={2.2}>
                  {[...COLLARBONES, ...RIBS].map((d) => (
                    <path key={d} d={d} />
                  ))}
                  {SPINE.map((y, i) => (
                    <rect
                      key={y}
                      x="255"
                      y={y}
                      width="10"
                      height="8"
                      rx="3"
                      className={layer === 'df-on' ? 'df-vertebra' : undefined}
                      style={{ animationDelay: `${i * 90}ms` }}
                    />
                  ))}
                </g>
              ))}
            </g>

            <g {...zoneState('muscles')}>
              <g className="df-on">
                {[undefined, `translate(${W} 0) scale(-1 1)`].map((flip) => (
                  <g key={flip ?? 'left'} transform={flip}>
                    <path d={DELTOID} className="df-muscle" />
                    <path d={BICEPS} className="df-muscle df-breathe" />
                    {FIBRES.map((d) => (
                      <path key={d} d={d} className="df-fibre" />
                    ))}
                  </g>
                ))}
              </g>
            </g>

            <g {...zoneState('blood')}>
              <g className="df-off">
                {VESSELS.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
              <g className="df-on">
                {VESSELS.map((d) => (
                  <React.Fragment key={d}>
                    <path d={d} stroke="var(--df-red)" strokeWidth="1.6" opacity="0.5" />
                    <path d={d} className="df-flow" stroke="var(--df-red)" strokeWidth="3.4" />
                  </React.Fragment>
                ))}
              </g>
            </g>

            <g {...zoneState('liver')}>
              <path d={LIVER} className="df-off" />
              <g className="df-on">
                <path d={LIVER} className="df-organ df-breathe" />
              </g>
            </g>

            <g {...zoneState('gut')}>
              <path d={GUT} className="df-off" />
              <g className="df-on">
                <path d={GUT} strokeWidth="16" />
                <path d={GUT} stroke="var(--df-fill)" strokeWidth="12.5" />
                <path d={GUT} className="df-digest" strokeWidth="4.5" />
              </g>
            </g>

            <g {...zoneState('heart')} className="df-heart">
              <path d={HEART} className="df-off" />
              <g className="df-on">
                <circle cx="274" cy="234" r="24" className="df-pulse" />
                <path d={HEART} className="df-organ df-beat" />
              </g>
            </g>

            <g {...zoneState('thyroid')}>
              <path d={THYROID} className="df-off" />
              <g className="df-on">
                <path d={THYROID} className="df-organ df-breathe" />
              </g>
            </g>
          </g>

          <g {...zoneState('scalp')}>
            <g className="df-on">
              <path d={HAIR_SHAPE} fill="var(--df-fill)" stroke="none" />
              {HAIR.map((d, i) => (
                <path
                  key={d}
                  d={d}
                  pathLength={1}
                  className="df-hair"
                  style={{ '--hd': `${200 + i * 55}ms` } as React.CSSProperties}
                />
              ))}
            </g>
          </g>
    </>
  );

  return (
    <div ref={revealRef} className={className}>
      <div ref={stageRef} className="diet-figure" data-drawn={revealed} data-live={live} data-moving={!settled} aria-hidden="true">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="df-main block w-full h-auto"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {drawing('')}

          <g className="df-tape" data-show={body === 'slims' && !settled}>
            {(['edge', 'band', 'ticks'] as const).map((layer) => (
              <React.Fragment key={layer}>
                <path data-tape="tail" d={TAPE_START.tail} className={`df-tape-${layer}`} />
                <path data-tape="band" d={TAPE_START.band} className={`df-tape-${layer}`} />
              </React.Fragment>
            ))}
          </g>

          {ORDER.map((id) => {
            const { side, y, to } = CALLOUTS[id];
            const x = side === 'left' ? 84 : W - 84;
            const elbow = side === 'left' ? x + 18 : x - 18;
            return (
              <g key={id} {...zoneState(id)} className="df-callout">
                <path d={`M${x} ${y} H${elbow} L${to[0]} ${to[1]}`} pathLength={1} className="df-leader" />
                <circle cx={to[0]} cy={to[1]} r="3.5" className="df-dot" />
              </g>
            );
          })}
        </svg>

        <div
          className="df-lens"
          style={{ '--x': lx / W, '--y': ly / W, '--zoom': LENS_ZOOM, '--lens-in': planId === firstPlan ? '1300ms' : '150ms' } as React.CSSProperties}
        >
          <div className="look-lens-glass df-lens-glass">
            <svg viewBox={`0 0 ${W} ${H}`} className="df-lens-art" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {drawing('lens')}
            </svg>
          </div>
          <LensRing />
        </div>

        {ORDER.map((id) => {
          const { label, side, y } = CALLOUTS[id];
          const state = zoneState(id);
          return (
            <span
              key={id}
              {...state}
              className={`df-label df-label-${side}`}
              style={{ ...state.style, top: `${(y / H) * 100}%` }}
            >
              {label}
            </span>
          );
        })}
      </div>

      <p className="text-xs text-[var(--ink-soft)] text-center max-w-xs mx-auto mt-2 leading-relaxed">
        This drawing shows where a plan can support your health. It does not show results.
      </p>
    </div>
  );
};
