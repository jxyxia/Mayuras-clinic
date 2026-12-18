import React from 'react';
import { HeroAura } from './HeroCopy';

/**
 * Trial hero visual B: a fine-line skin and hair-follicle cross-section that
 * draws itself in stroke by stroke once, then stays still.
 *
 * Every stroked path uses pathLength="1" so a single CSS keyframe can draw it;
 * --d is the draw duration and --at the start delay.
 */
type Stroke = {
  d: string;
  at: number;
  dur?: number;
  tone?: 'ink' | 'accent' | 'sage' | 'soft';
  w?: number;
};

const TONE: Record<NonNullable<Stroke['tone']>, string> = {
  ink: 'var(--ink)',
  accent: 'var(--accent)',
  sage: 'var(--secondary)',
  soft: 'var(--ink-soft)',
};

// Layer boundaries (left to right across the panel)
const SURFACE = 'M20 150 C 80 138, 120 162, 180 150 S 280 138, 340 150 S 440 162, 500 150';
const JUNCTION =
  'M20 182 C 60 196, 90 168, 130 182 S 200 196, 240 182 S 310 168, 350 182 S 420 196, 460 182 S 490 176, 500 180';
const DERMIS_BASE = 'M20 372 C 120 362, 200 382, 300 370 S 450 362, 500 372';

const STROKES: Stroke[] = [
  // Skin layers
  { d: SURFACE, at: 200, dur: 1300, tone: 'ink', w: 1.4 },
  { d: JUNCTION, at: 450, dur: 1300, tone: 'accent', w: 1 },
  { d: DERMIS_BASE, at: 700, dur: 1300, tone: 'accent', w: 0.9 },

  // Fine capillary running through the deeper layer
  { d: 'M20 292 C 70 272, 100 316, 150 296 S 240 270, 280 300 S 380 320, 420 292 S 480 280, 500 290', at: 1000, dur: 1500, tone: 'sage', w: 0.9 },
  { d: 'M60 330 C 110 316, 150 344, 210 332 S 300 318, 360 336 S 450 344, 500 330', at: 1150, dur: 1500, tone: 'sage', w: 0.6 },

  // Follicle one: sheath, then the hair growing up and out of the surface
  { d: 'M158 150 C 156 220, 154 290, 160 330 C 164 354, 188 354, 192 330 C 198 290, 194 220, 188 150', at: 1100, dur: 1200, tone: 'accent', w: 1 },
  { d: 'M174 340 L 174 150 C 174 110, 182 76, 202 44', at: 1500, dur: 1300, tone: 'ink', w: 2 },
  // Sebaceous gland beside follicle one
  { d: 'M190 212 C 212 200, 222 224, 206 234 C 222 244, 210 264, 192 254', at: 1700, dur: 900, tone: 'accent', w: 0.8 },

  // Follicle two, slightly angled
  { d: 'M328 152 C 330 220, 334 280, 342 318 C 346 340, 370 338, 370 316 C 368 280, 358 220, 352 152', at: 1300, dur: 1200, tone: 'accent', w: 1 },
  { d: 'M356 328 C 352 260, 344 200, 341 150 C 338 100, 324 68, 296 38', at: 1700, dur: 1300, tone: 'ink', w: 2 },
  { d: 'M330 230 C 308 222, 298 244, 314 252 C 298 262, 310 280, 330 272', at: 1900, dur: 900, tone: 'accent', w: 0.8 },

  // Fine vellus hair near the right edge
  { d: 'M452 176 C 452 160, 456 132, 470 110', at: 2000, dur: 900, tone: 'soft', w: 1 },
];

// Lower tissue (fat lobules) as simple circles
const LOBULES = [
  { cx: 60, cy: 410, r: 26 },
  { cx: 120, cy: 416, r: 30 },
  { cx: 186, cy: 408, r: 26 },
  { cx: 248, cy: 418, r: 30 },
  { cx: 314, cy: 410, r: 27 },
  { cx: 378, cy: 418, r: 30 },
  { cx: 442, cy: 410, r: 26 },
  { cx: 90, cy: 466, r: 24 },
  { cx: 154, cy: 470, r: 26 },
  { cx: 218, cy: 464, r: 24 },
  { cx: 282, cy: 472, r: 26 },
  { cx: 346, cy: 466, r: 24 },
  { cx: 410, cy: 470, r: 26 },
  { cx: 474, cy: 464, r: 22 },
];

