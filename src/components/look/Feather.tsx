import React, { useId } from 'react';
import { DOCTOR_EDUCATION } from '../../config/clinicData';
import { useReveal } from '../../utils/motion';

const r1 = (n: number) => Math.round(n * 10) / 10;

/* One feather, drawn upright: quill at the bottom (0,0), tip at the top (0,-LEN). */
const LEN = 1000;
const HALF = 118;
const EYE = 0.862; // where along the feather the eye sits
const bend = (s: number) => 16 * Math.sin(s * Math.PI * 0.9); // the quill's slight curve

interface Barb {
  d: string;
  s: number; // how far along the feather it grows, for the drawing order
}

const BARBS: Barb[] = (() => {
  const out: Barb[] = [];
  const VANE = 92;
  const VANE_END = 0.8;
  for (let i = 0; i < VANE; i++) {
    const s = 0.06 + (VANE_END - 0.06) * (i / (VANE - 1)) ** 0.92;
    for (const side of [-1, 1]) {
      const wobble = Math.sin(i * 2.4 + side) * 0.06 + Math.sin(i * 0.9) * 0.05;
      const len = HALF * (0.3 + 0.7 * Math.sin((Math.min(1, s / 0.7) * Math.PI) / 2)) * (1 + wobble);
      const x0 = bend(s);
      const y0 = -s * LEN;
      const rise = len * (0.7 + 0.35 * s);
      out.push({
        d: `M${r1(x0)} ${r1(y0)}Q${r1(x0 + side * len * 0.62)} ${r1(y0 - rise * 0.2)} ${r1(x0 + side * len)} ${r1(y0 - rise)}`,
        s,
      });
    }
  }
  // Around the eye the strands fan out and close over the tip
  const CROWN = 30;
  const cx = bend(EYE);
  const cy = -EYE * LEN - 6;
  for (let i = 0; i < CROWN; i++) {
    const t = i / (CROWN - 1);
    const a = (-0.2 + 1.2 * t) * (Math.PI / 2);
    for (const side of [-1, 1]) {
      const reach = 1 + Math.sin(i * 2.1 + side) * 0.05;
      const x0 = cx + side * Math.cos(a) * 50;
      const y0 = cy - Math.sin(a) * 80;
      const x1 = cx + side * Math.cos(a) * (HALF + 4) * reach;
      const y1 = cy - Math.sin(a) * 142 * reach - 46 * Math.cos(a);
      const mx = (x0 + x1) / 2 + side * 9 * Math.cos(a);
      const my = (y0 + y1) / 2 + 14 * Math.cos(a);
      out.push({ d: `M${r1(x0)} ${r1(y0)}Q${r1(mx)} ${r1(my)} ${r1(x1)} ${r1(y1)}`, s: 0.8 + 0.17 * t });
    }
  }
  return out;
})();
const BARBS_ONE = BARBS.map((b) => b.d).join('');
const QUILL = Array.from({ length: 31 }, (_, i) => {
  const s = (i / 30) * EYE;
  return `${i ? 'L' : 'M'}${r1(bend(s))} ${r1(-s * LEN)}`;
}).join('');

/** The eye of the feather: the one place peacock blue appears. */
const Eye: React.FC<{ onDark?: boolean }> = ({ onDark }) => (
  <g stroke="none" transform={`translate(${r1(bend(EYE))} ${-EYE * LEN})`}>
    <path d="M0 74C-42 60-62 22-56-18C-50-56-24-82 0-92C24-82 50-56 56-18C62 22 42 60 0 74Z" fill={onDark ? '#C08E9B' : '#D9AFA6'} />
    <path d="M0 58C-32 46-47 18-43-14C-38-42-18-62 0-69C18-62 38-42 43-14C47 18 32 46 0 58Z" fill="#8A9A72" />
    <path d="M0 46C-26 37-37 14-34-11C-30-33-14-48 0-53C14-48 30-33 34-11C37 14 26 37 0 46Z" fill="#2C8A93" />
    <path d="M0 35C-20 28-27 10-25-8C-22-24-10-34 0-38C10-34 22-24 25-8C27 10 20 28 0 35Z" fill="#1D4F7C" />
    <path d="M0 14C-5 24-18 20-18 6C-18-9-8-20 0-23C8-20 18-9 18 6C18 20 5 24 0 14Z" fill="#2B1030" />
    <path d="M-29-12C-25-30-14-42-3-47" stroke="#CDEBEA" strokeOpacity="0.75" strokeWidth="3" strokeLinecap="round" fill="none" />
  </g>
);

/* ------------------------------------------------------------------ *
 * Brand mark: the feather's eye with a few strands
 * ------------------------------------------------------------------ */
