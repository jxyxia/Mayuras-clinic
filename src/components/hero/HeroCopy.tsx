import React from 'react';
import { CLINIC_CONFIG, CLINIC_HOURS_SUMMARY_LINES } from '../../config/clinicData';
import { AppLink } from '../../utils/router';
import { Reveal, RevealLines } from '../Reveal';

/**
 * Left column of the homepage hero (headline, intro, actions, quick facts).
 * Paired with the skin drawing and lens in HeroLens.
 */
export const HeroCopy: React.FC = () => (
  <div className="lg:col-span-6 flex flex-col items-start gap-6">
    <RevealLines
      as="h1"
      immediate
      baseDelay={60}
      lineDelay={90}
      className="font-serif hero-headline text-[var(--ink)] font-normal"
      lines={[
        'Skin and hair,',
        <span key="accent-line" className="italic font-serif text-[var(--accent)]">
          examined closely.
        </span>,
      ]}
    />

    <Reveal variant="up" delay={180} immediate>
      <p className="text-base sm:text-lg text-[var(--ink-mid)] leading-relaxed max-w-[34rem] font-normal">
        Mayura's Skin &amp; Hair Clinic is a skin, hair, and cosmetology clinic in{' '}
        <span className="sm:hidden">{CLINIC_CONFIG.locationShort}</span>
        <span className="hidden sm:inline">{CLINIC_CONFIG.locationFull}</span>, Pune. We look closely at what is happening and run lab tests right here to find the cause.
      </p>
    </Reveal>

    <Reveal variant="up" delay={250} immediate>
      <div className="pt-2 flex flex-wrap items-center gap-x-7 gap-y-4">
        <AppLink
          to="/book"
          className="lens-btn"
        >
          Book an appointment
        </AppLink>
        <AppLink
          to="/treatments"
          className="quiet-link"
        >
          <span>See treatments</span>
        </AppLink>
      </div>
    </Reveal>

    <Reveal variant="up" delay={320} immediate className="w-full">
      <div className="pt-6 border-t border-[var(--line)] w-full grid grid-cols-2 sm:grid-cols-3 gap-6 text-[13px]">
        <div>
          <span className="text-[var(--ink-mid)] block">Clinic Hours</span>
          {CLINIC_HOURS_SUMMARY_LINES.map((line, idx) => (
            <span
              key={line}
              className={
                idx === 0
                  ? 'font-medium text-[var(--ink)] text-xs sm:text-sm mt-0.5 block'
                  : 'text-xs text-[var(--ink-mid)] mt-0.5 block'
              }
            >
              {line}
            </span>
          ))}
        </div>
        <div>
          <span className="text-[var(--ink-mid)] block">In-House Lab</span>
          <span className="font-medium text-[var(--ink)] text-sm mt-0.5 block">Blood & Skin Tests</span>
          <span className="text-xs text-[var(--ink-mid)]">Collected during visit</span>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <span className="text-[var(--ink-mid)] block">Google Rating</span>
          <span className="font-medium text-[var(--ink)] text-sm mt-0.5 block">4.9 ★</span>
          <span className="text-xs text-[var(--ink-mid)]">Verified patient care</span>
        </div>
      </div>
    </Reveal>
  </div>
);

