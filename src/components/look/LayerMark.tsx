import React, { useEffect, useState } from 'react';
import { TreatmentItem } from '../../config/clinicData';
import { prefersReducedMotion } from '../../utils/motion';
import { LensRing } from '../hero/HeroLens';
import { SkinArt } from './SkinArt';
import { ART } from './skinGeometry';

type Layer = TreatmentItem['layer'];

/** Small round drawing of the skin with the layer a treatment works on filled in. */
export const LayerMark: React.FC<{ layer: Layer }> = ({ layer }) => (
  <svg viewBox="0 0 48 48" className="layer-mark" fill="none" aria-hidden="true">
    <path d="M4.4 14.2Q10 11.6 17 13.8T31 13.6T43.6 14.2Q45 17 45.6 20.4Q38 22.6 31 20.4T17 20.6T2.4 20.4Q3 17 4.4 14.2Z" data-on={layer === 'epidermis'} />
    <path d="M2.4 20.4Q10 22.6 17 20.6T31 20.4T45.6 20.4Q46.4 27 43.6 33.4Q36 31.4 29 33.4T15 33.2T4.4 33.4Q1.6 27 2.4 20.4Z" data-on={layer === 'dermis'} />
    <path d="M4.4 33.4Q9 31.4 15 33.2T29 33.4T43.6 33.4A22 22 0 0 1 4.4 33.4Z" data-on={layer === 'hypodermis'} />
    <path d="M30 4Q27.4 9 26.6 14L23.4 33" stroke="var(--accent)" strokeWidth={layer === 'follicle' ? 2.4 : 1.2} strokeLinecap="round" className="layer-mark-hair" />
    <circle cx="23" cy="34" r={layer === 'follicle' ? 5.4 : 2.4} className="layer-mark-root" data-on={layer === 'follicle'} />
    <circle cx="24" cy="24" r="22.6" stroke="var(--accent)" strokeWidth="1.4" className="layer-mark-rim" />
  </svg>
);

const ZOOM = 2.4;
const LOOK_AT: Record<Layer, [number, number]> = {
  epidermis: [316, 196],
  dermis: [304, 318],
  hypodermis: [290, 505],
  follicle: [176, 470],
};
const shift = (v: number) => `${(0.5 / ZOOM - v / ART) * 100}%`;

/**
 * The lens on a treatment page: starts above the skin and sinks to the layer the
 * treatment works on. The drawing is added just after the page has opened, so it
 * never slows the page change down.
 */
export const LayerLens: React.FC<{ layer: Layer; label: string }> = ({ layer, label }) => {
  const [stage, setStage] = useState<0 | 1 | 2>(() => (prefersReducedMotion() ? 2 : 0));
  useEffect(() => {
    if (stage === 2) return;
    const t = window.setTimeout(() => setStage(stage === 0 ? 1 : 2), stage === 0 ? 480 : 260);
    return () => window.clearTimeout(t);
  }, [stage]);
  const [x, y] = LOOK_AT[layer];
  return (
    <figure className="layer-lens">
      <div className="layer-lens-round" data-in={stage > 0} aria-hidden="true">
        <div className="look-lens-glass layer-lens-glass">
          {stage > 0 && (
            <div
              className="layer-lens-art"
              style={{ width: `${ZOOM * 100}%`, transform: `translate3d(${shift(x)}, ${shift(stage === 2 ? y : 130)}, 0)` }}
            >
              <SkinArt mode="close" />
            </div>
          )}
        </div>
        <LensRing />
      </div>
      <figcaption>
        Works on <strong>{label}</strong>
      </figcaption>
    </figure>
  );
};