export const FeatherMark: React.FC<{ className?: string; onDark?: boolean }> = ({ className = '', onDark }) => (
  <svg viewBox="0 0 40 56" className={className} fill="none" aria-hidden="true">
    <g stroke={onDark ? '#DCD0D4' : '#401A34'} strokeWidth="1.3" strokeLinecap="round">
      <path d="M20 55C20.6 47 20.4 40 20 33" />
      <path d="M20.4 47C13 45 7 39 3.5 30M20.4 47C27 45 33 39 36.5 30" />
      <path d="M20.3 41C12 38 5 30 3 20M20.3 41C28 38 35 30 37 20" />
      <path d="M8 13C10 8 14 4 20 1.5C26 4 30 8 32 13" />
    </g>
    <path d="M20 34.5C12.5 32 9 26 9.8 19C10.7 12.5 15 8 20 6C25 8 29.3 12.5 30.2 19C31 26 27.5 32 20 34.5Z" fill="#2C8A93" />
    <path d="M20 30.5C15 28.5 13 24.5 13.5 20C14 16 17 13 20 11.8C23 13 26 16 26.5 20C27 24.5 25 28.5 20 30.5Z" fill="#1D4F7C" />
    <path d="M20 26C18.8 28 15.8 27 15.8 23.5C15.8 20 18 17.6 20 16.8C22 17.6 24.2 20 24.2 23.5C24.2 27 21.2 28 20 26Z" fill="#2B1030" />
  </svg>
);

/* ------------------------------------------------------------------ *
 * Dr. Mayura's training: the feather grows, one part per qualification
 * ------------------------------------------------------------------ */
const GROW_MS = 2000;
const growAt = (s: number) => Math.round(((s - 0.07) / 0.9) * GROW_MS);

const GrowingFeather: React.FC = () => (
  <>
    <path className="feather-strand" pathLength={1} d={QUILL} strokeWidth={3.2} style={{ '--at': '0ms', '--d': `${GROW_MS}ms` } as React.CSSProperties} />
    {BARBS.map((b, i) => (
      <path
        key={i}
        className="feather-strand"
        pathLength={1}
        d={b.d}
        strokeWidth={1.25}
        strokeOpacity={0.4 + 0.35 * b.s}
        style={{ '--at': `${growAt(b.s)}ms`, '--d': '620ms' } as React.CSSProperties}
      />
    ))}
    <g className="feather-eye">
      <Eye />
    </g>
  </>
);

export const QualificationFeather: React.FC<{ action?: React.ReactNode }> = ({ action }) => {
  const { ref, revealed } = useReveal<HTMLDivElement>({ threshold: 0.25, rootMargin: '0px 0px -18% 0px' });
  return (
    <div ref={ref} className="training" data-grown={revealed}>
      <div className="training-head">
        <h3 className="font-serif text-2xl sm:text-3xl text-[var(--ink)]">Educational Background &amp; Qualifications</h3>
        {action}
      </div>
      <div className="training-body">
        {/* Lying down on wide screens, hanging beside the list on phones */}
        <svg className="feather-wide" viewBox="0 -165 1010 330" fill="none" stroke="var(--accent)" strokeLinecap="round" aria-hidden="true">
          <g transform="translate(6 0) rotate(90)">
            <GrowingFeather />
          </g>
        </svg>
        <svg className="feather-tall" viewBox="-135 -10 270 1020" preserveAspectRatio="xMidYMid meet" fill="none" stroke="var(--accent)" strokeLinecap="round" aria-hidden="true">
          <g transform="rotate(180)">
            <GrowingFeather />
          </g>
        </svg>
        <ol className="training-list">
          {DOCTOR_EDUCATION.map((item, i) => (
            <li key={item.degree} style={{ '--at': `${200 + (i * GROW_MS) / 5}ms` } as React.CSSProperties}>
              <span className="training-year">{item.year}</span>
              <span className="training-degree">{item.degree}</span>
              <span className="training-place">{item.institution}, {item.city.replace(/\s*\(.*\)$/, '')}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ *
 * Closing scene: the train of feathers opens behind the invitation
 * ------------------------------------------------------------------ */
const FAN = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

export const FeatherFan: React.FC = () => {
  const { ref, revealed } = useReveal<HTMLDivElement>({ threshold: 0.2, rootMargin: '0px 0px -22% 0px' });
  const id = useId();
  return (
    <div ref={ref} className="fan" data-open={revealed} aria-hidden="true">
      {[...FAN].sort((a, b) => Math.abs(b) - Math.abs(a)).map((n) => (
        <div key={n} className="fan-feather" style={{ '--n': n, '--k': Math.abs(n) } as React.CSSProperties}>
          <svg viewBox="-135 -1010 270 1010" fill="none" strokeLinecap="round">
            <defs>
              <linearGradient id={`${id}${n}`} gradientUnits="userSpaceOnUse" x1="0" y1="-500" x2="0" y2="-900">
                <stop offset="0" stopColor="#DCD0D4" stopOpacity="0" />
                <stop offset="0.75" stopColor="#CFA9B7" stopOpacity="0.55" />
                <stop offset="1" stopColor="#CFA9B7" stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <g stroke={`url(#${id}${n})`}>
              <path d={BARBS_ONE} strokeWidth={1.7} />
              <path d={QUILL} strokeWidth={3} />
            </g>
            <Eye onDark />
          </svg>
          <span className="fan-shimmer" />
        </div>
      ))}
    </div>
  );
};
