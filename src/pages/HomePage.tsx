import React, { useRef } from 'react';
import {
  CLINIC_CONFIG,
  REVIEWS_DATA,
  HOW_A_VISIT_WORKS,
  COMMON_PATIENT_CONCERNS,
  PatientConcernItem,
} from '../config/clinicData';
import { DermoscopyMagnifier } from '../components/DermoscopyMagnifier';
import { HairStrandScroll } from '../components/HairStrandScroll';
import { DoctorPlaceholder } from '../components/DoctorPlaceholder';

/**
 * Treatment room image slot option.
 * If provided with an image URL, this photograph is rendered in the 4:5 slot.
 * If left empty (""), the labelled oat-tone placeholder is displayed.
 */
const TREATMENT_ROOM_IMAGE_SRC = "";

export const HomePage: React.FC = () => {
  const reviewsContainerRef = useRef<HTMLDivElement>(null);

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
                <a
                  href="#/book"
                  className="px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors border border-[#3E492D] rounded-xl shadow-xs"
                >
                  Book an appointment
                </a>
                <a
                  href="#/treatments"
                  className="group text-sm font-medium text-[#1C1815] hover:text-[#4F5D3A] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>See treatments</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>

              {/* Fast Clinic Details */}
              <div className="pt-6 border-t border-[#E2DBD0] w-full grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
                <div>
                  <span className="text-[#84796F] block">Evening Hours</span>
                  <span className="font-medium text-[#1C1815] text-sm mt-0.5 block">5:30 PM to 8:30 PM</span>
                  <span className="text-[11px] text-[#84796F]">Monday to Saturday</span>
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
                  <a
                    href="#/treatments"
                    className="group text-xs uppercase tracking-wider font-semibold text-[#4F5D3A] inline-flex items-center gap-1.5 hover:underline"
                  >
                    <span>See all treatments</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </div>

              {/* 4:5 Labelled Image Slot: "Treatment room" (visible on desktop here) */}
              <div className="hidden lg:block pt-2">
                <div
                  className="w-full aspect-[4/5] relative overflow-hidden bg-[#EFECE6]/70 border border-[#E2DBD0] rounded-xl group transition-colors"
                  aria-label="Treatment room at Mayura Skin and Hair Clinic"
                >
                  {TREATMENT_ROOM_IMAGE_SRC ? (
                    <img
                      src={TREATMENT_ROOM_IMAGE_SRC}
                      alt="Treatment room at Mayura Skin and Hair Clinic"
                      width={960}
                      height={1200}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    /* Labelled oat-tone placeholder */
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none bg-[#EFECE6]/70 group-hover:bg-[#EAE5DC]/80 transition-colors">
                      <div className="w-12 h-12 rounded-full border border-[#D5CCC0] flex items-center justify-center text-[#84796F] mb-4 bg-white/60">
                        <svg
                          className="w-5 h-5 text-[#4F5D3A]/80"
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
                      <span className="font-serif text-lg text-[#1C1815] font-normal tracking-tight">
                        Treatment room
                      </span>
                      <span className="text-[11px] text-[#84796F] max-w-[220px] mt-1 leading-snug">
                        Private clinical procedure space
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Clean Editorial List of 6 Concerns */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="border-t border-[#E2DBD0]">
                {COMMON_PATIENT_CONCERNS.map((item: PatientConcernItem) => (
                  <a
                    key={item.id}
                    href={`#/book?treatment=${encodeURIComponent(item.bookingParam)}&concern=${encodeURIComponent(item.category)}`}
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
                  </a>
                ))}
              </div>

              {/* 4:5 Image Slot on Mobile (placed at the bottom of the list) */}
              <div className="block lg:hidden mt-10">
                <div
                  className="w-full aspect-[4/5] max-w-md mx-auto relative overflow-hidden bg-[#EFECE6]/70 border border-[#E2DBD0] rounded-xl group transition-colors"
                  aria-label="Treatment room at Mayura Skin and Hair Clinic"
                >
                  {TREATMENT_ROOM_IMAGE_SRC ? (
                    <img
                      src={TREATMENT_ROOM_IMAGE_SRC}
                      alt="Treatment room at Mayura Skin and Hair Clinic"
                      width={960}
                      height={1200}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none bg-[#EFECE6]/70">
                      <div className="w-12 h-12 rounded-full border border-[#D5CCC0] flex items-center justify-center text-[#84796F] mb-4 bg-white/60">
                        <svg
                          className="w-5 h-5 text-[#4F5D3A]/80"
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
                      <span className="font-serif text-lg text-[#1C1815] font-normal tracking-tight">
                        Treatment room
                      </span>
                      <span className="text-[11px] text-[#84796F] max-w-[220px] mt-1 leading-snug">
                        Private clinical procedure space
                      </span>
                    </div>
                  )}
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
            <div className="lg:col-span-5 flex flex-col gap-5">
              <DoctorPlaceholder
                label="Dr. Mayura"
                sublabel="Cosmetologist and Trichologist"
                aspectRatio="4:5"
              />

              {/* Practice summary card */}
              <div className="p-6 bg-[#F7F4EE] border border-[#E2DBD0] rounded-xl text-xs space-y-3">
                <div className="flex items-center justify-between border-b border-[#E2DBD0] pb-2.5">
                  <span className="text-[#84796F] uppercase tracking-wider text-[11px] font-semibold">Specialization</span>
                  <span className="font-medium text-[#1C1815]">Cosmetology & Trichology</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#E2DBD0] pb-2.5">
                  <span className="text-[#84796F] uppercase tracking-wider text-[11px] font-semibold">Consultation</span>
                  <span className="font-medium text-[#1C1815]">Private, in-person (20 to 30 min)</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#E2DBD0] pb-2.5">
                  <span className="text-[#84796F] uppercase tracking-wider text-[11px] font-semibold">Clinic Timings</span>
                  <span className="font-medium text-[#1C1815]">Mon to Sat · 5:30 to 8:30 PM</span>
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
                  <span className="font-medium text-[#1C1815]">{CLINIC_CONFIG.doctorTitle}</span>
                  <span className="text-[#84796F]">·</span>
                  <span className="font-mono text-xs text-[#84796F]">{CLINIC_CONFIG.doctorQualifications}</span>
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
                    Dermoscopy optics to evaluate pigment depth, skin barrier texture, and hair root density before deciding on any care.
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

              {/* Action buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <a
                  href="#/book"
                  className="px-6 py-3 text-xs uppercase tracking-wider font-semibold text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors rounded-xl shadow-xs"
                >
                  Schedule an appointment →
                </a>
                <a
                  href="#/gallery"
                  className="text-xs uppercase tracking-wider font-semibold text-[#585048] border-b border-[#84796F]/40 pb-1 hover:text-[#4F5D3A] hover:border-[#4F5D3A] transition-colors inline-flex items-center gap-1"
                >
                  <span>See the clinic</span>
                  <span>→</span>
                </a>
                <a
                  href="#/lab"
                  className="text-xs uppercase tracking-wider font-semibold text-[#585048] border-b border-[#84796F]/40 pb-1 hover:text-[#4F5D3A] hover:border-[#4F5D3A] transition-colors inline-flex items-center gap-1"
                >
                  <span>In-house lab panels</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          IN-HOUSE PATHOLOGY LAB BANNER (Direct testing)
         ======================================================== */}
      <section className="py-16 sm:py-20 border-b border-[#E2DBD0]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1815] font-normal">
                Tests done in the same clinic, so diagnosis does not wait.
              </h2>
              <p className="text-sm text-[#585048] leading-relaxed max-w-2xl">
                Many skin and hair concerns start inside the body. From ferritin, thyroid, and vitamin panels to hormone checks and skin scrapings, our in-house lab allows sample collection during your visit.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href="#/lab"
                className="inline-block px-5 py-3 text-xs font-semibold tracking-wider uppercase text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors border border-[#3E492D] rounded-xl shadow-xs"
              >
                Explore lab tests →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          PATIENT REVIEWS (REAL GOOGLE REVIEWS)
         ======================================================== */}
      <section className="py-20 sm:py-28 border-b border-[#E2DBD0] bg-[#FAF8F5]">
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
            Consult with Dr. Mayura this evening
          </h2>
          <p className="text-sm text-[#585048] max-w-lg leading-relaxed">
            Appointments run Monday to Saturday from 5:30 PM to 8:30 PM. Book your slot online or send us a WhatsApp message to check availability.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 pt-2">
            <a
              href="#/book"
              className="px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors border border-[#3E492D] rounded-xl shadow-xs"
            >
              Book an appointment
            </a>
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
