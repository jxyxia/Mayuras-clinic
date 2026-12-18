import React, { useState } from 'react';

interface ClinicPhotoProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspect?: '4:5' | '3:4' | '3:2' | '1:1' | 'auto';
  className?: string;
  imgClassName?: string;
  objectPosition?: 'center' | 'center bottom' | 'center top' | string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
  fallbackSublabel?: string;
}

export const ClinicPhoto: React.FC<ClinicPhotoProps> = ({
  src,
  alt,
  width,
  height,
  aspect = 'auto',
  className = '',
  imgClassName = '',
  objectPosition = 'center',
  loading = 'lazy',
  fallbackLabel = 'Clinic Image',
  fallbackSublabel = 'Photo placeholder',
}) => {
  const [hasError, setHasError] = useState(false);

  const aspectClass =
    aspect === '4:5'
      ? 'aspect-[4/5]'
      : aspect === '3:4'
      ? 'aspect-[3/4]'
      : aspect === '3:2'
      ? 'aspect-[3/2]'
      : aspect === '1:1'
      ? 'aspect-square'
      : '';

  if (!src || hasError) {
    return (
      <div
        className={`w-full ${aspectClass} relative overflow-hidden bg-[var(--bg-alt)] border border-[var(--line-soft)] rounded-2xl flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
      >
        <div className="w-10 h-10 rounded-full border border-[var(--line)] flex items-center justify-center text-[var(--ink-soft)] mb-3 bg-[var(--field)]">
          <svg
            className="w-4 h-4 text-[var(--accent)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.25}
              d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.25}
              d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </div>
        <span className="font-serif text-base text-[var(--ink)] font-normal tracking-tight">
          {fallbackLabel}
        </span>
        {fallbackSublabel && (
          <span className="text-xs text-[var(--ink-soft)] max-w-[200px] mt-1 leading-snug">
            {fallbackSublabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`motion-img-frame relative overflow-hidden bg-[var(--bg-alt)] border border-[var(--line-soft)] rounded-2xl ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        onError={() => setHasError(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover rounded-xl ${imgClassName}`}
      />
    </div>
  );
};