// Surface cells: tiny dots just under the skin line
const CELLS = Array.from({ length: 22 }, (_, i) => {
  const x = 32 + i * 21.5;
  const y = 166 + Math.sin(i * 1.3) * 3;
  return { x, y };
}).filter((c) => !(c.x > 150 && c.x < 196) && !(c.x > 322 && c.x < 362));

const NOTES: { n: string; title: string; text: string; pos: string; delay: number }[] = [
  { n: '01', title: 'Surface', text: 'Pigment, texture, acne', pos: 'right-0 sm:-right-6 top-[18%]', delay: 2300 },
  { n: '02', title: 'Deeper layer', text: 'Scars, collagen, cysts', pos: '-left-2 sm:-left-10 top-[50%]', delay: 2450 },
  { n: '03', title: 'Hair root', text: 'Where hair fall begins', pos: 'right-2 sm:-right-6 top-[58%]', delay: 2600 },
];

export const HeroLineArt: React.FC = () => (
  <div className="lg:col-span-6 w-full flex justify-center lg:justify-end">
    <figure className="relative isolate w-full max-w-[520px] mx-auto lg:mx-0 pt-2 pb-6">
      <HeroAura />

      <div className="hero-lineart-panel relative rounded-[28px] overflow-hidden">
        <svg
          viewBox="0 0 520 520"
          className="block w-full h-auto"
          fill="none"
          role="img"
          aria-label="Fine-line illustration of skin layers and hair follicles"
        >
          <defs>
            <linearGradient id="heroDermisFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.07" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="heroSurfaceFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--secondary)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--secondary)" stopOpacity="0.04" />
            </linearGradient>
          </defs>

          {/* Soft tints that fade in once the outlines are drawn */}
          <path
            className="hero-fill"
            style={{ '--at': '1600ms' } as React.CSSProperties}
            d={`${SURFACE} L 500 184 L 20 184 Z`}
            fill="url(#heroSurfaceFill)"
          />
          <path
            className="hero-fill"
            style={{ '--at': '1800ms' } as React.CSSProperties}
            d={`${JUNCTION} L 500 370 L 20 370 Z`}
            fill="url(#heroDermisFill)"
          />

          {/* Fat lobules */}
          <g>
            {LOBULES.map((l, i) => (
              <circle
                key={`${l.cx}-${l.cy}`}
                className="hero-draw"
                pathLength={1}
                cx={l.cx}
                cy={l.cy}
                r={l.r}
                stroke="var(--ink-soft)"
                strokeOpacity={0.35}
                strokeWidth={0.8}
                style={{ '--at': `${900 + i * 55}ms`, '--d': '900ms' } as React.CSSProperties}
              />
            ))}
          </g>

          {/* Main strokes */}
          {STROKES.map((s, i) => (
            <path
              key={i}
              className="hero-draw"
              pathLength={1}
              d={s.d}
              stroke={TONE[s.tone ?? 'accent']}
              strokeWidth={s.w ?? 1}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ '--at': `${s.at}ms`, '--d': `${s.dur ?? 1200}ms` } as React.CSSProperties}
            />
          ))}

          {/* Surface cells */}
          {CELLS.map((c, i) => (
            <circle
              key={i}
              className="hero-fade"
              cx={c.x}
              cy={c.y}
              r={1.6}
              fill="var(--accent)"
              fillOpacity={0.35}
              style={{ '--at': `${1400 + i * 30}ms` } as React.CSSProperties}
            />
          ))}

          {/* Root bulbs with a soft, slow glow */}
          <g className="hero-fade" style={{ '--at': '2100ms' } as React.CSSProperties}>
            <circle className="hero-bulb-glow" cx="175" cy="338" r="12" fill="var(--accent)" fillOpacity="0.14" />
            <circle cx="175" cy="340" r="4.5" fill="var(--accent)" />
            <circle className="hero-bulb-glow" cx="356" cy="326" r="12" fill="var(--accent)" fillOpacity="0.14" />
            <circle cx="356" cy="328" r="4.5" fill="var(--accent)" />
          </g>
        </svg>
      </div>

      {/* Annotation cards that arrive after the drawing finishes */}
      {NOTES.map((note) => (
        <div
          key={note.n}
          className={`hero-chip absolute ${note.pos}`}
          style={{ '--chip-delay': `${note.delay}ms` } as React.CSSProperties}
        >
          <span className="font-mono text-xs text-[var(--accent)] font-semibold">{note.n}</span>
          <span>
            <span className="block font-semibold text-[var(--ink)] text-sm leading-tight">{note.title}</span>
            <span className="hidden sm:block text-xs text-[var(--ink-soft)]">{note.text}</span>
          </span>
        </div>
      ))}
    </figure>
  </div>
);
