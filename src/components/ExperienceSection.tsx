import React, { useEffect, useRef, useState } from 'react';
import { EXPERIENCE_CONFIG, TREATMENTS_DATA } from '../config/clinicData';
import { AppLink, useRouter } from '../utils/router';

interface ExperienceSectionProps {
  variant?: 'full' | 'compact';
  className?: string;
}

interface StatItem {
  id: string;
  targetNumber: number;
  isDecimal?: boolean;
  suffix?: string;
  displayValue: string;
  ariaLabel: string;
  label: string;
  context: string;
  linkHref?: string;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  variant = 'full',
  className = '',
}) => {
  const { navigate } = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [progress, setProgress] = useState(0);

  // Dynamic calculations from config
  const currentYear = new Date().getFullYear();
  const yearsInPractice = Math.max(1, currentYear - EXPERIENCE_CONFIG.practiceStartYear);
  const treatmentsCount = TREATMENTS_DATA.length;

  // Build the list of 4 stats
  const rawPatientsSeen = EXPERIENCE_CONFIG.patientsSeen;
  const numericPatients =
    typeof rawPatientsSeen === 'number'
      ? rawPatientsSeen
      : parseInt(String(rawPatientsSeen).replace(/[^0-9]/g, ''), 10) || 0;
  const hasPatientStat = numericPatients > 0;
  const showPlus = EXPERIENCE_CONFIG.patientsSeenIsMinimum;

  const rawStats: (StatItem | null)[] = [
    // 1. Years in practice
    {
      id: 'years',
      targetNumber: yearsInPractice,
      displayValue: `${yearsInPractice}`,
      ariaLabel: `${yearsInPractice} years in practice`,
      label: 'years in practice',
      context: 'Skin, hair and cosmetology care.',
    },
    // 2. Patients cared for (positioned between years and rating)
    hasPatientStat
      ? {
          id: 'patients',
          targetNumber: numericPatients,
          suffix: showPlus ? '+' : '',
          displayValue: `${numericPatients.toLocaleString('en-IN')}${showPlus ? '+' : ''}`,
          ariaLabel: showPlus
            ? `more than ${numericPatients.toLocaleString('en-IN')} patients cared for`
            : `${numericPatients.toLocaleString('en-IN')} patients cared for`,
          label: 'patients cared for',
          context: 'And counting. Every one starts with a consultation.',
        }
      : null,
    // 3. Google rating
    {
      id: 'rating',
      targetNumber: EXPERIENCE_CONFIG.rating,
      isDecimal: true,
      displayValue: EXPERIENCE_CONFIG.rating.toFixed(1),
      ariaLabel: `${EXPERIENCE_CONFIG.rating.toFixed(1)} rating on Google, from ${EXPERIENCE_CONFIG.reviewCount} patient reviews`,
      label: 'rating on Google',
      context: `From ${EXPERIENCE_CONFIG.reviewCount} patient reviews.`,
    },
    // 4. Conditions and treatments
    {
      id: 'concerns',
      targetNumber: treatmentsCount,
      displayValue: `${treatmentsCount}`,
      ariaLabel: `${treatmentsCount} conditions and treatments`,
      label: 'conditions and treatments',
      context: 'Listed on the treatments page.',
      linkHref: '/treatments',
    },
  ];

  const stats: StatItem[] = rawStats.filter((item): item is StatItem => item !== null);

  // Viewport detection and count-up animation
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    // Respect prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setHasAnimated(true);
      setProgress(1);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);

            // Animate progress smoothly over ~1.2s with cubic ease-out
            const duration = 1200;
            const startTime = performance.now();

            const step = (currentTime: number) => {
              const elapsed = currentTime - startTime;
              const linearProgress = Math.min(1, elapsed / duration);
              // Cubic ease-out curve
              const easedProgress = 1 - Math.pow(1 - linearProgress, 3);
              setProgress(easedProgress);

              if (linearProgress < 1) {
                requestAnimationFrame(step);
              } else {
                setProgress(1);
              }
            };

            requestAnimationFrame(step);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [hasAnimated]);

  // Formats the animated number value without suffix
  const getAnimatedNumber = (stat: StatItem): string => {
    if (progress === 1) {
      if (stat.isDecimal) {
        return stat.targetNumber.toFixed(1);
      }
      return stat.targetNumber.toLocaleString('en-IN');
    }
    if (stat.isDecimal) {
      return (progress * stat.targetNumber).toFixed(1);
    }
    const currentInt = Math.round(progress * stat.targetNumber);
    return currentInt.toLocaleString('en-IN');
  };

  const handleScrollToReviews = (e: React.MouseEvent) => {
    e.preventDefault();
    const reviewsEl = document.getElementById('reviews');
    if (reviewsEl) {
      reviewsEl.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#reviews`);
    } else {
      navigate('/#reviews');
    }
  };

  // Tick count computed dynamically from PRACTICE_START_YEAR to currentYear inclusive (one tick per year)
  const totalTicks = Math.max(1, currentYear - EXPERIENCE_CONFIG.practiceStartYear + 1);
  const tickArray = Array.from({ length: totalTicks });

  const isCompact = variant === 'compact';

  // Responsive border and padding layout:
  // - Desktop (>=1100px): grid-template-columns repeat(4, minmax(0, auto)) with justify-between and 32px (pr-8) right padding
  // - Tablet (768px-1099px): 2 by 2 grid with thin cross hairlines and 32px right padding
  // - Mobile (<768px): horizontal scroll-snap row with 32px (pr-8) right padding
  const getItemClasses = (idx: number, total: number) => {
    if (total === 4) {
      switch (idx) {
        case 0:
          return 'shrink-0 w-[75vw] sm:w-[280px] snap-start pr-8 pl-0 border-r border-[#E2DBD0] min-[768px]:w-auto min-[768px]:shrink min-[768px]:pr-8 min-[768px]:pl-0 min-[768px]:pt-0 min-[768px]:pb-8 min-[768px]:border-r min-[768px]:border-b min-[768px]:border-[#E2DBD0] min-[1100px]:pr-8 min-[1100px]:pl-0 min-[1100px]:py-0 min-[1100px]:border-b-0 min-[1100px]:border-r min-[1100px]:border-[#E2DBD0]';
        case 1:
          return 'shrink-0 w-[75vw] sm:w-[280px] snap-start pl-6 pr-8 border-r border-[#E2DBD0] min-[768px]:w-auto min-[768px]:shrink min-[768px]:pl-8 min-[768px]:pr-8 min-[768px]:pt-0 min-[768px]:pb-8 min-[768px]:border-r-0 min-[768px]:border-b min-[768px]:border-[#E2DBD0] min-[1100px]:pl-8 min-[1100px]:pr-8 min-[1100px]:py-0 min-[1100px]:border-b-0 min-[1100px]:border-r min-[1100px]:border-[#E2DBD0]';
        case 2:
          return 'shrink-0 w-[75vw] sm:w-[280px] snap-start pl-6 pr-8 border-r border-[#E2DBD0] min-[768px]:w-auto min-[768px]:shrink min-[768px]:pr-8 min-[768px]:pl-0 min-[768px]:pt-8 min-[768px]:pb-0 min-[768px]:border-r min-[768px]:border-b-0 min-[768px]:border-[#E2DBD0] min-[1100px]:pl-8 min-[1100px]:pr-8 min-[1100px]:py-0 min-[1100px]:border-b-0 min-[1100px]:border-r min-[1100px]:border-[#E2DBD0]';
        case 3:
        default:
          return 'shrink-0 w-[75vw] sm:w-[280px] snap-start pl-6 pr-8 border-r-0 min-[768px]:w-auto min-[768px]:shrink min-[768px]:pl-8 min-[768px]:pr-8 min-[768px]:pt-8 min-[768px]:pb-0 min-[768px]:border-none min-[1100px]:pl-8 min-[1100px]:pr-8 min-[1100px]:py-0 min-[1100px]:border-none';
      }
    }
    // Fallback if 3 items
    return idx === 0
      ? 'shrink-0 w-[75vw] sm:w-[280px] min-[1100px]:w-auto min-[1100px]:flex-1 snap-start py-2 pr-8 pl-0 border-r border-[#E2DBD0]'
      : idx === total - 1
      ? 'shrink-0 w-[75vw] sm:w-[280px] min-[1100px]:w-auto min-[1100px]:flex-1 snap-start py-2 pl-8 pr-8 border-r-0'
      : 'shrink-0 w-[75vw] sm:w-[280px] min-[1100px]:w-auto min-[1100px]:flex-1 snap-start py-2 px-8 border-r border-[#E2DBD0]';
  };

  return (
    <section
      ref={sectionRef}
      className={`border-y border-[#E2DBD0] bg-[#FAF8F5] ${
        isCompact ? 'py-8 sm:py-10' : 'py-16 sm:py-24'
      } ${className}`}
      aria-label="Practice experience and clinical standards"
    >
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* ========================================================
            ROW OF 4 STATS
            - >= 1100px: repeat(4, minmax(0, auto)) with justify-between
            - < 1100px down to 768px: 2 by 2 grid with thin hairline cross dividers
            - < 768px: horizontal scroll-snap row
            - 32px right padding (pr-8) ensures numbers and "+" never touch dividers
           ======================================================== */}
        <div
          className="experience-stat-grid flex overflow-x-auto min-[768px]:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 min-[768px]:mx-0 min-[768px]:px-0 min-[768px]:grid min-[768px]:grid-cols-2 min-[1100px]:grid min-[1100px]:justify-between"
          role="list"
        >
          {stats.map((stat, idx) => {
            const animatedNumber = getAnimatedNumber(stat);

            const statContent = (
              <div className="flex flex-col">
                {/* Large serif number using fluid clamp(2.25rem, 4vw, 3.5rem) and whitespace-nowrap */}
                <div
                  className="font-serif text-[#1C1815] font-normal tracking-tight tabular-nums leading-none whitespace-nowrap"
                  style={{
                    fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                    whiteSpace: 'nowrap',
                  }}
                  aria-label={stat.ariaLabel}
                >
                  {/* Accessible text always available for screen readers and search engines */}
                  <span className="sr-only">{stat.ariaLabel}</span>
                  <span aria-hidden="true" className="inline-flex items-baseline whitespace-nowrap">
                    <span className="whitespace-nowrap">{animatedNumber}</span>
                    {stat.suffix && (
                      <span
                        className={`inline-block align-top font-serif font-normal text-[#4F5D3A] transition-opacity duration-300 ${
                          progress === 1 ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{
                          fontSize: '0.6em',
                          verticalAlign: 'top',
                          marginLeft: '2px',
                          lineHeight: 1,
                        }}
                      >
                        {stat.suffix}
                      </span>
                    )}
                  </span>
                </div>

                {/* Plain-language label */}
                <div className="text-xs uppercase tracking-wider text-[#4F5D3A] font-semibold mt-3">
                  {stat.label}
                </div>

                {/* Context line in body font */}
                <div className="text-xs text-[#585048] mt-1.5 leading-relaxed font-normal">
                  {stat.context}
                </div>
              </div>
            );

            return (
              <div
                key={stat.id}
                role="listitem"
                className={getItemClasses(idx, stats.length)}
              >
                {stat.linkHref ? (
                  <AppLink
                    to={stat.linkHref}
                    className="group block transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4F5D3A]"
                    title={`View ${stat.label}`}
                  >
                    {statContent}
                    <span className="inline-block text-[11px] uppercase tracking-wider text-[#4F5D3A] mt-2 font-semibold group-hover:underline">
                      Explore treatments →
                    </span>
                  </AppLink>
                ) : (
                  statContent
                )}
              </div>
            );
          })}
        </div>

        {/* Full variant components: Ruler, 3 Statements, Pull Quote, Closing Row */}
        {!isCompact && (
          <div className="mt-14 sm:mt-18 space-y-12 sm:space-y-16">
            {/* ========================================================
                RULER: 1 TICK PER YEAR FROM 2002 TO CURRENT YEAR INCLUSIVE
                Draws left to right. Every 5th tick taller.
                Labels in body font, 13px, 70% opacity for WCAG AA contrast.
               ======================================================== */}
            <div className="pt-2">
              <div
                className="w-full relative transition-[clip-path] duration-1000 ease-out"
                style={{
                  clipPath: hasAnimated ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
                }}
                aria-hidden="true"
              >
                {/* Baseline ruler line */}
                <div className="w-full h-px bg-[#4F5D3A]/60" />

                {/* Dynamic ticks positioned across the full width, one per year inclusive */}
                <div className="relative w-full h-4 flex justify-between">
                  {tickArray.map((_, i) => {
                    const isFifth = i % 5 === 0;
                    return (
                      <div
                        key={i}
                        className={`w-px bg-[#4F5D3A] ${
                          isFifth ? 'h-3.5 bg-[#4F5D3A]' : 'h-2 bg-[#4F5D3A]/60'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Ruler labels in body font, 13px, identical 70% body text color without blue tint */}
              <div className="flex justify-between items-center text-[13px] mt-2 font-normal select-none pointer-events-none">
                <span
                  data-ruler-year="start"
                  className="text-[#1C1815]/70"
                  style={{
                    color: 'rgba(28, 24, 21, 0.7)',
                    WebkitTextFillColor: 'rgba(28, 24, 21, 0.7)',
                    textDecoration: 'none',
                  }}
                >
                  {EXPERIENCE_CONFIG.practiceStartYear}
                </span>
                <span
                  data-ruler-year="end"
                  className="text-[#1C1815]/70"
                  style={{
                    color: 'rgba(28, 24, 21, 0.7)',
                    WebkitTextFillColor: 'rgba(28, 24, 21, 0.7)',
                    textDecoration: 'none',
                  }}
                >
                  Today
                </span>
              </div>
            </div>

            {/* ========================================================
                ROW OF 3 STATEMENTS WITH 01, 02, 03 AND HAIRLINE DIVIDERS
                No boxes, flat editorial style.
               ======================================================== */}
            <div className="pt-4 border-t border-[#E2DBD0]">
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2DBD0]">
                {EXPERIENCE_CONFIG.statements.map((stmt, idx) => (
                  <div
                    key={stmt.number}
                    className={`py-4 md:py-0 ${
                      idx === 0
                        ? 'md:pr-8 md:pl-0'
                        : idx === EXPERIENCE_CONFIG.statements.length - 1
                        ? 'md:pl-8 md:pr-0'
                        : 'md:px-8'
                    } flex items-start gap-4`}
                  >
                    <span className="font-mono text-xs text-[#4F5D3A] font-semibold pt-0.5 shrink-0">
                      {stmt.number}
                    </span>
                    <p className="text-sm text-[#1C1815] leading-relaxed font-normal">
                      {stmt.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ========================================================
                PULL QUOTE IN SERIF ACCENT WITH REVIEWER NAME & LINK
               ======================================================== */}
            <div className="pt-6 border-t border-[#E2DBD0] flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
              <div className="max-w-2xl">
                <blockquote className="font-serif text-xl sm:text-2xl text-[#4F5D3A] italic leading-snug">
                  "{EXPERIENCE_CONFIG.pullQuote.quote}"
                </blockquote>
                <div className="mt-2 flex items-center gap-2 text-xs text-[#585048]">
                  <span className="font-medium text-[#1C1815]">
                    {EXPERIENCE_CONFIG.pullQuote.author}
                  </span>
                  <span className="text-[#84796F]">·</span>
                  <span className="text-[#84796F]">Verified patient review</span>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleScrollToReviews}
                  className="text-xs uppercase tracking-wider font-semibold text-[#585048] hover:text-[#4F5D3A] underline underline-offset-4 decoration-[#84796F]/40 hover:decoration-[#4F5D3A] transition-colors cursor-pointer"
                >
                  Read patient reviews →
                </button>
              </div>
            </div>

            {/* ========================================================
                QUIET CLOSING ROW: PRIMARY CTA BUTTON & CALL LINK
               ======================================================== */}
            <div className="pt-6 border-t border-[#E2DBD0] flex flex-wrap items-center gap-6">
              <AppLink
                to="/book"
                className="px-6 py-3 text-xs uppercase tracking-wider font-semibold text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors rounded-xl shadow-xs"
              >
                Book a consultation →
              </AppLink>
              <a
                href={`tel:${EXPERIENCE_CONFIG.contactPhone.tel}`}
                className="text-xs uppercase tracking-wider font-semibold text-[#585048] hover:text-[#4F5D3A] transition-colors underline underline-offset-4 decoration-[#84796F]/40 hover:decoration-[#4F5D3A]"
              >
                {EXPERIENCE_CONFIG.contactPhone.display}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
