/**
 * The clinic's skin drawing, worked out once as plain path strings.
 * The hero, its lens and the scroll journey all show this same drawing,
 * so travelling deeper on scroll is literally moving through the hero picture.
 * Drawing space: 640 x 640.
 */
export const ART = 640;

type Pt = [number, number];
const r1 = (n: number) => Math.round(n * 10) / 10;
const line = (pts: Pt[], close = false) =>
  pts.map(([x, y], i) => `${i ? 'L' : 'M'}${r1(x)} ${r1(y)}`).join('') + (close ? 'Z' : '');

/** Repeatable scatter, so the drawing is identical on every visit. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export const surfaceY = (x: number) => 170 + 6 * Math.sin(x / 62) + 3 * Math.sin(x / 27 + 1);
const junctionY = (x: number) => surfaceY(x) + 46 + 11 * Math.sin(x / 13.5) + 3 * Math.sin(x / 41);
const baseY = (x: number) => 452 + 9 * Math.sin(x / 70 + 2) + 4 * Math.sin(x / 31);

const across = (f: (x: number) => number, step = 4): Pt[] => {
  const pts: Pt[] = [];
  for (let x = 0; x <= ART; x += step) pts.push([x, f(x)]);
  return pts;
};

const surfacePts = across(surfaceY);
const junctionPts = across(junctionY, 3);
const basePts = across(baseY);

export const SURFACE = line(surfacePts);
export const JUNCTION = line(junctionPts);
export const BASE = line(basePts);
export const EPIDERMIS_FILL = line([...surfacePts, ...[...junctionPts].reverse()], true);
export const DERMIS_FILL = line([...junctionPts, ...[...basePts].reverse()], true);
export const FAT_FILL = line([...basePts, [ART, ART], [0, ART]], true);

/* ---------- Hairs ---------- */
interface HairSpec {
  x: number;
  root: Pt;
  tip: Pt;
  thick: number;
  gland?: 1 | -1;
}

const HAIR_SPECS: HairSpec[] = [
  { x: 205, root: [172, 506], tip: [268, 14], thick: 1, gland: 1 },
  { x: 418, root: [392, 488], tip: [476, 34], thick: 1, gland: -1 },
  { x: 78, root: [64, 392], tip: [112, 74], thick: 0.55 },
  { x: 566, root: [552, 412], tip: [604, 62], thick: 0.6 },
];

