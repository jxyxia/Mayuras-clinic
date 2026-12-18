import React from 'react';
import { CLINIC_CONFIG, CLINIC_HOURS_SUMMARY_LINES } from '../../config/clinicData';
import { AppLink } from '../../utils/router';
import { Reveal, RevealLines } from '../Reveal';

/**
 * Left column of the homepage hero (headline, intro, actions, quick facts).
 * Paired with the line-art visual in HeroLineArt.
 */
export const HeroCopy: React.FC = () => (
  <div className="lg:col-span-6 flex flex-col items-start gap-6">
    <Reveal variant="fade" delay={0} immediate>
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--detail)]" aria-hidden="true"></span>
        <span className="sm:hidden">{CLINIC_CONFIG.locationShort}</span>
        <span className="hidden sm:inline">{CLINIC_CONFIG.locationFull}, Pune</span>
      </div>
    </Reveal>

    <RevealLines
      as="h1"
      immediate
      baseDelay={60}
      lineDelay={90}
      className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[var(--ink)] font-normal tracking-tight leading-[1.12]"
      lines={[
        'Skin and hair,',
        <span key="accent-line" className="italic font-serif text-[var(--accent)]">
          examined closely.
        </span>,
      ]}
    />

    <Reveal variant="up" delay={180} immediate>
      <p className="text-base sm:text-lg text-[var(--ink-soft)] leading-relaxed max-w-2xl font-normal">
        Mayura's Skin &amp; Hair Clinic is a skin, hair, and cosmetology clinic in{' '}
        <span className="sm:hidden">{CLINIC_CONFIG.locationShort}</span>
        <span className="hidden sm:inline">{CLINIC_CONFIG.locationFull}</span>, Pune. We look closely at what is happening and run lab tests right here to find the cause.
      </p>
    </Reveal>

    <Reveal variant="up" delay={250} immediate>
      <div className="pt-2 flex flex-wrap items-center gap-6">
        <AppLink
          to="/book"
          className="motion-btn px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] btn-sheen transition-colors border border-[var(--accent)] rounded-xl"
        >
          Book an appointment
        </AppLink>
        <AppLink
          to="/treatments"
          className="motion-link motion-btn group text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors underline decoration-[var(--accent)] decoration-1 underline-offset-4 inline-flex items-center gap-1.5"
        >
          <span>See treatments</span>
          <span className="btn-arrow">→</span>
        </AppLink>
      </div>
    </Reveal>

    <Reveal variant="up" delay={320} immediate className="w-full">
      <div className="pt-6 border-t border-[var(--line)] w-full grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
        <div>
          <span className="text-[var(--ink-soft)] block">Clinic Hours</span>
          {CLINIC_HOURS_SUMMARY_LINES.map((line, idx) => (
            <span
              key={line}
              className={
                idx === 0
                  ? 'font-medium text-[var(--ink)] text-xs sm:text-sm mt-0.5 block'
                  : 'text-xs text-[var(--ink-soft)] mt-0.5 block'
              }
            >
              {line}
            </span>
          ))}
        </div>
        <div>
          <span className="text-[var(--ink-soft)] block">In-House Lab</span>
          <span className="font-medium text-[var(--ink)] text-sm mt-0.5 block">Blood & Skin Tests</span>
          <span className="text-xs text-[var(--ink-soft)]">Collected during visit</span>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <span className="text-[var(--ink-soft)] block">Google Rating</span>
          <span className="font-medium text-[var(--ink)] text-sm mt-0.5 block">4.9 ★ (16 reviews)</span>
          <span className="text-xs text-[var(--ink-soft)]">Verified patient care</span>
        </div>
      </div>
    </Reveal>
  </div>
);

/** Soft, slowly drifting plum / blush / sage light behind the hero visual. */
export const HeroAura: React.FC = () => (
  <div className="hero-aura pointer-events-none absolute inset-0 -z-10 overflow-visible" aria-hidden="true">
    <span className="hero-aura-blob hero-aura-plum" />
    <span className="hero-aura-blob hero-aura-blush" />
    <span className="hero-aura-blob hero-aura-sage" />
  </div>
);
