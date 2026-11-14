import React, { useRef, useState } from 'react';
import {
  CLINIC_CONFIG,
  REVIEWS_DATA,
  HOW_A_VISIT_WORKS,
  COMMON_PATIENT_CONCERNS,
  PatientConcernItem,
  LAB_NAME,
  DOCTOR_TITLE,
  DOCTOR_QUALIFICATIONS,
  DOCTOR_EDUCATION,
  DOCTOR_PORTRAIT_POSITION,
  CLINIC_HOURS_SUMMARY_LINES,
} from '../config/clinicData';
import { DermoscopyMagnifier } from '../components/DermoscopyMagnifier';
import { HairStrandScroll } from '../components/HairStrandScroll';
import { ClinicPhoto } from '../components/ClinicPhoto';
import { ExperienceSection } from '../components/ExperienceSection';
import { AppLink } from '../utils/router';

export const HomePage: React.FC = () => {
  const reviewsContainerRef = useRef<HTMLDivElement>(null);
  const [isEducationModalOpen, setIsEducationModalOpen] = useState(false);

  const scrollReviews = (direction: 'left' | 'right') => {
    if (reviewsContainerRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      reviewsContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Decorative fine organic hair strand scroll guide */}
      <HairStrandScroll />

      {/* ========================================================
          HERO SECTION: LOOK CLOSER
         ======================================================== */}
      <section className="pt-10 sm:pt-16 pb-16 sm:pb-24 border-b border-[#E2DBD0]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Headline & Overview */}
            <div className="lg:col-span-6 flex flex-col items-start gap-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4F5D3A]"></span>
                <span>Kondhwa Budruk, Pune</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1C1815] font-normal tracking-tight leading-[1.12]">
                Skin and hair, <br />
                <span className="italic font-serif">examined closely.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#585048] leading-relaxed max-w-2xl font-normal">
                Mayura's Skin & Hair Clinic is a skin, hair, and cosmetology clinic in Kondhwa Budruk, Pune. We look closely at what is happening and run lab tests right here to find the cause.
              </p>

              {/* Primary Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <AppLink
                  to="/book"
                  className="px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors border border-[#3E492D] rounded-xl shadow-xs"
                >
                  Book an appointment
                </AppLink>
                <AppLink
                  to="/treatments"
                  className="group text-sm font-medium text-[#1C1815] hover:text-[#4F5D3A] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>See treatments</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </AppLink>
              </div>

              {/* Fast Clinic Details */}
              <div className="pt-6 border-t border-[#E2DBD0] w-full grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
                <div>
                  <span className="text-[#84796F] block">Clinic Hours</span>
                  {CLINIC_HOURS_SUMMARY_LINES.map((line, idx) => (
                    <span
                      key={line}
                      className={
                        idx === 0
                          ? 'font-medium text-[#1C1815] text-xs sm:text-sm mt-0.5 block'
                          : 'text-[11px] text-[#585048] mt-0.5 block'
                      }
                    >
                      {line}
                    </span>
                  ))}
                </div>
                <div>
                  <span className="text-[#84796F] block">In-House Lab</span>
                  <span className="font-medium text-[#1C1815] text-sm mt-0.5 block">Blood & Skin Tests</span>
                  <span className="text-[11px] text-[#84796F]">Collected during visit</span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="text-[#84796F] block">Google Rating</span>
                  <span className="font-medium text-[#1C1815] text-sm mt-0.5 block">4.9 ★ (16 reviews)</span>
                  <span className="text-[11px] text-[#84796F]">Verified patient care</span>
                </div>
              </div>
            </div>

            {/* Right Column: Magnifier Visual */}
            <div className="lg:col-span-6 w-full">
              <DermoscopyMagnifier />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          NEW SECTION: WHAT MOST PATIENTS COME TO US FOR
          Placed right after Hero and before Meet Dr. Mayura.
         ======================================================== */}
      <section className="py-20 sm:py-28 border-b border-[#E2DBD0]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Heading, Subhead, Link, and 4:5 Image Slot (Sticky on Desktop) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 self-start flex flex-col gap-6">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1815] font-normal tracking-tight">
                  What most patients come to us for
                </h2>
                <p className="text-sm text-[#585048] mt-3 leading-relaxed">
                  A few of the concerns we see every week, and how we approach them.
                </p>
                <div className="mt-4">
                  <AppLink
                    to="/treatments"
                    className="group text-xs uppercase tracking-wider font-semibold text-[#4F5D3A] inline-flex items-center gap-1.5 hover:underline"
                  >
                    <span>See all treatments</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </AppLink>
                </div>
              </div>

              {/* 4:5 Labelled Image Slot: "Consultation room" (visible on desktop here) */}
              <div className="hidden lg:block pt-2">
                <ClinicPhoto
                  src="/images/clinic-desk.webp"
                  alt="Doctor's desk against a green wall in the consultation room"
                  width={1200}
                  height={1600}
                  aspect="4:5"
                  loading="lazy"
                  objectPosition="center"
                  className="w-full rounded-xl shadow-xs"
                  fallbackLabel="Consultation room"
                  fallbackSublabel="Doctor's desk against a green wall"
                />
                <p className="mt-2 text-xs text-[#84796F]">
                  Consultation room
                </p>
              </div>
            </div>

            {/* Right Column: Clean Editorial List of 6 Concerns */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="border-t border-[#E2DBD0]">
                {COMMON_PATIENT_CONCERNS.map((item: PatientConcernItem) => (
                  <AppLink
                    key={item.id}
                    to={`/book?treatment=${encodeURIComponent(item.bookingParam)}&concern=${encodeURIComponent(item.category)}`}
                    className="group block py-6 sm:py-7 border-b border-[#E2DBD0] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4F5D3A]"
                  >
                    <div className="flex items-start justify-between gap-4 sm:gap-6">
                      <div className="flex items-start gap-4 sm:gap-6 flex-1 min-w-0">
                        {/* Index number */}
                        <span className="font-mono text-xs text-[#84796F] pt-1 shrink-0">
                          {item.number}
                        </span>

                        {/* Title and one-sentence description */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-serif text-xl sm:text-2xl text-[#1C1815] font-normal tracking-tight group-hover:underline transition-all">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#585048] mt-1.5 leading-relaxed font-normal">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      {/* Small quiet link with arrow that shifts subtly on hover */}
                      <div className="shrink-0 pt-1 text-xs font-medium text-[#4F5D3A] inline-flex items-center gap-1 group-hover:text-[#3E492D]">
                        <span className="hidden sm:inline">Ask about this</span>
                        <span className="transition-transform duration-200 group-hover:translate-x-1.5">
                          →
                        </span>
                      </div>
                    </div>
                  </AppLink>
                ))}
              </div>

              {/* 4:5 Image Slot on Mobile (placed at the bottom of the list) */}
              <div className="block lg:hidden mt-10">
                <div className="max-w-md mx-auto">
                  <ClinicPhoto
                    src="/images/clinic-desk.webp"
                    alt="Doctor's desk against a green wall in the consultation room"
                    width={1200}
                    height={1600}
                    aspect="4:5"
                    loading="lazy"
                    objectPosition="center"
                    className="w-full rounded-xl shadow-xs"
                    fallbackLabel="Consultation room"
                    fallbackSublabel="Doctor's desk against a green wall"
                  />
                  <p className="mt-2 text-xs text-[#84796F] text-center">
                    Consultation room
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          MEET DR. MAYURA SECTION (Enriched Clinical Profile)
         ======================================================== */}
      <section className="py-20 sm:py-28 border-b border-[#E2DBD0] bg-[#FAF8F5]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Doctor Portrait & Fast Facts Card */}
            <div className="lg:col-span-5 flex flex-col gap-5 self-start">
              <ClinicPhoto
                src={CLINIC_CONFIG.doctorPhoto}
                alt="Dr. Mayura seated in her consultation room"
                width={720}
                height={960}
                aspect="3:4"
                loading="lazy"
                objectPosition={DOCTOR_PORTRAIT_POSITION}
                className="w-full max-h-[520px] self-start rounded-xl shadow-xs"
                fallbackLabel="Dr. Mayura"
                fallbackSublabel={DOCTOR_TITLE}
              />

              {/* Practice summary card */}
              <div className="p-6 bg-[#F7F4EE] border border-[#E2DBD0] rounded-xl text-xs space-y-3">
                <div className="flex items-center justify-between border-b border-[#E2DBD0] pb-2.5">
                  <span className="text-[#84796F] uppercase tracking-wider text-[11px] font-semibold">Specialization</span>
                  <span className="font-medium text-[#1C1815]">Cosmetology & Trichology</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#E2DBD0] pb-2.5">
                  <span className="text-[#84796F] uppercase tracking-wider text-[11px] font-semibold">Qualifications</span>
                  <span className="font-medium text-[#1C1815]">BHMS, CCH & CGO, CCMP</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#E2DBD0] pb-2.5">
                  <span className="text-[#84796F] uppercase tracking-wider text-[11px] font-semibold">Consultation</span>
                  <span className="font-medium text-[#1C1815]">Private, in-person (20 to 30 min)</span>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-[#E2DBD0] pb-2.5">
                  <span className="text-[#84796F] uppercase tracking-wider text-[11px] font-semibold shrink-0">Clinic Timings</span>
                  <span className="font-medium text-[#1C1815] text-right">
                    {CLINIC_HOURS_SUMMARY_LINES.map((line, idx) => (
                      <span
                        key={line}
                        className={idx === 0 ? 'block' : 'block text-[#585048] font-normal mt-0.5'}
                      >
                        {line}
                      </span>
                    ))}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#84796F] uppercase tracking-wider text-[11px] font-semibold">In-House Lab</span>
                  <span className="font-medium text-[#4F5D3A]">Immediate sample collection</span>
                </div>
              </div>
            </div>

            {/* Right: Rich Narrative & Consultation Pillars */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold block mb-1">
                  About your practitioner
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1815] font-normal tracking-tight">
                  Meet {CLINIC_CONFIG.doctorName}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[#585048]">
                  <span className="font-medium text-[#1C1815]">{DOCTOR_TITLE}</span>
                  {Boolean(DOCTOR_QUALIFICATIONS) && (
                    <>
                      <span className="text-[#84796F]">·</span>
                      <span className="font-mono text-xs text-[#84796F]">{DOCTOR_QUALIFICATIONS}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Narrative paragraphs */}
              <div className="space-y-4 text-base text-[#585048] leading-relaxed">
                {CLINIC_CONFIG.doctorIntroParagraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>

              {/* 4 Pillars of Consultation */}
              <div className="pt-4 border-t border-[#E2DBD0] grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                <div className="p-4 bg-white/70 border border-[#E2DBD0] rounded-xl flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-[#4F5D3A] font-semibold uppercase tracking-wider text-[11px]">
                    <span className="font-mono">01</span>
                    <span>Close Surface Inspection</span>
                  </div>
                  <p className="text-[#585048] leading-relaxed">
                    A close, in-person look at your skin and scalp before any plan is made.
                  </p>
                </div>

                <div className="p-4 bg-white/70 border border-[#E2DBD0] rounded-xl flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-[#4F5D3A] font-semibold uppercase tracking-wider text-[11px]">
                    <span className="font-mono">02</span>
                    <span>Internal Cause Finding</span>
                  </div>
                  <p className="text-[#585048] leading-relaxed">
                    In-house diagnostic tests for ferritin, thyroid balance, vitamin levels, and metabolic indicators without outside referrals.
                  </p>
                </div>

                <div className="p-4 bg-white/70 border border-[#E2DBD0] rounded-xl flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-[#4F5D3A] font-semibold uppercase tracking-wider text-[11px]">
                    <span className="font-mono">03</span>
                    <span>Tailored Therapy</span>
                  </div>
                  <p className="text-[#585048] leading-relaxed">
                    Focused clinical procedures including peels, laser sessions, PRP, GFC, and personalized daily routines suited to Pune's water and weather.
                  </p>
                </div>

                <div className="p-4 bg-white/70 border border-[#E2DBD0] rounded-xl flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-[#4F5D3A] font-semibold uppercase tracking-wider text-[11px]">
                    <span className="font-mono">04</span>
                    <span>Clear, Honest Timelines</span>
                  </div>
                  <p className="text-[#585048] leading-relaxed">
                    Unrushed consultations with transparent steps, realistic expectations, and zero pressure for unneeded packages.
                  </p>
                </div>
              </div>

              {/* Shorter educational qualifications strip below pillars */}
              <div className="p-4 sm:p-5 bg-white border border-[#E2DBD0] rounded-xl text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] uppercase tracking-wider text-[#4F5D3A] font-semibold block mb-1">
                    Educational Background & Qualifications
                  </span>
                  <p className="text-[#585048] leading-relaxed">
                    BHMS (Nagpur, 2002) · Clinical Nutrition (VLCC Pune, 2013) · CCH & CGO (Pune, 2014) · CCMP (B.J. Govt. Medical College Pune, 2025) · Cosmetology (ICLHM Pune, 2025)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEducationModalOpen(true)}
                  className="shrink-0 text-xs font-semibold text-[#4F5D3A] hover:text-[#3E492D] underline underline-offset-4 decoration-[#84796F]/40 hover:decoration-[#4F5D3A] transition-colors whitespace-nowrap cursor-pointer text-left sm:text-right"
                >
                  View full timeline →
                </button>
              </div>

              {/* Action buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <AppLink
                  to="/book"
                  className="px-6 py-3 text-xs uppercase tracking-wider font-semibold text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors rounded-xl shadow-xs"
                >
                  Schedule an appointment →
                </AppLink>
                <AppLink
                  to="/gallery"
                  className="text-xs uppercase tracking-wider font-semibold text-[#585048] border-b border-[#84796F]/40 pb-1 hover:text-[#4F5D3A] hover:border-[#4F5D3A] transition-colors inline-flex items-center gap-1"
                >
                  <span>See the clinic</span>
                  <span>→</span>
                </AppLink>
                <AppLink
                  to="/pathology-lab"
                  className="text-xs uppercase tracking-wider font-semibold text-[#585048] border-b border-[#84796F]/40 pb-1 hover:text-[#4F5D3A] hover:border-[#4F5D3A] transition-colors inline-flex items-center gap-1"
                >
                  <span>In-house lab panels</span>
                  <span>→</span>
                </AppLink>
              </div>
            </div>
          </div>
        </div>

        {/* Full Educational Timeline Modal (Clean, Minimal, Editorial) */}
        {isEducationModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1815]/50 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label="Doctor's Educational Background"
            onClick={() => setIsEducationModalOpen(false)}
          >
            <div
              className="bg-[#FAF8F5] border border-[#E2DBD0] rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-lg text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between border-b border-[#E2DBD0] pb-4 mb-6">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#4F5D3A] font-semibold block mb-1">
                    Credentials & Training
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1815] font-normal tracking-tight">
                    Educational Background of {CLINIC_CONFIG.doctorName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEducationModalOpen(false)}
                  className="text-[#84796F] hover:text-[#1C1815] text-lg p-1.5 leading-none transition-colors cursor-pointer"
                  aria-label="Close dialog"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6 divide-y divide-[#E2DBD0]">
                {DOCTOR_EDUCATION.map((item, idx) => (
                  <div key={item.degree + item.year} className={idx === 0 ? '' : 'pt-6'}>
                    <div className="flex items-baseline justify-between gap-4 mb-1">
                      <span className="font-serif text-lg text-[#1C1815] font-medium">
                        {item.degree}
                      </span>
                      <span className="font-mono text-xs text-[#4F5D3A] font-semibold">
                        {item.year}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[#4F5D3A] mb-1">
                      {item.fullTitle} · {item.institution}, {item.city}
                    </div>
                    <p className="text-xs text-[#585048] leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-4 border-t border-[#E2DBD0] flex items-center justify-between">
                <AppLink
                  to="/book#credentials"
                  onClick={() => setIsEducationModalOpen(false)}
                  className="text-xs font-semibold text-[#4F5D3A] hover:underline"
                >
                  View full section on Appointment page →
                </AppLink>
                <button
                  type="button"
                  onClick={() => setIsEducationModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#4F5D3A] hover:bg-[#3E492D] rounded-xl transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ========================================================
          EXPERIENCE SECTION (Clinical Experience & Standards)
          Directly after Meet Dr. Mayura
         ======================================================== */}
      <ExperienceSection variant="full" />

      {/* ========================================================
          IN-HOUSE PATHOLOGY LAB BANNER (Direct testing)
         ======================================================== */}
      <section className="py-16 sm:py-20 border-b border-[#E2DBD0]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Small 3:2 image beside text on desktop, below on mobile */}
            <div className="order-2 lg:order-1 lg:col-span-4 w-full max-w-sm">
              <ClinicPhoto
                src="/images/lab-haematology.webp"
                alt="Haematology analyzer and microscope station"
                width={1600}
                height={1200}
                aspect="3:2"
                loading="lazy"
                objectPosition="center bottom"
                className="w-full rounded-xl shadow-xs"
                fallbackLabel="Haematology Analyzer"
                fallbackSublabel="Diagnostic blood counts station"
              />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col gap-3">
              <div className="text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold">
                In-House Diagnostics · {LAB_NAME}
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1815] font-normal">
                Tests done in the same clinic, so diagnosis does not wait.
              </h2>
              <p className="text-sm text-[#585048] leading-relaxed">
                Many skin and hair concerns start inside the body. From ferritin, thyroid, and vitamin panels to hormone checks and skin scrapings, the lab at our clinic ({LAB_NAME}) allows sample collection during your visit.
              </p>
            </div>

            <div className="order-3 lg:col-span-3 lg:text-right">
              <AppLink
                to="/pathology-lab"
                className="inline-block px-5 py-3 text-xs font-semibold tracking-wider uppercase text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors border border-[#3E492D] rounded-xl shadow-xs"
              >
                Explore lab tests →
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          PATIENT REVIEWS (REAL GOOGLE REVIEWS)
         ======================================================== */}
      <section id="reviews" className="py-20 sm:py-28 border-b border-[#E2DBD0] bg-[#FAF8F5]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold mb-1">
                4.9 on Google, 16 reviews
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1815] font-normal">
                From patients in Kondhwa and Pune
              </h2>
            </div>

            {/* Scroll buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollReviews('left')}
                className="w-10 h-10 border border-[#E2DBD0] bg-white flex items-center justify-center text-[#1C1815] hover:bg-[#EFE9DE] transition-colors text-sm rounded-xl shadow-xs"
                aria-label="Previous review"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollReviews('right')}
                className="w-10 h-10 border border-[#E2DBD0] bg-white flex items-center justify-center text-[#1C1815] hover:bg-[#EFE9DE] transition-colors text-sm rounded-xl shadow-xs"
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
            {REVIEWS_DATA.map((rev) => (
              <div
                key={rev.id}
                className="snap-start shrink-0 w-[300px] sm:w-[360px] bg-white border border-[#E2DBD0] p-6 flex flex-col justify-between rounded-xl shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs text-[#4F5D3A] tracking-widest font-mono">★★★★★</span>
                    <span className="text-[11px] text-[#84796F]">Google review</span>
                  </div>
                  <blockquote className="font-serif text-lg text-[#1C1815] leading-relaxed italic mb-4">
                    "{rev.comment}"
                  </blockquote>
                </div>
                <div className="pt-4 border-t border-[#E2DBD0]/70 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1C1815]">{rev.author}</span>
                  {rev.highlight && (
                    <span className="text-[11px] text-[#84796F]">{rev.highlight}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          HOW A VISIT WORKS (4 SIMPLE STEPS)
         ======================================================== */}
      <section className="py-20 sm:py-28 border-b border-[#E2DBD0]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="max-w-xl mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1815] font-normal">
              How a visit works
            </h2>
            <p className="text-sm text-[#585048] mt-2">
              Every appointment is structured to be simple, thorough, and calm.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_A_VISIT_WORKS.map((step) => (
              <div key={step.step} className="border-t-2 border-[#1C1815] pt-4 flex flex-col gap-2">
                <span className="font-mono text-xs text-[#4F5D3A] font-semibold">
                  Step {step.step}
                </span>
                <h3 className="font-serif text-xl text-[#1C1815] font-normal">
                  {step.title}
                </h3>
                <p className="text-xs text-[#585048] leading-relaxed mt-1">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          FINAL CALL TO ACTION (Clean, unboxed layout)
         ======================================================== */}
      <section className="py-20 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-6">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1815] font-normal">
            Consult with Dr. Mayura
          </h2>
          <p className="text-sm text-[#585048] max-w-lg leading-relaxed">
            Appointments run {CLINIC_HOURS_SUMMARY_LINES.join(', ')}. Book your slot online or send us a WhatsApp message to check availability.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 pt-2">
            <AppLink
              to="/book"
              className="px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors border border-[#3E492D] rounded-xl shadow-xs"
            >
              Book an appointment
            </AppLink>
            <a
              href={`tel:${CLINIC_CONFIG.phoneTel}`}
              className="px-6 py-3.5 text-xs font-medium tracking-wider text-[#1C1815] border border-[#E2DBD0] bg-white hover:bg-[#EFE9DE] transition-colors rounded-xl shadow-xs"
            >
              Call {CLINIC_CONFIG.phoneDisplay}
            </a>
          </div>
          <div className="pt-4 text-xs text-[#84796F]">
            <span>{CLINIC_CONFIG.address.shop}, {CLINIC_CONFIG.address.street}, {CLINIC_CONFIG.address.city}</span>
            <span className="mx-2">·</span>
            <a href={CLINIC_CONFIG.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="text-[#4F5D3A] hover:underline">
              View on Google Maps ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
