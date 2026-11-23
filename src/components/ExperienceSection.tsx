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
  const rulerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [progress, setProgress] = useState(0);
  const [rulerWidth, setRulerWidth] = useState(0);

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

  // Measure ruler width so ticks stay legible (if gap < 8px on narrow screens, show every 2nd tick)
  useEffect(() => {
    const el = rulerRef.current;
    if (!el) return;

    const updateWidth = () => {
      setRulerWidth(el.clientWidth);
    };

    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(el);
      return () => ro.disconnect();
    }

    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [variant]);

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
  const tickGapPx = totalTicks > 1 && rulerWidth > 0 ? (rulerWidth - totalTicks) / (totalTicks - 1) : 999;
  const tickStep = rulerWidth > 0 && tickGapPx < 8 ? 2 : 1;
  const visibleTickIndices: number[] = [];
  for (let i = 0; i < totalTicks; i += 1) {
    if (i % tickStep === 0 || i === totalTicks - 1) {
      visibleTickIndices.push(i);
    }
  }

  const isCompact = variant === 'compact';

  // Responsive border and padding layout:
  // - Mobile (<640px): 2 by 2 grid, 20px padding on hairline side, 24px vertical spacing across horizontal hairline
  // - Tablet (640px-1023px): 2 by 2 grid with thin cross hairlines and 32px padding
  // - Desktop (>=1024px): 4 columns with justify-between and 32px padding
  const getItemClasses = (idx: number, total: number) => {
    if (total === 4) {
      switch (idx) {
        case 0:
          return 'min-w-0 pr-5 pl-0 pt-0 pb-6 border-r border-b border-[var(--line-deep)] sm:pr-8 sm:pl-0 sm:pt-0 sm:pb-8 lg:pr-8 lg:pl-0 lg:py-0 lg:border-b-0 lg:border-r';
        case 1:
          return 'min-w-0 pl-5 pr-0 pt-0 pb-6 border-r-0 border-b border-[var(--line-deep)] sm:pl-8 sm:pr-8 sm:pt-0 sm:pb-8 lg:pl-8 lg:pr-8 lg:py-0 lg:border-b-0 lg:border-r';
        case 2:
          return 'min-w-0 pr-5 pl-0 pt-6 pb-0 border-r border-b-0 border-[var(--line-deep)] sm:pr-8 sm:pl-0 sm:pt-8 sm:pb-0 lg:pl-8 lg:pr-8 lg:py-0 lg:border-b-0 lg:border-r';
        case 3:
        default:
          return 'min-w-0 pl-5 pr-0 pt-6 pb-0 border-none sm:pl-8 sm:pr-8 sm:pt-8 sm:pb-0 lg:pl-8 lg:pr-8 lg:py-0 lg:border-none';
      }
    }
    // Fallback if 3 items
    return idx === 0
      ? 'min-w-0 pr-5 pl-0 py-4 border-b sm:border-b-0 sm:border-r border-[var(--line-deep)] lg:flex-1 lg:py-2 lg:pr-8 lg:pl-0'
      : idx === total - 1
      ? 'min-w-0 pl-0 sm:pl-8 py-4 lg:flex-1 lg:py-2 lg:pl-8 lg:pr-8 border-none'
      : 'min-w-0 sm:px-8 py-4 border-b sm:border-b-0 sm:border-r border-[var(--line-deep)] lg:flex-1 lg:py-2 lg:px-8';
  };

  return (
    <section
      ref={sectionRef}
      data-reveal="fade"
      data-revealed={hasAnimated ? 'true' : 'false'}
      className={`band-deep overflow-x-clip border-y border-[var(--line-deep)] bg-[var(--bg-deep)] text-[var(--on-deep)] ${
        isCompact ? 'py-10 sm:py-10' : 'py-14 sm:py-24'
      } ${className}`}
      aria-label="Practice experience and clinical standards"
    >
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 xl:px-10">
        {/* ========================================================
            ROW OF 4 STATS
            - < 640px: 2 by 2 grid with cross hairlines & 20px hairline padding
            - 640px to 1023px: 2 by 2 grid with larger numbers & 32px padding
            - >= 1024px: 4 columns with justify-between
           ======================================================== */}
        <div
          className="experience-stat-grid grid grid-cols-2 lg:justify-between"
          role="list"
        >
          {stats.map((stat, idx) => {
            const animatedNumber = getAnimatedNumber(stat);

            const statContent = (
              <div className="flex flex-col min-w-0">
                {/* Large serif number using responsive clamp and whitespace-nowrap */}
                <div
                  className="experience-stat-number font-serif text-[var(--on-deep)] font-normal tracking-tight tabular-nums leading-none whitespace-nowrap"
                  aria-label={stat.ariaLabel}
                >
                  {/* Accessible text always available for screen readers and search engines */}
                  <span className="sr-only">{stat.ariaLabel}</span>
                  <span aria-hidden="true" className="inline-flex items-start whitespace-nowrap">
                    <span className="whitespace-nowrap">{animatedNumber}</span>
                    {stat.suffix && (
                      <span
                        className={`experience-stat-suffix inline-block font-serif font-normal text-[var(--detail)] transition-opacity duration-300 ${
                          progress === 1 ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        {stat.suffix}
                      </span>
                    )}
                  </span>
                </div>

                {/* Plain-language label */}
                <div
                  className="text-xs uppercase tracking-[0.06em] sm:tracking-wider text-[var(--on-deep-soft)] font-semibold mt-3 leading-snug"
                  data-reveal="up"
                  data-revealed={hasAnimated ? 'true' : 'false'}
                  style={
                    {
                      '--reveal-delay': `${160 + idx * 70}ms`,
                    } as React.CSSProperties
                  }
                >
                  {stat.label}
                </div>

                {/* Context line in body font */}
                <div
                  className="text-[13px] leading-[1.45] max-sm:line-clamp-2 sm:text-xs sm:leading-relaxed text-[var(--on-deep-soft)] mt-1.5 font-normal"
                  data-reveal="up"
                  data-revealed={hasAnimated ? 'true' : 'false'}
                  style={
                    {
                      '--reveal-delay': `${230 + idx * 70}ms`,
                    } as React.CSSProperties
                  }
                >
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
                    className="motion-btn group block min-w-0 transition-opacity hover:opacity-85"
                    title={`View ${stat.label}`}
                  >
                    {statContent}
                    <span className="inline-flex items-center min-h-[44px] sm:min-h-0 mt-1 sm:mt-2">
                      <span className="motion-link inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-[var(--on-deep)] font-semibold underline decoration-[var(--on-deep)] decoration-1 underline-offset-4">
                        <span>Explore treatments</span>
                        <span className="btn-arrow">→</span>
                      </span>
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
          <div className="mt-8 sm:mt-18 space-y-8 sm:space-y-16">
            {/* ========================================================
                RULER: 1 TICK PER YEAR FROM 2002 TO CURRENT YEAR INCLUSIVE
                Draws left to right. Every 5th tick taller (14px vs 8px).
                Falls back to every 2nd tick only if gap < 8px on ultra-narrow viewports.
               ======================================================== */}
            <div className="pt-0 sm:pt-2 min-w-0">
              <div
                ref={rulerRef}
                className="w-full relative transition-[clip-path] duration-1000 ease-out"
                style={{
                  clipPath: hasAnimated ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
                }}
                aria-hidden="true"
              >
                {/* Baseline ruler line */}
                <div className="w-full h-px bg-[var(--line-deep)]" />

                {/* Dynamic ticks positioned evenly across the full width */}
                <div className="relative w-full h-4 flex justify-between">
                  {visibleTickIndices.map((yearIdx, renderIdx) => {
                    const isFifth = yearIdx % 5 === 0;
                    return (
                      <div
                        key={yearIdx}
                        className={`w-px shrink-0 bg-[var(--detail)] origin-top transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isFifth ? 'h-[14px]' : 'h-[8px]'
                        }`}
                        style={{
                          opacity: hasAnimated ? (isFifth ? 1 : 0.65) : 0,
                          transform: hasAnimated ? 'scaleY(1)' : 'scaleY(0)',
                          transitionDelay: hasAnimated ? `${renderIdx * 12}ms` : '0ms',
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Ruler labels in body font, 13px, directly under first and last tick */}
              <div className="flex justify-between items-center text-[13px] mt-2 font-normal select-none pointer-events-none">
                <span
                  data-ruler-year="start"
                  className="text-[var(--on-deep-soft)]"
                >
                  {EXPERIENCE_CONFIG.practiceStartYear}
                </span>
                <span
                  data-ruler-year="end"
                  className="text-[var(--on-deep-soft)]"
                >
                  Today
                </span>
              </div>
            </div>

            {/* ========================================================
                ROW OF 3 STATEMENTS WITH 01, 02, 03 AND HAIRLINE DIVIDERS
                No boxes, flat editorial style.
                Mobile (<640px): fixed 28px number column, 16px row padding, 1.5 line-height.
               ======================================================== */}
            <div className="pt-4 border-t border-[var(--line-deep)] min-w-0">
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--line-deep)]">
                {EXPERIENCE_CONFIG.statements.map((stmt, idx) => (
                  <div
                    key={stmt.number}
                    data-reveal="up"
                    data-revealed={hasAnimated ? 'true' : 'false'}
                    style={
                      {
                        '--reveal-delay': `${220 + idx * 90}ms`,
                      } as React.CSSProperties
                    }
                    className={`min-w-0 grid grid-cols-[28px_minmax(0,1fr)] gap-3 sm:flex sm:items-start sm:gap-4 items-start ${
                      idx === 0
                        ? 'pt-0 pb-4 sm:py-4 md:py-0 md:pr-8 md:pl-0'
                        : idx === EXPERIENCE_CONFIG.statements.length - 1
                        ? 'pt-4 pb-0 sm:py-4 md:py-0 md:pl-8 md:pr-0'
                        : 'py-4 md:py-0 md:px-8'
                    }`}
                  >
                    <div className="shrink-0 pt-0.5 min-w-0">
                      <span className="font-mono text-xs text-[var(--detail)] font-semibold block">
                        {stmt.number}
                      </span>
                      <span className="block w-6 sm:w-10 h-px bg-[var(--detail)] mt-1" aria-hidden="true" />
                    </div>
                    <p className="min-w-0 text-sm text-[var(--on-deep)] leading-[1.5] sm:leading-relaxed font-normal">
                      {stmt.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ========================================================
                PULL QUOTE IN SERIF WITH REVIEWER NAME & LINK
                Mobile (<640px): 22px italic serif, attribution below, 44px tap link.
               ======================================================== */}
            <div
              data-reveal="up"
              data-revealed={hasAnimated ? 'true' : 'false'}
              style={{ '--reveal-delay': '340ms' } as React.CSSProperties}
              className="pt-6 border-t border-[var(--line-deep)] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-4 min-w-0"
            >
              <div className="max-w-2xl min-w-0">
                <blockquote className="font-serif text-[22px] sm:text-2xl text-[var(--on-deep)] italic leading-snug">
                  "{EXPERIENCE_CONFIG.pullQuote.quote}"
                </blockquote>
                <div className="mt-2.5 sm:mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--on-deep-soft)]">
                  <span className="font-medium text-[var(--on-deep)]">
                    {EXPERIENCE_CONFIG.pullQuote.author}
                  </span>
                  <span className="text-[var(--on-deep-soft)]">·</span>
                  <span className="text-[var(--on-deep-soft)]">Verified patient review</span>
                </div>
              </div>

              <div className="min-w-0">
                <button
                  type="button"
                  onClick={handleScrollToReviews}
                  className="min-h-[44px] sm:min-h-0 inline-flex items-center cursor-pointer text-left"
                >
                  <span className="motion-link motion-btn text-xs uppercase tracking-wider font-semibold text-[var(--on-deep)] hover:text-[var(--on-deep-soft)] underline underline-offset-4 decoration-[var(--on-deep)] decoration-1 transition-colors inline-flex items-center gap-1">
                    <span>Read patient reviews</span>
                    <span className="btn-arrow">→</span>
                  </span>
                </button>
              </div>
            </div>

            {/* ========================================================
                QUIET CLOSING ROW: PRIMARY CTA BUTTON & CALL LINK
                Mobile (<640px): full-width 48px button + centred 44px call link below.
               ======================================================== */}
            <div className="pt-6 border-t border-[var(--line-deep)] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 sm:gap-6 min-w-0">
              <AppLink
                to="/book"
                className="motion-btn w-full sm:w-auto min-h-[48px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-6 py-3 text-xs uppercase tracking-wider font-semibold bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--bg-alt)] border border-[var(--bg)] transition-colors rounded-xl"
              >
                <span>Book a consultation</span>
                <span className="btn-arrow">→</span>
              </AppLink>
              <a
                href={`tel:${EXPERIENCE_CONFIG.contactPhone.tel}`}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center text-center"
              >
                <span className="motion-link text-xs uppercase tracking-wider font-semibold text-[var(--on-deep)] hover:text-[var(--on-deep-soft)] transition-colors underline underline-offset-4 decoration-[var(--on-deep)] decoration-1">
                  {EXPERIENCE_CONFIG.contactPhone.display}
                </span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
