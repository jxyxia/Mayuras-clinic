import React, { useRef } from 'react';
import { CLINIC_CONFIG, REVIEWS_DATA, HOW_A_VISIT_WORKS } from '../config/clinicData';
import { DermoscopyMagnifier } from '../components/DermoscopyMagnifier';
import { HairStrandScroll } from '../components/HairStrandScroll';
import { DoctorPlaceholder } from '../components/DoctorPlaceholder';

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
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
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

              <p className="text-base sm:text-lg text-[#585048] leading-relaxed max-w-xl font-normal">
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
              <div className="pt-6 border-t border-[#E2DBD0] w-full grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-[#84796F] block">Evening Hours</span>
                  <span className="font-medium text-[#1C1815]">5:30 PM to 8:30 PM</span>
                </div>
                <div>
                  <span className="text-[#84796F] block">In-House Lab</span>
                  <span className="font-medium text-[#1C1815]">Blood and Skin Tests</span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="text-[#84796F] block">Google Rating</span>
                  <span className="font-medium text-[#1C1815]">4.9 ★ (16 reviews)</span>
                </div>
              </div>
            </div>

            {/* Right Column: Magnifier Visual */}
            <div className="lg:col-span-6">
              <DermoscopyMagnifier />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          MEET DR. MAYURA SECTION
         ======================================================== */}
      <section className="py-20 sm:py-28 border-b border-[#E2DBD0] bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: 4:5 Doctor Portrait Placeholder */}
            <div className="md:col-span-5">
              <DoctorPlaceholder
                label="Dr. Mayura"
                sublabel="Cosmetologist and Trichologist"
                aspectRatio="4:5"
              />
            </div>

            {/* Right: Intro */}
            <div className="md:col-span-7 flex flex-col gap-6">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1815] font-normal">
                  Meet {CLINIC_CONFIG.doctorName}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#585048]">
                  <span className="font-medium">{CLINIC_CONFIG.doctorTitle}</span>
                  <span className="text-[#84796F]">·</span>
                  <span className="font-mono text-xs text-[#84796F]">{CLINIC_CONFIG.doctorQualifications}</span>
                </div>
              </div>

              <div className="space-y-4 text-base text-[#585048] leading-relaxed">
                {CLINIC_CONFIG.doctorIntroParagraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <a
                  href="#/book"
                  className="text-xs uppercase tracking-wider font-semibold text-[#1C1815] border-b border-[#1C1815] pb-1 hover:text-[#4F5D3A] hover:border-[#4F5D3A] transition-colors"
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          WHAT WE LOOK AFTER (NUMBERED LIST)
         ======================================================== */}
      <section className="py-20 sm:py-28 border-b border-[#E2DBD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-xl mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1815] font-normal">
              What we look after
            </h2>
            <p className="text-sm text-[#585048] mt-3">
              We divide our care into three main areas, supported by close examination and in-house testing.
            </p>
          </div>

          <div className="divide-y divide-[#E2DBD0] border-t border-b border-[#E2DBD0]">
            {/* 01 SKIN */}
            <div className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline group hover:bg-[#FAF8F5]/60 transition-colors px-2">
              <div className="md:col-span-2">
                <span className="font-mono text-xs text-[#84796F]">01</span>
                <h3 className="font-serif text-2xl text-[#1C1815] mt-1 group-hover:text-[#4F5D3A] transition-colors">
                  Skin treatments
                </h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm text-[#585048] leading-relaxed">
                  Care for acne, acne marks, acne scars, melasma, dark circles, wrinkles, skin brightening, peels, microdermabrasion, Korean glass skin, microblading, microneedling, vampire facial, HIFU, and medical laser treatments (IPL, Carbonpeel, MNRF, Tattoo removal).
                </p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <a
                  href="#/treatments?category=skin"
                  className="text-xs uppercase tracking-wider font-semibold text-[#4F5D3A] hover:underline"
                >
                  View 21 skin treatments →
                </a>
              </div>
            </div>

            {/* 02 HAIR */}
            <div className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline group hover:bg-[#FAF8F5]/60 transition-colors px-2">
              <div className="md:col-span-2">
                <span className="font-mono text-xs text-[#84796F]">02</span>
                <h3 className="font-serif text-2xl text-[#1C1815] mt-1 group-hover:text-[#4F5D3A] transition-colors">
                  Hair and scalp
                </h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm text-[#585048] leading-relaxed">
                  Focused care for excess hairfall, dandruff, alopecia areata, clinic-prepared PRP therapy, GFC (Growth Factor Concentrate), meso hair therapy, and hair transplant consultations.
                </p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <a
                  href="#/treatments?category=hair"
                  className="text-xs uppercase tracking-wider font-semibold text-[#4F5D3A] hover:underline"
                >
                  View 7 hair therapies →
                </a>
              </div>
            </div>

            {/* 03 IN-HOUSE PATHOLOGY */}
            <div className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline group hover:bg-[#FAF8F5]/60 transition-colors px-2">
              <div className="md:col-span-2">
                <span className="font-mono text-xs text-[#84796F]">03</span>
                <h3 className="font-serif text-2xl text-[#1C1815] mt-1 group-hover:text-[#4F5D3A] transition-colors">
                  In-house diagnostics
                </h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm text-[#585048] leading-relaxed">
                  Hair fall blood panels (ferritin, vitamins, thyroid), hormonal and PCOS testing, blood sugar, allergy screens, and skin scrapings collected during your visit.
                </p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <a
                  href="#/lab"
                  className="text-xs uppercase tracking-wider font-semibold text-[#4F5D3A] hover:underline"
                >
                  View lab panels →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          IN-HOUSE PATHOLOGY LAB BANNER (Reduced box-in-box)
         ======================================================== */}
      <section className="py-16 sm:py-20 border-b border-[#E2DBD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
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
