import React, { useEffect, useId, useRef, useState } from 'react';
import { BodyZoneId } from '../config/dietData';
import { prefersReducedMotion, useReveal } from '../utils/motion';
import { LensRing } from './hero/HeroLens';

/**
 * Upper-body line drawing for the Diet Plans page. Each area has a faint
 * resting state and a coloured "on" layer that fades in when the chosen plan
 * supports it, then moves gently (the heart beats, blood flows, and so on).
 * A lens travels over the supported areas one by one and shows each one larger;
 * it goes straight to an area when that area is chosen.
 * Movement pauses whenever the figure is off screen, so it costs nothing
 * while the rest of the page scrolls. Styles are in pages/DietPage.css.
 */

interface DietFigureProps {
  zones: BodyZoneId[];
  /** Area being pointed at in the list: the others step back */
  focusZone?: BodyZoneId | null;
  className?: string;
}

const W = 520;
const H = 480;

const CONTOUR =
  'M118 466 C120 432 124 402 128 372 C136 320 140 274 148 230 C154 198 172 184 204 176 C224 170 239 164 239 150 L239 128 C229 118 220 104 219 86 C217 56 232 34 260 34 C288 34 303 56 301 86 C300 104 291 118 281 128 L281 150 C281 164 296 170 316 176 C348 184 366 198 372 230 C380 274 384 320 392 372 C396 402 400 432 402 466';
const INNER_LINES = [
  'M239 128 C246 138 253 143 260 143 C267 143 274 138 281 128',
  'M180 250 C183 300 194 325 194 356 C192 390 180 420 176 466',
  'M340 250 C337 300 326 325 326 356 C328 390 340 420 344 466',
  'M180 250 C176 310 166 390 158 466',
  'M340 250 C344 310 354 390 362 466',
];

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
  liver: { label: 'Liver', side: 'left', y: 316, to: [224, 304] },
};

// Areas light up from head to hips
const ORDER: BodyZoneId[] = ['scalp', 'skin', 'thyroid', 'bones', 'heart', 'blood', 'liver', 'gut'];

/** Where the lens looks for each area */
const LOOK_AT: Record<BodyZoneId, [number, number]> = {
  scalp: [260, 66],
  skin: [196, 196],
  thyroid: [260, 158],
  bones: [246, 236],
  heart: [272, 240],
  blood: [348, 262],
  liver: [248, 300],
  gut: [258, 384],
};
const LENS_ZOOM = 1.75;
const LENS_HOLD_MS = 2800;

export const DietFigure: React.FC<DietFigureProps> = ({ zones, focusZone = null, className = '' }) => {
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

  const active = ORDER.filter((zone) => zones.includes(zone));
  const [tour, setTour] = useState(0);
  const zonesKey = zones.join();
  useEffect(() => setTour(0), [zonesKey]);
  useEffect(() => {
    if (!live || !revealed || focusZone || active.length < 2 || prefersReducedMotion()) return;
    const t = window.setInterval(() => setTour((n) => n + 1), LENS_HOLD_MS);
    return () => window.clearInterval(t);
  }, [live, revealed, focusZone, zonesKey, active.length]);
  const [lx, ly] = LOOK_AT[focusZone ?? active[tour % active.length] ?? 'heart'];

  const maskId = useId();
  const zoneState = (id: BodyZoneId) => {
    const on = revealed && zones.includes(id);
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
            <path d={`${CONTOUR} Z`} className="df-body" />

            <g {...zoneState('skin')}>
              <g className="df-on">
                <path d={CONTOUR} stroke="var(--df-warm)" strokeWidth="13" opacity="0.38" />
                <path d={CONTOUR} strokeWidth="2.2" />
                <path d={CONTOUR} pathLength={100} className="df-skin-glint" stroke="var(--field)" strokeWidth="3" />
              </g>
            </g>

            <path d={CONTOUR} pathLength={1} className="df-line" />
            {INNER_LINES.map((d) => (
              <path key={d} d={d} pathLength={1} className="df-line df-line-late" />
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
      <div ref={stageRef} className="diet-figure" data-drawn={revealed} data-live={live} aria-hidden="true">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block w-full h-auto"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {drawing('')}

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
          style={{ '--x': lx / W, '--y': ly / W, '--zoom': LENS_ZOOM } as React.CSSProperties}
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
        Highlighted areas show where a plan can support your health. It does not show results.
      </p>
    </div>
  );
};
