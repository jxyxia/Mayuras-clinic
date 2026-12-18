import React, { useState } from 'react';
import {
  CLINIC_CONFIG,
  HOW_A_VISIT_WORKS,
  LAB_NAME,
  DOCTOR_SECTION_LABEL,
  DOCTOR_FULL_NAME,
  DOCTOR_TITLE,
  DOCTOR_QUALIFICATIONS_FULL,
  DOCTOR_EDUCATION,
  DOCTOR_PORTRAIT_POSITION,
  CLINIC_HOURS_SUMMARY_LINES,
} from '../config/clinicData';
import { SIZES } from '../utils/images';
import { ClinicPhoto } from '../components/ClinicPhoto';
import { ExperienceSection } from '../components/ExperienceSection';
import { AppLink } from '../utils/router';
import { Reveal, RevealLines } from '../components/Reveal';
import { useReveal } from '../utils/motion';
import { ReviewsCarousel } from '../components/ReviewsCarousel';
import { HeroCopy } from '../components/hero/HeroCopy';
import { HeroLens } from '../components/hero/HeroLens';
import { DepthJourney } from '../components/look/DepthJourney';
import { FeatherFan, QualificationFeather } from '../components/look/Feather';

export const HomePage: React.FC = () => {
  const [isEducationModalOpen, setIsEducationModalOpen] = useState(false);
  const { ref: visitStepsRef, revealed: visitStepsRevealed } = useReveal<HTMLDivElement>({ threshold: 0.15 });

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

  return (
    <div className="relative min-h-screen">
      {/* ========================================================
          HERO SECTION: LOOK CLOSER (--bg)
         ======================================================== */}
      <section className="hero-section relative pt-8 sm:pt-12 pb-16 sm:pb-20 bg-[var(--bg)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <HeroCopy />
            <div className="lg:col-span-6 min-w-0">
              <HeroLens />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          WHAT MOST PATIENTS COME TO US FOR (--bg)
         ======================================================== */}
      <section className="py-20 sm:py-28 bg-[var(--bg)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-4">
            <Reveal variant="up" className="max-w-2xl">
              <h2 className="font-serif text-4xl sm:text-5xl text-[var(--ink)] font-normal leading-[1.08]">
                What most patients come to us for
              </h2>
              <p className="text-base sm:text-lg text-[var(--ink-mid)] mt-4 leading-relaxed">
                A few of the concerns we see every week, and how we approach them.
              </p>
            </Reveal>
            <AppLink to="/treatments" className="quiet-link self-start lg:self-auto">
              See all treatments
            </AppLink>
          </div>

          <DepthJourney />

          <Reveal variant="up" className="mt-16 sm:mt-20">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7">
              <p className="text-base text-[var(--ink-mid)] leading-relaxed max-w-2xl">
                <span className="block font-serif text-2xl text-[var(--ink)] mb-2">Not sure which treatment fits your concern?</span>
                Every visit starts with an in-person consultation by Dr. Mayura, with in-house pathology testing if underlying causes need to be checked.
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-4 shrink-0">
                <AppLink to="/book" className="lens-btn">Book a consultation</AppLink>
                <AppLink to="/patient-results" className="quiet-link">Patient results</AppLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========================================================
          MEET DR. MAYURA SECTION (--bg-alt)
         ======================================================== */}
      <section className="py-20 sm:py-28 bg-[var(--bg-alt)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal variant="focus" className="rounded-[28px] overflow-hidden shadow-[var(--shadow-md)]">
                <ClinicPhoto
                  src={CLINIC_CONFIG.doctorPhoto}
                  sizes="(min-width: 1024px) 540px, 92vw"
                  alt={`${DOCTOR_FULL_NAME} seated in her consultation room`}
                  width={720}
                  height={960}
                  aspect="3:4"
                  loading="lazy"
                  objectPosition={DOCTOR_PORTRAIT_POSITION}
                  className="w-full max-h-[660px] !border-0 !rounded-[28px]"
                  imgClassName="!rounded-none"
                  fallbackLabel={DOCTOR_FULL_NAME}
                  fallbackSublabel={DOCTOR_TITLE}
                />
              </Reveal>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-8">
              <div>
                <RevealLines
                  as="h2"
                  className="font-serif text-4xl sm:text-5xl leading-[1.1] text-[var(--ink)] font-normal"
                  lines={[DOCTOR_SECTION_LABEL]}
                />
                <p className="mt-3 text-base text-[var(--ink-mid)] leading-relaxed">
                  <span className="font-semibold text-[var(--ink)]">{doctorFullNameNode}</span>, {DOCTOR_TITLE}
                  {Boolean(DOCTOR_QUALIFICATIONS_FULL) && <span className="block text-sm">{DOCTOR_QUALIFICATIONS_FULL}</span>}
                </p>
              </div>

              <div className="space-y-4 text-base sm:text-[1.0625rem] text-[var(--ink-mid)] leading-relaxed max-w-[42rem]">
                {CLINIC_CONFIG.doctorIntroParagraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                <AppLink to="/book" className="lens-btn">Schedule an appointment</AppLink>
                <AppLink to="/gallery" className="quiet-link">See the clinic</AppLink>
                <AppLink to="/pathology-lab" className="quiet-link">In-house lab panels</AppLink>
              </div>

              <dl className="fact-list">
                <div>
                  <dt>Specialization</dt>
                  <dd>Cosmetology & Trichology</dd>
                </div>
                <div>
                  <dt>Consultation</dt>
                  <dd>Private, in-person (20 to 30 min)</dd>
                </div>
                <div>
                  <dt>Clinic Timings</dt>
                  <dd>
                    {CLINIC_HOURS_SUMMARY_LINES.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>In-House Lab</dt>
                  <dd>Immediate sample collection</dd>
                </div>
              </dl>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7">
                <div>
                  <h3 className="font-serif text-xl text-[var(--ink)]">Close Surface Inspection</h3>
                  <p className="mt-1.5 text-[15px] text-[var(--ink-mid)] leading-relaxed">
                    A close, in-person look at your skin and scalp before any plan is made.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[var(--ink)]">Internal Cause Finding</h3>
                  <p className="mt-1.5 text-[15px] text-[var(--ink-mid)] leading-relaxed">
                    In-house diagnostic tests for ferritin, thyroid balance, vitamin levels, and metabolic indicators without outside referrals.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[var(--ink)]">Tailored Therapy</h3>
                  <p className="mt-1.5 text-[15px] text-[var(--ink-mid)] leading-relaxed">
                    Focused clinical procedures including peels, laser sessions, PRP, GFC, and personalized daily routines suited to Pune's water and weather.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[var(--ink)]">Clear, Honest Timelines</h3>
                  <p className="mt-1.5 text-[15px] text-[var(--ink-mid)] leading-relaxed">
                    Unrushed consultations with transparent steps, realistic expectations, and zero pressure for unneeded packages.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <QualificationFeather
            action={
              <button type="button" onClick={() => setIsEducationModalOpen(true)} className="quiet-link">
                View full timeline
              </button>
            }
          />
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
                    <p className="text-sm text-[var(--ink-soft)] leading-relaxed font-normal">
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
                  Book a consultation
                </AppLink>
                <button
                  type="button"
                  onClick={() => setIsEducationModalOpen(false)}
                  className="lens-btn lens-btn-sm"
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
      <section className="py-20 sm:py-28 bg-[var(--bg)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-16 items-center">
            <div className="order-2 lg:order-1 lg:col-span-6 w-full">
              <Reveal variant="focus" className="rounded-[28px] overflow-hidden">
                <ClinicPhoto
                  src="/images/lab-haematology.webp"
                  sizes={SIZES.half}
                  alt="Haematology analyzer and microscope station"
                  width={1600}
                  height={1200}
                  aspect="3:2"
                  loading="lazy"
                  objectPosition="center bottom"
                  className="w-full !border-0 !rounded-[28px]"
                  imgClassName="!rounded-none"
                  fallbackLabel="Haematology Analyzer"
                  fallbackSublabel="Diagnostic blood counts station"
                />
              </Reveal>
            </div>

            <Reveal variant="up" className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-start gap-5">
              <h2 className="font-serif text-3xl sm:text-[2.6rem] leading-[1.14] text-[var(--ink)] font-normal">
                Tests done in the same clinic, so diagnosis does not wait.
              </h2>
              <p className="text-base text-[var(--ink-mid)] leading-relaxed max-w-[38rem]">
                Many skin and hair concerns start inside the body. From ferritin, thyroid, and vitamin panels to hormone checks and skin scrapings, the lab at our clinic ({LAB_NAME}) allows sample collection during your visit.
              </p>
              <AppLink to="/pathology-lab" className="lens-btn mt-1">Explore lab tests</AppLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========================================================
          PATIENT REVIEWS (--bg-alt)
         ======================================================== */}
      <section id="reviews" className="py-20 sm:py-28 bg-[var(--bg-alt)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <ReviewsCarousel
            header={
              <>
                <Reveal variant="up" delay={70}>
                  <h2 className="font-serif text-4xl sm:text-5xl leading-[1.1] text-[var(--ink)] font-normal">
                    From patients in{' '}
                    <span className="sm:hidden">{CLINIC_CONFIG.locationShort}</span>
                    <span className="hidden sm:inline">{CLINIC_CONFIG.locationFull}</span> and Pune
                  </h2>
                  <p className="mt-3 text-base text-[var(--ink-mid)]">4.9 on Google</p>
                </Reveal>
              </>
            }
          />
        </div>
      </section>

      {/* ========================================================
          HOW A VISIT WORKS (--bg)
         ======================================================== */}
      <section className="py-20 sm:py-28 bg-[var(--bg)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <Reveal variant="up" className="max-w-xl mb-14">
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.1] text-[var(--ink)] font-normal">
              How a visit works
            </h2>
            <p className="text-base sm:text-lg text-[var(--ink-mid)] mt-4">
              Every appointment is structured to be simple, thorough, and calm.
            </p>
          </Reveal>

          <div ref={visitStepsRef} className="visit" data-drawn={visitStepsRevealed}>
            <span className="visit-line" aria-hidden="true" />
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-9">
              {HOW_A_VISIT_WORKS.map((step, idx) => (
                <li key={step.step} className="visit-step" style={{ '--i': idx } as React.CSSProperties}>
                  <span className="visit-dot" aria-hidden="true" />
                  <h3 className="font-serif text-2xl text-[var(--ink)] font-normal">{step.title}</h3>
                  <p className="text-[15px] text-[var(--ink-mid)] leading-relaxed mt-2">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ========================================================
          FINAL CALL TO ACTION (--bg-deep)
         ======================================================== */}
      <section className="band-deep closing bg-[var(--bg-deep)] text-[var(--on-deep)]">
        <FeatherFan />
        <Reveal variant="up" className="closing-text">
          <h2 className="font-serif text-4xl sm:text-6xl leading-[1.06] text-[var(--on-deep)] font-normal">
            Consult with Dr. Mayura
          </h2>
          <p className="text-base text-[var(--on-deep-soft)] max-w-lg leading-relaxed">
            Appointments run {CLINIC_HOURS_SUMMARY_LINES.join(', ')}. Book your slot online or send us a WhatsApp message to check availability.
          </p>
          <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap justify-center items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
            <AppLink
              to="/book"
              className="lens-btn lens-btn-light w-full sm:w-auto"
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
                    className="lens-btn lens-btn-outline w-full sm:w-auto tabular-nums"
                  >
                    Call {phone.display}
                  </a>
                </React.Fragment>
              ))}
            </div>
          </div>
          <div className="pt-3 text-sm text-[var(--on-deep-soft)]">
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
              View on Google Maps
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