function buildHair(spec: HairSpec) {
  const start: Pt = [spec.x, surfaceY(spec.x)];
  const [rx, ry] = spec.root;
  const ctrl: Pt = [(spec.x + rx) / 2 + 8, (start[1] + ry) / 2];
  const at = (t: number): Pt => [
    (1 - t) ** 2 * start[0] + 2 * (1 - t) * t * ctrl[0] + t * t * rx,
    (1 - t) ** 2 * start[1] + 2 * (1 - t) * t * ctrl[1] + t * t * ry,
  ];
  const normal = (t: number): Pt => {
    const a = at(Math.max(0, t - 0.01));
    const b = at(Math.min(1, t + 0.01));
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    return [-dy / len, dx / len];
  };
  // Width of the follicle: a narrow neck that swells into the bulb, then closes
  const half = (t: number) => {
    const neck = 9 + 3 * Math.max(0, 1 - t / 0.12);
    const bulb = 13 * Math.exp(-(((t - 0.91) / 0.07) ** 2));
    const close = t > 0.93 ? Math.sqrt(Math.max(0, 1 - ((t - 0.93) / 0.07) ** 2)) : 1;
    return (neck + bulb) * close * spec.thick;
  };
  const tube = (scale: number, from = 0, to = 1) => {
    const left: Pt[] = [];
    const right: Pt[] = [];
    for (let i = 0; i <= 48; i++) {
      const t = from + ((to - from) * i) / 48;
      const [px, py] = at(t);
      const [nx, ny] = normal(t);
      const w = half(t) * scale;
      left.push([px + nx * w, py + ny * w]);
      right.push([px - nx * w, py - ny * w]);
    }
    return { left, right };
  };
  const outer = tube(1);
  const inner = tube(0.66, 0.02, 0.97);

  // Hair inside the skin: an even shaft running down to the bulb
  const shaftW = 2.6 * spec.thick;
  const shaftL: Pt[] = [];
  const shaftR: Pt[] = [];
  for (let i = 0; i <= 30; i++) {
    const t = (0.92 * i) / 30;
    const [px, py] = at(t);
    const [nx, ny] = normal(t);
    shaftL.push([px + nx * shaftW, py + ny * shaftW]);
    shaftR.push([px - nx * shaftW, py - ny * shaftW]);
  }

  // Oil gland: one lobed outline opening into the neck
  let gland = '';
  let glandCore = '';
  if (spec.gland) {
    const [gx, gy] = at(0.33);
    const cx = gx + spec.gland * 29;
    const cy = gy + 12;
    const lobed = (size: number): Pt[] =>
      Array.from({ length: 60 }, (_, i) => {
        const a = (i / 60) * Math.PI * 2;
        const r = size * (1 + 0.17 * Math.cos(5 * a + 0.6));
        return [cx + r * 0.88 * Math.cos(a), cy + r * 1.22 * Math.sin(a)];
      });
    gland = line(lobed(17), true);
    glandCore = line(lobed(9), true);
  }

  // The hair above the skin is its own small picture, so it can sway from where it leaves the skin
  const pad = 6;
  const box = {
    x: spec.x - 14,
    y: spec.tip[1] - pad,
    w: spec.tip[0] - spec.x + 14 + pad,
    h: start[1] - spec.tip[1] + pad,
  };
  const ox = spec.x - box.x;
  const oy = box.h;
  const tx = spec.tip[0] - box.x;
  const ty = pad;
  // Leaves the skin along the follicle's own line, then bends towards the tip
  const c1x = ox + 6;
  const c1y = oy * 0.6;
  const w = shaftW;
  const above =
    `M${r1(ox - w)} ${r1(oy + 2)}Q${r1(c1x - w)} ${r1(c1y)} ${r1(tx)} ${r1(ty)}` +
    `Q${r1(c1x + w)} ${r1(c1y)} ${r1(ox + w)} ${r1(oy + 2)}Z`;

  return {
    sheath: line([...outer.left, ...outer.right.reverse()]),
    inner: line([...inner.left, ...inner.right.reverse()], true),
    shaft: line([...shaftL, ...shaftR.reverse()], true),
    gland,
    glandCore,
    root: at(0.94),
    thick: spec.thick,
    above,
    box,
    pivot: `${r1((ox / box.w) * 100)}% 100%`,
  };
}

export const HAIRS = HAIR_SPECS.map(buildHair);

const nearHair = (x: number, y: number, gap: number) =>
  HAIR_SPECS.some((h) => {
    const t = (y - surfaceY(h.x)) / (h.root[1] - surfaceY(h.x));
    if (t < -0.1 || t > 1.08) return false;
    const hx = h.x + (h.root[0] - h.x) * t;
    return Math.abs(x - hx) < (gap + (t > 0.8 ? 12 : 0)) * Math.max(0.7, h.thick);
  });

