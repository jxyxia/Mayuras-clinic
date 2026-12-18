import React from 'react';
import { useReveal } from '../../utils/motion';

export interface TubeGroup {
  id: string;
  name: string;
  count: number;
}

const TOP = 150; // the level of the first group, in drawing units
const STEP = 56;
const FLOOR = 470;
const FULL = 124;
const RISE_MS = 2600;
const START_MS = 900;

/**
 * Lab page picture: drops fall into a test tube, and each group of tests appears
 * as the level reaches its mark. The groups are buttons that filter the test list.
 */
export const TestTube: React.FC<{ groups: TubeGroup[]; active: string; onPick: (id: string) => void }> = ({
  groups,
  active,
  onPick,
}) => {
  const { ref, revealed } = useReveal<HTMLDivElement>({ threshold: 0.2 });
  const marks = groups.map((g, i) => {
    const y = TOP + i * STEP;
    // The level rises at an even speed, so each mark's moment follows from its height
    return { ...g, y, at: START_MS + ((FLOOR - y) / (FLOOR - FULL)) * RISE_MS };
  });

  return (
    <div ref={ref} className="tube" data-filled={revealed}>
      <svg viewBox="0 0 190 500" className="tube-art" fill="none" aria-hidden="true">
        <defs>
          <clipPath id="tube-in">
            <path d="M48 66V420a42 42 0 0 0 84 0V66Z" />
          </clipPath>
          <linearGradient id="tube-liquid" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#6A2340" />
            <stop offset="0.35" stopColor="#A34A63" />
            <stop offset="1" stopColor="#571B36" />
          </linearGradient>
        </defs>

        <path d="M48 66V420a42 42 0 0 0 84 0V66Z" fill="var(--field)" />
        <g clipPath="url(#tube-in)">
          <g className="tube-level">
            <rect x="40" y={FULL} width="100" height="360" fill="url(#tube-liquid)" />
            <ellipse className="tube-surface" cx="90" cy={FULL} rx="43" ry="7" fill="#C27A8C" />
          </g>
          <path d="M58 78V418a32 32 0 0 0 7 20" stroke="#FFFCF9" strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" />
        </g>
        {[400, 322, 212, 102].map((fall, i) => (
          <path
            key={i}
            className="tube-drop"
            style={{ '--n': i, '--fall': `${fall}px` } as React.CSSProperties}
            d="M90 14C86 22 82.5 27 82.5 32a7.5 7.5 0 0 0 15 0C97.5 27 94 22 90 14Z"
            fill="#8E3F5B"
          />
        ))}
        <path d="M48 70V420a42 42 0 0 0 84 0V70" stroke="var(--accent)" strokeWidth="1.8" />
        <rect x="39" y="56" width="102" height="14" rx="7" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.8" />
        {marks.map((m) => (
          <g key={m.id} className="tube-mark" data-on={active === m.id} style={{ '--at': `${m.at}ms` } as React.CSSProperties}>
            <path d={`M112 ${m.y}H190`} stroke="var(--accent)" strokeWidth="1.2" />
            <circle cx="112" cy={m.y} r="4.5" />
          </g>
        ))}
      </svg>
      <div className="tube-groups" role="group" aria-label="Test groups">
        {marks.map((m) => (
          <button
            key={m.id}
            type="button"
            className="tube-group"
            aria-pressed={active === m.id}
            onClick={() => onPick(m.id)}
            style={{ '--at': `${m.at}ms`, top: `${(m.y / 500) * 100}%` } as React.CSSProperties}
          >
            <span>{m.name}</span>
            <span className="tube-count">{m.count} tests</span>
          </button>
        ))}
      </div>
    </div>
  );
};
