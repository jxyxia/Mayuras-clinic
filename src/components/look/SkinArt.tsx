import React from 'react';
import * as g from './skinGeometry';

interface SkinArtProps {
  /** 'line': the quiet drawing. 'close': the same drawing in full colour, as seen through the lens. */
  mode: 'line' | 'close';
  /** Draw the lines in once, on arrival */
  drawIn?: boolean;
}

const timing = (at: number, d = 1100) => ({ '--at': `${at}ms`, '--d': `${d}ms` }) as React.CSSProperties;

/**
 * The skin cross-section. Purely visual; the figure around it carries the label.
 * Hairs above the skin are separate layers so swaying them never redraws the rest.
 */
export const SkinArt = React.memo(({ mode, drawIn = false }: SkinArtProps) => {
  const close = mode === 'close';
  const draw = (at: number, d?: number) =>
    drawIn ? { className: 'hero-draw', pathLength: 1, style: timing(at, d) } : {};
  const fade = (at: number) => (drawIn ? { className: 'hero-fade', style: timing(at) } : {});

  return (
    <div className={`skin-art skin-art-${mode}`} aria-hidden="true">
      <svg viewBox="0 0 640 640" fill="none" className="skin-art-base" strokeLinecap="round" strokeLinejoin="round">
        {close ? (
          <>
            <path d={g.EPIDERMIS_FILL} fill="#EBC6B8" />
            <path d={g.DERMIS_FILL} fill="#F6DDD3" />
            <path d={g.FAT_FILL} fill="#F8EAD6" />
            <path d={g.LOBULES} fill="#F3DDBE" stroke="#D9B98F" strokeWidth={0.8} />
            <path d={g.FIBRES_FULL} stroke="#D59C94" strokeWidth={1.1} strokeOpacity={0.6} />
            <path d={g.LOOPS} stroke="#B2586F" strokeWidth={1.1} strokeOpacity={0.6} />
            <path d={g.VESSEL_A} stroke="#B2586F" strokeWidth={5} />
            <path d={g.VESSEL_A} stroke="#E7A9AC" strokeWidth={1.4} />
            <path d={g.VESSEL_B} stroke="#2C6E82" strokeWidth={4.4} />
            <path d={g.VESSEL_B} stroke="#8CC0C6" strokeWidth={1.2} />
            <path className="skin-mark skin-mark-1" d={g.SCAR} stroke="#8E3F5B" strokeWidth={1.5} />
            <g className="skin-mark skin-mark-1">
              <circle cx="352" cy="338" r="15" fill="#FBF1E2" stroke="#8E3F5B" strokeWidth={1.6} />
              <circle cx="352" cy="338" r="8" fill="#EBCFA6" />
            </g>
            <path d={g.CELLS} fill="#F5DDD2" stroke="#C98F86" strokeWidth={0.7} />
            <path className="skin-mark skin-mark-0" d={g.PIGMENT} fill="#93604F" fillOpacity={0.75} />
            <path d={g.NUCLEI} fill="#7E3D58" fillOpacity={0.75} />
            <path d={g.JUNCTION} stroke="#8E3F5B" strokeWidth={1.5} />
            <path d={g.BASE} stroke="#C08E80" strokeWidth={1.1} />
            <path d={g.SURFACE} stroke="#401A34" strokeWidth={2} />
            {g.HAIRS.map((h, i) => (
              <g key={i}>
                {h.gland && <path d={h.gland} fill="#F0CF9F" stroke="#B98656" strokeWidth={1} />}
                {h.glandCore && <path d={h.glandCore} fill="#E5B67B" fillOpacity={0.65} />}
                <path d={h.sheath} fill="#E2A9A2" stroke="#8E3F5B" strokeWidth={1.2} />
                <path d={h.inner} fill="#F9E4DA" />
                <path d={h.shaft} fill="#2E1426" />
                <circle
                  className="skin-mark skin-mark-2"
                  cx={h.root[0]}
                  cy={h.root[1]}
                  r={13 * h.thick}
                  fill="#2C7F8A"
                  fillOpacity={0.85}
                />
                <circle cx={h.root[0]} cy={h.root[1]} r={7 * h.thick} fill="#401A34" />
              </g>
            ))}
          </>
        ) : (
          <>
            <path {...fade(700)} d={g.EPIDERMIS_FILL} fill="var(--secondary)" fillOpacity={0.15} />
            <path {...fade(900)} d={g.DERMIS_FILL} fill="var(--accent)" fillOpacity={0.045} />
            <path {...fade(700)} d={g.LOBULES} stroke="var(--ink-soft)" strokeOpacity={0.36} strokeWidth={0.8} />
            <path {...fade(800)} d={g.FIBRES_LIGHT} stroke="var(--accent)" strokeOpacity={0.24} strokeWidth={0.8} />
            <path {...fade(800)} d={g.LOOPS} stroke="var(--secondary)" strokeOpacity={0.55} strokeWidth={0.7} />
            <path {...fade(700)} d={g.VESSEL_A} stroke="var(--secondary)" strokeWidth={1} />
            <path {...fade(700)} d={g.VESSEL_B} stroke="var(--secondary)" strokeOpacity={0.7} strokeWidth={0.8} />
            <path {...fade(800)} d={g.CELL_DOTS} fill="var(--accent)" fillOpacity={0.38} />
            <path {...draw(50, 1000)} d={g.SURFACE} stroke="var(--ink)" strokeWidth={1.5} />
            <path {...draw(200, 1100)} d={g.JUNCTION} stroke="var(--accent)" strokeWidth={0.9} />
            <path {...draw(350, 1000)} d={g.BASE} stroke="var(--accent)" strokeOpacity={0.7} strokeWidth={0.8} />
            {g.HAIRS.map((h, i) => (
              <g key={i}>
                {h.gland && <path {...draw(700, 700)} d={h.gland} stroke="var(--accent)" strokeWidth={0.8} />}
                <path {...draw(400 + i * 90, 1000)} d={h.sheath} stroke="var(--accent)" strokeWidth={0.9} />
                <path {...fade(700 + i * 90)} d={h.shaft} fill="var(--ink)" />
                <circle {...fade(900)} cx={h.root[0]} cy={h.root[1]} r={5.5 * h.thick} fill="var(--accent)" />
              </g>
            ))}
          </>
        )}
      </svg>
      {g.HAIRS.map((h, i) => (
        <svg
          key={i}
          data-hair={h.thick}
          viewBox={`0 0 ${h.box.w} ${h.box.h}`}
          className={`skin-hair ${drawIn ? 'skin-hair-grow' : ''}`}
          style={{
            left: `${(h.box.x / g.ART) * 100}%`,
            top: `${(h.box.y / g.ART) * 100}%`,
            width: `${(h.box.w / g.ART) * 100}%`,
            height: `${(h.box.h / g.ART) * 100}%`,
            transformOrigin: h.pivot,
          }}
        >
          <path d={h.above} fill={close ? '#2E1426' : 'var(--ink)'} />
        </svg>
      ))}
    </div>
  );
});