/* ---------- Surface cells ---------- */
const rnd = seeded(77);
export const CELL_ROWS = [0.24, 0.5, 0.76].flatMap((depth, row) => {
  const cells: { x: number; y: number; rx: number; ry: number }[] = [];
  const size = 6.2 - row * 0.5;
  for (let x = 6 + row * 4; x < ART; x += size * 2 + 1.6) {
    const top = surfaceY(x);
    const y = top + (junctionY(x) - top) * depth;
    if (!nearHair(x, y, 15)) cells.push({ x: r1(x), y: r1(y), rx: size, ry: r1(3.4 + row * 0.75) });
  }
  return cells;
});
const dot = (x: number, y: number, r: number) =>
  `M${r1(x - r)} ${r1(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
const oval = (x: number, y: number, rx: number, ry: number) =>
  `M${r1(x - rx)} ${r1(y)}a${rx} ${ry} 0 1 0 ${r1(rx * 2)} 0a${rx} ${ry} 0 1 0 ${r1(-rx * 2)} 0`;
export const CELLS = CELL_ROWS.map((c) => oval(c.x, c.y, c.rx, c.ry)).join('');
export const NUCLEI = CELL_ROWS.map((c) => dot(c.x, c.y, 1.3)).join('');
export const CELL_DOTS = CELL_ROWS.filter((_, i) => i % 3 === 0).map((c) => dot(c.x, c.y, 1.3)).join('');

/** A patch of pigment in the surface: shown when looking at the first depth */
export const PIGMENT = CELL_ROWS.filter((c) => c.x > 268 && c.x < 366 && rnd() > 0.25)
  .map((c) => oval(c.x, c.y, c.rx, c.ry))
  .join('');

/* ---------- Deeper layer ---------- */
function fibres(count: number, seed: number) {
  const rand = seeded(seed);
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = rand() * 600 + 10;
    const y = 246 + rand() * 190;
    const len = 34 + rand() * 60;
    const tilt = (rand() - 0.5) * 22;
    const bend = (rand() - 0.5) * 20;
    if (nearHair(x, y, 34) || nearHair(x + len, y + tilt, 34) || nearHair(x + len / 2, y, 34)) continue;
    d += `M${r1(x)} ${r1(y)}q${r1(len / 4)} ${r1(bend)} ${r1(len / 2)} ${r1(tilt / 2)}t${r1(len / 2)} ${r1(tilt / 2)}`;
  }
  return d;
}
export const FIBRES_LIGHT = fibres(46, 4127);
export const FIBRES_FULL = fibres(210, 9931);

/** A dense band of fibres lying one way, as in a scar (a small cyst is drawn beside it) */
export const SCAR = Array.from({ length: 13 }, (_, i) => {
  const v = (i - 6) / 6; // -1 top, 1 bottom
  const reach = 46 * Math.sqrt(1.12 - v * v);
  const y = 306 + v * 21;
  const wave = 3 + (i % 3) * 1.6;
  return `M${r1(290 - reach)} ${r1(y - v * 5)}q${r1(reach / 2)} ${r1(-wave)} ${r1(reach)} ${r1(v * 3)}t${r1(reach)} ${r1(-v * 2)}`;
}).join('');

export const VESSEL_A = 'M0 398C60 372 104 420 160 394S284 410 340 392S470 408 530 388S600 384 640 396';
export const VESSEL_B = 'M0 424C58 410 108 440 170 422S300 436 372 418S540 408 640 424';
/** Fine loops rising from the vessels towards the surface */
export const LOOPS = [34, 128, 262, 326, 356, 474, 520, 620]
  .map((x) => {
    const top = junctionY(x) + 13;
    return `M${x - 5} 396C${x - 12} 340 ${x - 4} 290 ${x - 4} ${r1(top + 8)}Q${x} ${r1(top - 6)} ${x + 4} ${r1(top + 8)}C${x + 4} 300 ${x + 11} 350 ${x + 6} 420`;
  })
  .join('');

/* ---------- Fat ---------- */
export const LOBULES = (() => {
  const rand = seeded(311);
  let d = '';
  for (let row = 0; row < 5; row++) {
    for (let col = -1; col < 15; col++) {
      const x = col * 46 + (row % 2 ? 23 : 0) + (rand() - 0.5) * 7;
      const y = 488 + row * 38 + (rand() - 0.5) * 6;
      const r = 23 + rand() * 3.5;
      if (y - r < baseY(Math.max(0, x)) + 2) continue;
      if (Math.hypot(x - 172, y - 500) < 41 || Math.hypot(x - 392, y - 482) < 41) continue;
      d += oval(x, y, r1(r * 1.05), r1(r * 0.86));
    }
  }
  return d;
})();

/** Where the lens and the scroll camera look at each depth (drawing units) */
export const DEPTHS = [
  { id: 'surface', title: 'Surface', text: 'Pigment, texture, acne', x: 316, y: 190 },
  { id: 'deeper', title: 'Deeper layer', text: 'Scars, collagen, cysts', x: 304, y: 318 },
  { id: 'root', title: 'Hair root', text: 'Where hair fall begins', x: 176, y: 478 },
] as const;

/** Which depth a height in the drawing belongs to */
export const depthAt = (y: number) => (y < 246 ? 0 : y < 425 ? 1 : 2);
