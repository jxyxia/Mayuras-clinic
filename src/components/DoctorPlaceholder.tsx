import React from 'react';

interface DoctorPlaceholderProps {
  label?: string;
  sublabel?: string;
  aspectRatio?: '4:5' | '16:9';
  className?: string;
}

export const DoctorPlaceholder: React.FC<DoctorPlaceholderProps> = ({
  label = 'Doctor portrait · Dr. Mayura',
  sublabel = 'Cosmetologist and Trichologist',
  aspectRatio = '4:5',
  className = '',
}) => {
  const aspectClass = aspectRatio === '4:5' ? 'aspect-[4/5]' : 'aspect-[16/9]';

  return (
    <div
      className={`relative w-full ${aspectClass} bg-[var(--bg-alt)] border border-[var(--line-soft)] overflow-hidden flex flex-col items-center justify-center p-6 text-center select-none rounded-2xl ${className}`}
      role="img"
      aria-label={`${label} placeholder slot`}
    >
      {/* Frame hairline brackets at corners */}
      <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[var(--line)]" />
      <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[var(--line)]" />
      <div className="absolute bottom-3 left-3 w-4 h-3 border-b border-l border-[var(--line)]" />
      <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[var(--line)]" />

      {/* Center Dignified Clinical Silhouette / Emblem */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="w-16 h-16 rounded-full border border-[var(--line)] bg-[var(--field)] flex items-center justify-center text-[var(--ink-soft)]">
          {/* Subtle medical crosshair & clinic monogram */}
          <svg
            className="w-8 h-8 stroke-current"
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="1.2"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
          </svg>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-widest font-semibold text-[var(--ink)]">
            {label}
          </span>
          <span className="text-xs text-[var(--ink-soft)] max-w-xs font-serif italic">
            {sublabel}
          </span>
        </div>

        <div className="mt-2 text-[11px] text-[var(--ink-soft)] font-mono border-t border-[var(--line)] pt-2 px-4">
          Replace with real portrait (4:5 ratio)
        </div>
      </div>
    </div>
  );
};
