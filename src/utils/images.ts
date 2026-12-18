import { IMAGE_VARIANTS } from '../config/imageVariants';

/**
 * Right-sized photos. scripts/optimize-images.py makes WebP copies of each photo
 * at several widths; this turns a photo's normal path into src/srcSet/sizes so
 * the browser downloads the smallest copy that is sharp on the visitor's screen.
 * Photos without copies are returned unchanged.
 */

export const SIZES = {
  /** Treatment cards: 3 columns on desktop, 2 on tablets, 1 on phones */
  treatmentCard: '(min-width: 1024px) 420px, (min-width: 768px) 46vw, 92vw',
  /** Large photo at the top of a treatment page */
  treatmentHero: '(min-width: 1024px) 46vw, 92vw',
  /** Half-width photos beside text */
  half: '(min-width: 1024px) 50vw, 92vw',
  /** Full-width photos inside the page container */
  wide: '(min-width: 1280px) 1200px, 95vw',
  /** Small photos (a third of the page or less) */
  third: '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 92vw',
} as const;

/** Sizes for a whole photo fitted (not cropped) inside a 4:3 frame up to 768px wide */
export function fittedSizes(width: number, height: number): string {
  const share = Math.min(1, width / height / (4 / 3));
  return `(min-width: 832px) ${Math.round(768 * share)}px, ${Math.round(92 * share)}vw`;
}

export interface ResponsiveImage {
  src: string;
  srcSet?: string;
  sizes?: string;
}

export function responsiveImage(src: string, sizes: string, fallbackWidth = 800): ResponsiveImage {
  const info = IMAGE_VARIANTS[src];
  if (!info || info.widths.length === 0) return { src };
  const srcSet = info.widths.map((w) => `${info.base}-${w}.webp ${w}w`).join(', ');
  const fallback = info.widths.find((w) => w >= fallbackWidth) ?? info.widths[info.widths.length - 1];
  return { src: `${info.base}-${fallback}.webp`, srcSet, sizes };
}

const preloaded = new Map<string, Promise<void>>();

/**
 * Starts downloading and decoding a photo before it is shown, using the same
 * srcset/sizes as its final <img>, so the browser picks the same file.
 * Safe to call repeatedly; each photo is only fetched once.
 */
export function preloadImage(src: string, sizes: string): Promise<void> {
  const key = `${src}|${sizes}`;
  const existing = preloaded.get(key);
  if (existing) return existing;
  const { src: url, srcSet } = responsiveImage(src, sizes);
  const img = new Image();
  img.decoding = 'async';
  if (srcSet) {
    img.sizes = sizes;
    img.srcset = srcSet;
  }
  img.src = url;
  const done = img.decode().catch(() => undefined);
  preloaded.set(key, done);
  return done;
}
