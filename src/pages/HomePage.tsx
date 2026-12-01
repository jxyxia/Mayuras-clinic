import React, { useRef, useState } from 'react';
import {
  CLINIC_CONFIG,
  REVIEWS_DATA,
  HOW_A_VISIT_WORKS,
  COMMON_PATIENT_CONCERNS,
  PatientConcernItem,
  LAB_NAME,
  DOCTOR_SECTION_LABEL,
  DOCTOR_FULL_NAME,
  DOCTOR_TITLE,
  DOCTOR_QUALIFICATIONS,
  DOCTOR_QUALIFICATIONS_FULL,
  DOCTOR_EDUCATION,
  DOCTOR_PORTRAIT_POSITION,
  CLINIC_HOURS_SUMMARY_LINES,
} from '../config/clinicData';
import { DermoscopyMagnifier } from '../components/DermoscopyMagnifier';
import { ClinicPhoto } from '../components/ClinicPhoto';
import { ExperienceSection } from '../components/ExperienceSection';
import { AppLink } from '../utils/router';
import { Reveal, RevealLines } from '../components/Reveal';
import { useReveal } from '../utils/motion';

export const HomePage: React.FC = () => {
  const reviewsContainerRef = useRef<HTMLDivElement>(null);
  const [isEducationModalOpen, setIsEducationModalOpen] = useState(false);
  const [concernFilter, setConcernFilter] = useState<'All' | 'Skin' | 'Hair'>('All');
  const { ref: visitStepsRef, revealed: visitStepsRevealed } = useReveal<HTMLDivElement>({ threshold: 0.15 });

  const filteredConcerns =
    concernFilter === 'All'
      ? COMMON_PATIENT_CONCERNS
      : COMMON_PATIENT_CONCERNS.filter((item) => item.category === concernFilter);

  // Keep "Dr." bound to "Mayura" with a non-breaking space so 768px–1023px wraps only before "Tekade"
  const doctorNameTokens = DOCTOR_FULL_NAME.replace(/\bDr\.\s+/g, 'Dr.\u00A0').split(' ');
  const doctorFullNameNode =
    doctorNameTokens.length > 1 ? (
      <>
        <span className="whitespace-nowrap">{doctorNameTokens.slice(0, -1).join(' ')}</span>{' '}
        <span className="whitespace-nowrap">{doctorNameTokens[doctorNameTokens.length - 1]}</span>
      </>
    ) : (
      DOCTOR_FULL_NAME
    );

  const scrollReviews = (direction: 'left' | 'right') => {
    if (reviewsContainerRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      reviewsContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* ========================================================
          HERO SECTION: LOOK CLOSER (--bg)
         ======================================================== */}
      <section className="pt-10 sm:pt-16 pb-16 sm:pb-24 border-b border-[var(--line)] bg-[var(--bg)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Headline & Overview */}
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

              {/* Primary Actions */}
              <Reveal variant="up" delay={250} immediate>
                <div className="pt-2 flex flex-wrap items-center gap-6">
                  <AppLink
                    to="/book"
                    className="motion-btn px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors border border-[var(--accent)] rounded-xl"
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

              {/* Fast Clinic Details */}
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
                            : 'text-[11px] text-[var(--ink-soft)] mt-0.5 block'
                        }
                      >
                        {line}
                      </span>
                    ))}
                  </div>
                  <div>
                    <span className="text-[var(--ink-soft)] block">In-House Lab</span>
                    <span className="font-medium text-[var(--ink)] text-sm mt-0.5 block">Blood & Skin Tests</span>
                    <span className="text-[11px] text-[var(--ink-soft)]">Collected during visit</span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-[var(--ink-soft)] block">Google Rating</span>
                    <span className="font-medium text-[var(--ink)] text-sm mt-0.5 block">4.9 ★ (16 reviews)</span>
                    <span className="text-[11px] text-[var(--ink-soft)]">Verified patient care</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Magnifier Visual */}
            <Reveal variant="scale" delay={140} immediate className="lg:col-span-6 w-full">
              <DermoscopyMagnifier />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========================================================
          WHAT MOST PATIENTS COME TO US FOR (--bg)
         ======================================================== */}
      <section className="py-20 sm:py-28 border-b border-[var(--line)] bg-[var(--bg)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Editorial Section Header + Interactive Skin / Hair Filter */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-[var(--line)]">
            <Reveal variant="up" className="max-w-2xl">
              <p className="text-xs uppercase tracking-widest text-[var(--secondary-ink)] font-semibold mb-2.5">
                Common Clinical Concerns
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] text-[var(--ink)] font-normal tracking-tight leading-[1.14] text-balance">
                What most patients come to us for
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-soft)] mt-3 leading-relaxed">
                A few of the concerns we see every week, and how we approach them.
              </p>
            </Reveal>

            <Reveal variant="up" delay={80} className="flex flex-wrap items-center justify-between lg:justify-end gap-4 sm:gap-6">
              {/* Interactive Category Filter */}
              <div
                role="group"
                aria-label="Filter patient concerns by category"
                className="inline-flex items-center p-1 bg-[var(--bg-alt)] border border-[var(--line)] rounded-xl"
              >
                {(['All', 'Skin', 'Hair'] as const).map((tab) => {
                  const isSelected = concernFilter === tab;
                  const count =
                    tab === 'All'
                      ? COMMON_PATIENT_CONCERNS.length
                      : COMMON_PATIENT_CONCERNS.filter((item) => item.category === tab).length;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setConcernFilter(tab)}
                      aria-pressed={isSelected}
                      className={`px-3.5 py-2 min-h-[38px] text-xs font-semibold tracking-wide rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'text-[var(--ink-soft)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {tab}{' '}
                      <span
                        className={`tabular-nums ${
                          isSelected ? 'text-[var(--accent-ink)]/80' : 'text-[var(--ink-soft)]'
                        }`}
                      >
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              <AppLink
                to="/treatments"
                className="motion-link motion-btn group text-xs uppercase tracking-wider font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] inline-flex items-center gap-1.5 underline decoration-[var(--accent)] decoration-1 underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>See all treatments</span>
                <span className="btn-arrow">→</span>
              </AppLink>
            </Reveal>
          </div>

          {/* 3-Column Editorial Concern Grid (3x2 for All, 3x1 for Skin or Hair) */}
          <Reveal variant="up" delay={100}>
            <div
              key={concernFilter}
              className="motion-crossfade-250 mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
            >
              {filteredConcerns.map((item: PatientConcernItem, idx: number) => (
                <div
                  key={item.id}
                  className="motion-row-enter h-full min-w-0"
                  style={{ '--row-delay': `${idx * 45}ms` } as React.CSSProperties}
                >
                  <AppLink
                    to={`/book?treatment=${encodeURIComponent(item.bookingParam)}&concern=${encodeURIComponent(item.category)}`}
                    className="motion-row motion-btn group h-full flex flex-col justify-between p-6 sm:p-7 bg-[var(--field)] border border-[var(--line)] hover:border-[var(--accent)] rounded-xl transition-colors"
                  >
                    <div>
                      {/* Top Index + Quiet Unboxed Category Metadata */}
                      <div className="flex items-center justify-between gap-4 pb-5">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[var(--accent)] font-semibold tabular-nums">
                            {item.number}
                          </span>
                          <span className="block w-8 h-px bg-[var(--detail)]" aria-hidden="true" />
                        </div>
                        <span className="text-[11px] uppercase tracking-widest text-[var(--secondary-ink)] font-semibold">
                          {item.category}
                        </span>
                      </div>

                      {/* Title & Concise Clinical Description */}
                      <h3 className="row-title font-serif text-xl sm:text-2xl text-[var(--ink)] font-normal tracking-tight leading-snug group-hover:text-[var(--accent)] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[var(--ink-soft)] mt-2.5 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>

                    {/* Quiet Footer Link Row */}
                    <div className="pt-5 mt-6 border-t border-[var(--line)] flex items-center justify-between text-xs font-semibold text-[var(--accent)] group-hover:text-[var(--accent-hover)]">
                      <span className="underline decoration-[var(--accent)]/60 group-hover:decoration-[var(--accent)] decoration-1 underline-offset-4">
                        Ask about this
                      </span>
                      <span className="btn-arrow" aria-hidden="true">
                        →
                      </span>
                    </div>
                  </AppLink>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Quiet Editorial Clinical Guidance Strip */}
          <Reveal variant="up" delay={120} className="mt-8 sm:mt-10">
            <div className="bg-[var(--bg-alt)] border border-[var(--line)] rounded-xl px-6 py-5 sm:px-8 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="text-sm text-[var(--ink)] leading-relaxed max-w-2xl">
                <span className="font-semibold">Not sure which treatment fits your concern?</span>{' '}
                <span className="text-[var(--ink-soft)]">
                  Every visit starts with an in-person consultation by Dr. Mayura, with in-house pathology testing if underlying causes need to be checked.
                </span>
              </p>
              <div className="flex flex-wrap items-center gap-5 shrink-0">
                <AppLink
                  to="/patient-results"
                  className="motion-link motion-btn text-xs uppercase tracking-wider font-semibold text-[var(--ink)] hover:text-[var(--accent)] underline decoration-[var(--line)] hover:decoration-[var(--accent)] decoration-1 underline-offset-4 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  <span>Patient results</span>
                  <span className="btn-arrow">→</span>
                </AppLink>
                <AppLink
                  to="/book"
                  className="motion-btn px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] border border-[var(--accent)] rounded-xl inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>Book a consultation</span>
                  <span className="btn-arrow">→</span>
                </AppLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========================================================
          MEET DR. MAYURA SECTION (--bg-alt)
         ======================================================== */}
      <section className="py-20 sm:py-28 border-b border-[var(--line)] bg-[var(--bg-alt)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Mobile-only section heading above portrait (< 768px) */}
          <Reveal variant="up" className="md:hidden mb-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--ink)] font-normal tracking-tight">
              {DOCTOR_SECTION_LABEL}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Doctor Portrait & Fast Facts Card */}
            <div className="lg:col-span-5 flex flex-col gap-5 self-start">
              <Reveal variant="image" className="w-full">
                <ClinicPhoto
                  src={CLINIC_CONFIG.doctorPhoto}
                  alt={`${DOCTOR_FULL_NAME} seated in her consultation room`}
                  width={720}
                  height={960}
                  aspect="3:4"
                  loading="lazy"
                  objectPosition={DOCTOR_PORTRAIT_POSITION}
                  className="w-full max-h-[520px] self-start rounded-xl"
                  fallbackLabel={DOCTOR_FULL_NAME}
                  fallbackSublabel={DOCTOR_TITLE}
                />
              </Reveal>

              {/* Practice summary card */}
              <Reveal variant="up" delay={140}>
                <div className="p-6 bg-[var(--field)] border border-[var(--line)] rounded-xl text-xs space-y-3">
                  <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
                    <span className="text-[var(--ink-soft)] uppercase tracking-wider text-[11px] font-semibold">Specialization</span>
                    <span className="font-medium text-[var(--ink)]">Cosmetology & Trichology</span>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-2.5">
                    <span className="text-[var(--ink-soft)] uppercase tracking-wider text-[11px] font-semibold shrink-0">Qualifications</span>
                    <span className="font-medium text-[var(--ink)] text-right">
                      {DOCTOR_QUALIFICATIONS.split(/,\s+/).map((part, idx, arr) => (
                        <React.Fragment key={part}>
                          <span className="inline-block whitespace-nowrap">
                            {part}
                            {idx < arr.length - 1 ? ',' : ''}
                          </span>
                          {idx < arr.length - 1 ? ' ' : null}
                        </React.Fragment>
                      ))}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
                    <span className="text-[var(--ink-soft)] uppercase tracking-wider text-[11px] font-semibold">Consultation</span>
                    <span className="font-medium text-[var(--ink)]">Private, in-person (20 to 30 min)</span>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-2.5">
                    <span className="text-[var(--ink-soft)] uppercase tracking-wider text-[11px] font-semibold shrink-0">Clinic Timings</span>
                    <span className="font-medium text-[var(--ink)] text-right">
                      {CLINIC_HOURS_SUMMARY_LINES.map((line, idx) => (
                        <span
                          key={line}
                          className={idx === 0 ? 'block' : 'block text-[var(--ink-soft)] font-normal mt-0.5'}
                        >
                          {line}
                        </span>
                      ))}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--ink-soft)] uppercase tracking-wider text-[11px] font-semibold">In-House Lab</span>
                    <span className="font-medium text-[var(--accent)]">Immediate sample collection</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: Rich Narrative & Consultation Pillars */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                {/* Mobile-only full name heading (< 768px; desktop block is display:none) */}
                <Reveal variant="right" staggerIndex={0} className="md:hidden">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[var(--ink)] font-normal tracking-tight">
                    {doctorFullNameNode}
                  </h3>
                </Reveal>

                {/* Tablet & Desktop label + full name heading (>= 768px; mobile headings are display:none) */}
                <div className="hidden md:block">
                  <Reveal variant="fade">
                    <p className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold mb-1">
                      {DOCTOR_SECTION_LABEL}
                    </p>
                  </Reveal>
                  <RevealLines
                    as="h2"
                    baseDelay={70}
                    className="font-serif text-[length:clamp(2.25rem,4vw,3rem)] leading-[1.15] text-[var(--ink)] font-normal tracking-tight lg:whitespace-nowrap"
                    lines={[doctorFullNameNode]}
                  />
                </div>

                {/* Title & qualifications line — unchanged spacing (mt-2) */}
                <Reveal variant="right" staggerIndex={0}>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[var(--ink-soft)]">
                    <span className="font-medium text-[var(--ink)]">{DOCTOR_TITLE}</span>
                    {Boolean(DOCTOR_QUALIFICATIONS_FULL) && (
                      <>
                        <span className="text-[var(--ink-soft)]">·</span>
                        <span className="font-mono text-xs text-[var(--ink-soft)]">{DOCTOR_QUALIFICATIONS_FULL}</span>
                      </>
                    )}
                  </div>
                </Reveal>
              </div>

              {/* Narrative paragraphs */}
              <div className="space-y-4 text-base text-[var(--ink-soft)] leading-relaxed">
                {CLINIC_CONFIG.doctorIntroParagraphs.map((para, index) => (
                  <Reveal key={index} variant="right" staggerIndex={index + 1}>
                    <p>{para}</p>
                  </Reveal>
                ))}
              </div>

              {/* 4 Pillars of Consultation */}
              <div className="pt-4 border-t border-[var(--line)] grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                <Reveal variant="right" staggerIndex={0}>
                  <div className="p-4 bg-[var(--field)] border border-[var(--line)] rounded-xl flex flex-col gap-1.5 h-full">
                    <div className="flex items-start gap-2.5 text-[var(--accent)] font-semibold uppercase tracking-wider text-[11px]">
                      <span className="shrink-0">
                        <span className="font-mono block">01</span>
                        <span className="block w-10 h-px bg-[var(--detail)] mt-1" aria-hidden="true" />
                      </span>
                      <span>Close Surface Inspection</span>
                    </div>
                    <p className="text-[var(--ink-soft)] leading-relaxed">
                      A close, in-person look at your skin and scalp before any plan is made.
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" staggerIndex={1}>
                  <div className="p-4 bg-[var(--field)] border border-[var(--line)] rounded-xl flex flex-col gap-1.5 h-full">
                    <div className="flex items-start gap-2.5 text-[var(--accent)] font-semibold uppercase tracking-wider text-[11px]">
                      <span className="shrink-0">
                        <span className="font-mono block">02</span>
                        <span className="block w-10 h-px bg-[var(--detail)] mt-1" aria-hidden="true" />
                      </span>
                      <span>Internal Cause Finding</span>
                    </div>
                    <p className="text-[var(--ink-soft)] leading-relaxed">
                      In-house diagnostic tests for ferritin, thyroid balance, vitamin levels, and metabolic indicators without outside referrals.
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" staggerIndex={2}>
                  <div className="p-4 bg-[var(--field)] border border-[var(--line)] rounded-xl flex flex-col gap-1.5 h-full">
                    <div className="flex items-start gap-2.5 text-[var(--accent)] font-semibold uppercase tracking-wider text-[11px]">
                      <span className="shrink-0">
                        <span className="font-mono block">03</span>
                        <span className="block w-10 h-px bg-[var(--detail)] mt-1" aria-hidden="true" />
                      </span>
                      <span>Tailored Therapy</span>
                    </div>
                    <p className="text-[var(--ink-soft)] leading-relaxed">
                      Focused clinical procedures including peels, laser sessions, PRP, GFC, and personalized daily routines suited to Pune's water and weather.
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" staggerIndex={3}>
                  <div className="p-4 bg-[var(--field)] border border-[var(--line)] rounded-xl flex flex-col gap-1.5 h-full">
                    <div className="flex items-start gap-2.5 text-[var(--accent)] font-semibold uppercase tracking-wider text-[11px]">
                      <span className="shrink-0">
                        <span className="font-mono block">04</span>
                        <span className="block w-10 h-px bg-[var(--detail)] mt-1" aria-hidden="true" />
                      </span>
                      <span>Clear, Honest Timelines</span>
                    </div>
                    <p className="text-[var(--ink-soft)] leading-relaxed">
                      Unrushed consultations with transparent steps, realistic expectations, and zero pressure for unneeded packages.
                    </p>
                  </div>
                </Reveal>
              </div>

              {/* Shorter educational qualifications strip below pillars */}
              <Reveal variant="up">
                <div className="p-4 sm:p-5 bg-[var(--field)] border border-[var(--line)] rounded-xl text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] uppercase tracking-wider text-[var(--accent)] font-semibold block mb-1">
                      Educational Background & Qualifications
                    </span>
                    <p className="text-[var(--ink-soft)] leading-relaxed">
                      BHMS (Nagpur, 2002) · Clinical Nutrition (VLCC Pune, 2013) · CCH & CGO (Pune, 2014) · CCMP (B.J. Govt. Medical College Pune, 2025) · Cosmetology (ICLHM Pune, 2025)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsEducationModalOpen(true)}
                    className="motion-link motion-btn shrink-0 text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] underline underline-offset-4 decoration-[var(--accent)] decoration-1 transition-colors whitespace-nowrap cursor-pointer text-left sm:text-right inline-flex items-center gap-1"
                  >
                    <span>View full timeline</span>
                    <span className="btn-arrow">→</span>
                  </button>
                </div>
              </Reveal>

              {/* Action buttons */}
              <Reveal variant="up" delay={70}>
                <div className="pt-2 flex flex-wrap items-center gap-6">
                  <AppLink
                    to="/book"
                    className="motion-btn px-6 py-3 text-xs uppercase tracking-wider font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors border border-[var(--accent)] rounded-xl inline-flex items-center gap-1.5"
                  >
                    <span>Schedule an appointment</span>
                    <span className="btn-arrow">→</span>
                  </AppLink>
                  <AppLink
                    to="/gallery"
                    className="motion-link motion-btn text-xs uppercase tracking-wider font-semibold text-[var(--ink)] underline decoration-[var(--accent)] decoration-1 underline-offset-4 hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1"
                  >
                    <span>See the clinic</span>
                    <span className="btn-arrow">→</span>
                  </AppLink>
                  <AppLink
                    to="/pathology-lab"
                    className="motion-link motion-btn text-xs uppercase tracking-wider font-semibold text-[var(--ink)] underline decoration-[var(--accent)] decoration-1 underline-offset-4 hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1"
                  >
                    <span>In-house lab panels</span>
                    <span className="btn-arrow">→</span>
                  </AppLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Full Educational Timeline Modal (Clean, Minimal, Editorial) */}
        {isEducationModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--bg-deep)]/65 motion-crossfade-250"
            role="dialog"
            aria-modal="true"
            aria-label="Doctor's Educational Background"
            onClick={() => setIsEducationModalOpen(false)}
          >
            <div
              className="motion-lightbox-enter bg-[var(--bg)] border border-[var(--line)] rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between border-b border-[var(--line)] pb-4 mb-6">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[var(--accent)] font-semibold block mb-1">
                    Credentials & Training
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[var(--ink)] font-normal tracking-tight">
                    Educational Background of {CLINIC_CONFIG.doctorName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEducationModalOpen(false)}
                  className="text-[var(--ink-soft)] hover:text-[var(--ink)] text-lg p-1.5 leading-none transition-colors cursor-pointer"
                  aria-label="Close dialog"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6 divide-y divide-[var(--line)]">
                {DOCTOR_EDUCATION.map((item, idx) => (
                  <div key={item.degree + item.year} className={idx === 0 ? '' : 'pt-6'}>
                    <div className="flex items-baseline justify-between gap-4 mb-1">
                      <span className="font-serif text-lg text-[var(--ink)] font-medium">
                        {item.degree}
                      </span>
                      <span className="font-mono text-xs text-[var(--accent)] font-semibold">
                        {item.year}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[var(--accent)] mb-1">
                      {item.fullTitle} · {item.institution}, {item.city}
                    </div>
                    <p className="text-xs text-[var(--ink-soft)] leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-4 border-t border-[var(--line)] flex items-center justify-between">
                <AppLink
                  to="/book"
                  onClick={() => setIsEducationModalOpen(false)}
                  className="text-xs font-semibold text-[var(--accent)] underline decoration-[var(--accent)] decoration-1 underline-offset-4 hover:text-[var(--accent-hover)]"
                >
                  Book a consultation →
                </AppLink>
                <button
                  type="button"
                  onClick={() => setIsEducationModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-xl transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ========================================================
          EXPERIENCE SECTION (--bg-deep)
         ======================================================== */}
      <ExperienceSection variant="full" />

      {/* ========================================================
          IN-HOUSE PATHOLOGY LAB BANNER (--bg)
         ======================================================== */}
      <section className="py-16 sm:py-20 border-b border-[var(--line)] bg-[var(--bg)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Small 3:2 image beside text on desktop, below on mobile */}
            <div className="order-2 lg:order-1 lg:col-span-4 w-full max-w-sm">
              <Reveal variant="image">
                <ClinicPhoto
                  src="/images/lab-haematology.webp"
                  alt="Haematology analyzer and microscope station"
                  width={1600}
                  height={1200}
                  aspect="3:2"
                  loading="lazy"
                  objectPosition="center bottom"
                  className="w-full rounded-xl"
                  fallbackLabel="Haematology Analyzer"
                  fallbackSublabel="Diagnostic blood counts station"
                />
              </Reveal>
            </div>

            <Reveal variant="up" className="order-1 lg:order-2 lg:col-span-5 flex flex-col gap-3">
              <div className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
                In-House Diagnostics · {LAB_NAME}
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[var(--ink)] font-normal">
                Tests done in the same clinic, so diagnosis does not wait.
              </h2>
              <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                Many skin and hair concerns start inside the body. From ferritin, thyroid, and vitamin panels to hormone checks and skin scrapings, the lab at our clinic ({LAB_NAME}) allows sample collection during your visit.
              </p>
            </Reveal>

            <Reveal variant="up" delay={100} className="order-3 lg:col-span-3 lg:text-right">
              <AppLink
                to="/pathology-lab"
                className="motion-btn inline-flex items-center gap-1.5 px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors border border-[var(--accent)] rounded-xl"
              >
                <span>Explore lab tests</span>
                <span className="btn-arrow">→</span>
              </AppLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========================================================
          PATIENT REVIEWS (--bg-alt)
         ======================================================== */}
      <section id="reviews" className="py-20 sm:py-28 border-b border-[var(--line)] bg-[var(--bg-alt)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <Reveal variant="fade" delay={0}>
                <div className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold mb-1">
                  4.9 on Google, 16 reviews
                </div>
              </Reveal>
              <Reveal variant="up" delay={70}>
                <h2 className="font-serif text-3xl sm:text-4xl text-[var(--ink)] font-normal">
                  From patients in{' '}
                  <span className="sm:hidden">{CLINIC_CONFIG.locationShort}</span>
                  <span className="hidden sm:inline">{CLINIC_CONFIG.locationFull}</span> and Pune
                </h2>
              </Reveal>
            </div>

            {/* Scroll buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollReviews('left')}
                className="motion-btn w-10 h-10 border border-[var(--line)] bg-[var(--field)] flex items-center justify-center text-[var(--ink)] hover:bg-[var(--bg)] transition-colors text-sm rounded-xl cursor-pointer"
                aria-label="Previous review"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollReviews('right')}
                className="motion-btn w-10 h-10 border border-[var(--line)] bg-[var(--field)] flex items-center justify-center text-[var(--ink)] hover:bg-[var(--bg)] transition-colors text-sm rounded-xl cursor-pointer"
                aria-label="Next review"
              >
                →
              </button>
            </div>
          </div>

          {/* Horizontal Scroller of Editorial Quote Cards */}
          <div
            ref={reviewsContainerRef}
            className="flex gap-6 overflow-x-auto pb-6 no-scrollbar snap-x snap-mandatory"
          >
            {REVIEWS_DATA.map((rev, idx) => (
              <Reveal
                key={rev.id}
                variant="right"
                staggerIndex={idx}
                className="snap-start shrink-0 w-[300px] sm:w-[360px]"
              >
                <div className="h-full bg-[var(--field)] border border-[var(--line)] p-6 flex flex-col justify-between rounded-xl">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs text-[var(--accent)] tracking-widest font-mono">★★★★★</span>
                      <span className="text-[11px] text-[var(--ink-soft)]">Google review</span>
                    </div>
                    <blockquote className="font-serif text-lg text-[var(--ink)] leading-relaxed italic mb-4">
                      "{rev.comment}"
                    </blockquote>
                  </div>
                  <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--ink)]">{rev.author}</span>
                    {rev.highlight && (
                      <span className="text-[11px] text-[var(--ink-soft)]">{rev.highlight}</span>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          HOW A VISIT WORKS (--bg)
         ======================================================== */}
      <section className="py-20 sm:py-28 border-b border-[var(--line)] bg-[var(--bg)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <Reveal variant="up" className="max-w-xl mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--ink)] font-normal">
              How a visit works
            </h2>
            <p className="text-sm text-[var(--ink-soft)] mt-2">
              Every appointment is structured to be simple, thorough, and calm.
            </p>
          </Reveal>

          <div ref={visitStepsRef} className="relative">
            {/* Editorial horizontal connecting hairline that draws left-to-right on desktop */}
            <div
              className="hidden lg:block absolute top-0 left-0 right-0 h-px bg-[var(--line)] origin-left transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
              style={{
                transform: visitStepsRevealed ? 'scaleX(1)' : 'scaleX(0)',
              }}
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {HOW_A_VISIT_WORKS.map((step, idx) => (
                <Reveal key={step.step} variant="up" staggerIndex={idx} staggerStep={120}>
                  <div className="border-t-2 border-[var(--ink)] pt-4 flex flex-col gap-2">
                    <div>
                      <span className="font-mono text-xs text-[var(--accent)] font-semibold block">
                        Step {step.step}
                      </span>
                      <span className="block w-10 h-px bg-[var(--detail)] mt-1" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-xl text-[var(--ink)] font-normal">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[var(--ink-soft)] leading-relaxed mt-1">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          FINAL CALL TO ACTION (--bg-deep)
         ======================================================== */}
      <section className="band-deep py-20 sm:py-24 bg-[var(--bg-deep)] text-[var(--on-deep)]">
        <Reveal variant="up" className="max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-6">
          <h2 className="font-serif text-3xl sm:text-4xl text-[var(--on-deep)] font-normal">
            Consult with Dr. Mayura
          </h2>
          <p className="text-sm text-[var(--on-deep-soft)] max-w-lg leading-relaxed">
            Appointments run {CLINIC_HOURS_SUMMARY_LINES.join(', ')}. Book your slot online or send us a WhatsApp message to check availability.
          </p>
          <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap justify-center items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
            <AppLink
              to="/book"
              className="motion-btn min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-xs font-semibold tracking-wider uppercase bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--bg-alt)] transition-colors border border-[var(--bg)] rounded-xl"
            >
              Book an appointment
            </AppLink>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-2.5">
              {CLINIC_CONFIG.phones.map((phone, idx) => (
                <React.Fragment key={phone.tel}>
                  {idx > 0 && (
                    <span
                      className="hidden sm:inline text-xs font-light text-[var(--on-deep-soft)] px-1"
                      aria-hidden="true"
                    >
                      or
                    </span>
                  )}
                  <a
                    href={`tel:${phone.tel}`}
                    aria-label={`Call ${phone.display}`}
                    className="motion-btn min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-xs font-medium tracking-wider tabular-nums text-[var(--on-deep)] border border-[var(--line-deep)] bg-transparent hover:bg-[var(--line-deep)] transition-colors rounded-xl"
                  >
                    Call {phone.display}
                  </a>
                </React.Fragment>
              ))}
            </div>
          </div>
          <div className="pt-4 text-xs text-[var(--on-deep-soft)]">
            <span>
              {CLINIC_CONFIG.address.shop},{' '}
              <span className="sm:hidden">{CLINIC_CONFIG.locationShort}</span>
              <span className="hidden sm:inline">{CLINIC_CONFIG.locationFull}</span>, {CLINIC_CONFIG.address.city}
            </span>
            <span className="mx-2">·</span>
            <a
              href={CLINIC_CONFIG.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="motion-link text-[var(--on-deep)] underline decoration-[var(--on-deep)] decoration-1 underline-offset-4 hover:text-[var(--on-deep-soft)] transition-colors"
            >
              View on Google Maps ↗
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
