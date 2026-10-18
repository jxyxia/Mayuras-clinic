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
      className={`relative w-full ${aspectClass} bg-[#EFE9DE] border border-[#E2DBD0] overflow-hidden flex flex-col items-center justify-center p-6 text-center select-none rounded-xl shadow-xs ${className}`}
      role="img"
      aria-label={`${label} placeholder slot`}
    >
      {/* Editorial linen/bone micro-texture */}
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#CFC4B5_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Frame hairline brackets at corners */}
      <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#84796F]" />
      <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#84796F]" />
      <div className="absolute bottom-3 left-3 w-4 h-3 border-b border-l border-[#84796F]" />
      <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#84796F]" />

      {/* Center Dignified Clinical Silhouette / Emblem */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="w-16 h-16 rounded-full border border-[#CFC4B5] bg-[#FAF8F5] flex items-center justify-center text-[#585048]">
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
          <span className="text-xs uppercase tracking-widest font-semibold text-[#1C1815]">
            {label}
          </span>
          <span className="text-[11px] text-[#585048] max-w-xs font-serif italic">
            {sublabel}
          </span>
        </div>

        <div className="mt-2 text-[10px] text-[#84796F] font-mono border-t border-[#E2DBD0] pt-2 px-4">
          Replace with real portrait (4:5 ratio)
        </div>
      </div>
    </div>
  );
};
