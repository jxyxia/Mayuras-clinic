import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { CLINIC_CONFIG, CLINIC_HOURS_SUMMARY_LINES } from '../config/clinicData';
import { AppLink } from '../utils/router';
import { Reveal, RevealLines } from '../components/Reveal';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { responsiveImage } from '../utils/images';

/** Single photo cards are at most 672px wide */
const CARD_SIZES = '(min-width: 720px) 672px, 92vw';

export interface PatientResultPhoto {
  id: string;
  stage: 'Before Treatment' | 'After Treatment' | 'Before & After';
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Shown with the photo, e.g. when the file supplied was processed in some way */
  note?: string;
}

export type PatientResultCase =
  | {
      kind: 'pair';
      id: string;
      number: string;
      title: string;
      category: string;
      summary: string;
      visible: boolean;
      consent: boolean;
      before: PatientResultPhoto;
      after?: PatientResultPhoto;
    }
  | {
      kind: 'composite';
      id: string;
      number: string;
      title: string;
      category: string;
      summary: string;
      visible: boolean;
      consent: boolean;
      composite: PatientResultPhoto;
    };

/**
 * Genuine patient progress photographs. Any photo that was processed carries a `note`.
 * The page shows resized copies (scripts/optimize-images.py), never cropped, retouched or
 * filtered; the full-size viewer opens the file named here.
 * Cases are rendered ONLY when both `visible` and `consent` are explicitly true.
 */
export const PATIENT_RESULT_CASES: PatientResultCase[] = [
  {
    kind: 'pair',
    id: 'patient-case-01',
    number: '01',
    title: 'Patient Case 01',
    category: 'Facial Skin Care',
    summary:
      'Documented before-and-after facial skin progress following personalized in-clinic treatment under Dr. Mayura.',
    visible: true,
    consent: true,
    before: {
      id: 'case-01-before',
      stage: 'Before Treatment',
      src: '/assets/aistudio/Generate_again_in_4_3_15b00609_2K_4e5bee81.jpg',
      alt: 'Patient Case 01 before treatment showing active facial breakouts and uneven skin texture',
      width: 2400,
      height: 1792,
      // The file is tagged "Made with Google AI". Remove this if the original photo replaces it.
      note: 'The before photo was enlarged using AI. The patient and condition are real.',
    },
    after: {
      id: 'case-01-after',
      stage: 'After Treatment',
      src: '/assets/aistudio/Screenshot_2026-11-19_220224_12cf2678.webp',
      alt: 'Patient Case 01 after treatment showing visibly clearer facial skin and calmer complexion',
      width: 933,
      height: 935,
    },
  },
  {
    kind: 'pair',
    id: 'patient-case-02',
    number: '02',
    title: 'Patient Case 02',
    category: 'Facial Skin Care',
    summary:
      'Documented before-and-after facial skin progress showing improved clarity and more even skin tone following clinical care.',
    visible: true,
    consent: true,
    before: {
      id: 'case-02-before',
      stage: 'Before Treatment',
      src: '/assets/aistudio/Screenshot_2026-11-19_220054_64bf2468.webp',
      alt: 'Patient Case 02 before treatment showing blemishes and uneven facial skin tone',
      width: 935,
      height: 936,
    },
    after: {
      id: 'case-02-after',
      stage: 'After Treatment',
      src: '/assets/aistudio/Screenshot_2026-11-19_220103_855eebef.webp',
      alt: 'Patient Case 02 after treatment showing smoother texture and visibly clearer facial skin',
      width: 919,
      height: 935,
    },
  },
  {
    kind: 'composite',
    id: 'patient-case-03',
    number: '03',
    title: 'Patient Case 03',
    category: 'Facial Skin Care',
    summary:
      'Side-by-side clinical comparison showing visible reduction in facial blemishes and post-breakout pigmentation.',
    visible: true,
    consent: true,
    composite: {
      id: 'case-03-comparison',
      stage: 'Before & After',
      src: '/assets/aistudio/WhatsApp_Image_2026-11-01_at_4.27.01_PM_cef86da0.jpeg',
      alt: 'Patient Case 03 side-by-side before and after treatment comparison showing noticeably clearer forehead, cheeks, and chin',
      width: 1440,
      height: 1440,
    },
  },
  {
    kind: 'composite',
    id: 'patient-case-04',
    number: '04',
    title: 'Patient Case 04',
    category: 'Facial Skin Care',
    summary:
      'Side-by-side clinical comparison showing calmer skin texture and more uniform facial tone after treatment.',
    visible: true,
    consent: true,
    composite: {
      id: 'case-04-comparison',
      stage: 'Before & After',
      src: '/assets/aistudio/WhatsApp_Image_2026-11-01_at_4.27.01_PM__1__721a1c86.jpeg',
      alt: 'Patient Case 04 side-by-side before and after treatment comparison showing reduced facial pigmentation and brighter, more even skin tone',
      width: 1440,
      height: 1440,
    },
  },
  {
    kind: 'composite',
    id: 'patient-case-05',
    number: '05',
    title: 'Patient Case 05',
    category: 'Skin & Hair Care',
    summary:
      'Side-by-side clinical comparison documenting patient progress following individualized care at the clinic.',
    visible: true,
    consent: true,
    composite: {
      id: 'case-05-comparison',
      stage: 'Before & After',
      src: '/assets/aistudio/WhatsApp_Image_2026-11-01_at_4.27.02_PM_15559f50.jpeg',
      alt: 'Patient Case 05 side-by-side before and after treatment comparison documenting visible clinical improvement',
      width: 1440,
      height: 1440,
    },
  },
];

// Consent gating: cases stay hidden unless BOTH visible and consent are true
const CONSENTED_CASES = PATIENT_RESULT_CASES.filter((c) => c.visible && c.consent);

interface LightboxPhotoItem extends PatientResultPhoto {
  caseNumber: string;
  caseTitle: string;
}

const ALL_LIGHTBOX_PHOTOS: LightboxPhotoItem[] = CONSENTED_CASES.flatMap((patientCase) => {
  if (patientCase.kind === 'composite') {
    return [
      {
        ...patientCase.composite,
        caseNumber: patientCase.number,
        caseTitle: patientCase.title,
      },
    ];
  }

  const photos: LightboxPhotoItem[] = [
    {
      ...patientCase.before,
      caseNumber: patientCase.number,
      caseTitle: patientCase.title,
    },
  ];
  if (patientCase.after) {
    photos.push({
      ...patientCase.after,
      caseNumber: patientCase.number,
      caseTitle: patientCase.title,
    });
  }
  return photos;
});

interface ResultPhotoCardProps {
  photo: PatientResultPhoto;
  eager?: boolean;
  aspectClass?: string;
  onInspect: (photoId: string, event: React.MouseEvent<HTMLElement>) => void;
}

const ResultPhotoCard: React.FC<ResultPhotoCardProps> = ({
  photo,
  eager = false,
  aspectClass = 'aspect-[4/3]',
  onInspect,
}) => {
  const [hasError, setHasError] = useState(false);
  const isHighlightedStage = photo.stage === 'After Treatment' || photo.stage === 'Before & After';

  return (
    <figure className="flex flex-col gap-3">
      {/* Unboxed editorial stage label row */}
      <div className="flex items-baseline justify-between gap-4 pb-2 border-b border-[var(--line)]">
        <figcaption
          className={`text-xs uppercase tracking-widest font-semibold ${
            isHighlightedStage ? 'text-[var(--accent)]' : 'text-[var(--ink-soft)]'
          }`}
        >
          {photo.stage}
        </figcaption>
        <button
          type="button"
          onClick={(e) => onInspect(photo.id, e)}
          className="motion-link text-xs text-[var(--ink-soft)] hover:text-[var(--accent)] underline decoration-[var(--line)] hover:decoration-[var(--accent)] decoration-1 underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          View full size
        </button>
      </div>

      {/* Uncropped, distortion-free image frame using object-contain (wipes in from left) */}
      <Reveal variant="image" immediate={eager}>
        <div
          role="button"
          tabIndex={0}
          onClick={(e) => onInspect(photo.id, e)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onInspect(photo.id, e as unknown as React.MouseEvent<HTMLElement>);
            }
          }}
          aria-label={`Inspect ${photo.stage} photograph in full size`}
          className={`relative w-full ${aspectClass} bg-[var(--bg)] border border-[var(--line-soft)] rounded-2xl overflow-hidden flex items-center justify-center cursor-pointer transition-colors hover:border-[var(--accent)]`}
        >
          {!hasError ? (
            <img
              {...responsiveImage(photo.src, CARD_SIZES)}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[var(--bg-alt)]">
              <span className="font-serif text-lg text-[var(--ink)]">{photo.stage}</span>
              <span className="text-xs text-[var(--ink-soft)] mt-1">
                Photograph unavailable right now
              </span>
            </div>
          )}
        </div>
      </Reveal>
    </figure>
  );
};

export const PatientResultsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev' | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const triggerElementRef = useRef<HTMLElement | null>(null);
  const lightboxModalRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(CONSENTED_CASES.map((c) => c.category)));
    return [
      { id: 'all', label: `All Cases (${CONSENTED_CASES.length})` },
      ...unique.map((cat) => ({
        id: cat,
        label: `${cat} (${CONSENTED_CASES.filter((c) => c.category === cat).length})`,
      })),
    ];
  }, []);

  const visibleCases = useMemo(() => {
    if (activeCategory === 'all') return CONSENTED_CASES;
    return CONSENTED_CASES.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const openLightbox = (photoId: string, event: React.MouseEvent<HTMLElement>) => {
    const idx = ALL_LIGHTBOX_PHOTOS.findIndex((p) => p.id === photoId);
    if (idx === -1) return;
    triggerElementRef.current = event.currentTarget;
    setSlideDirection(null);
    setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setSlideDirection(null);
    if (triggerElementRef.current) {
      triggerElementRef.current.focus();
    }
  }, []);

  const showNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setSlideDirection('next');
    setLightboxIndex((prev) => (prev! + 1) % ALL_LIGHTBOX_PHOTOS.length);
  }, [lightboxIndex]);

  const showPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setSlideDirection('prev');
    setLightboxIndex((prev) => (prev! === 0 ? ALL_LIGHTBOX_PHOTOS.length - 1 : prev! - 1));
  }, [lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    if (closeButtonRef.current) {
      closeButtonRef.current.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
      } else if (e.key === 'Tab') {
        if (!lightboxModalRef.current) return;
        const focusableElements = lightboxModalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;
        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        showNext();
      } else {
        showPrev();
      }
    }
    setTouchStartX(null);
  };

  const activePhoto = lightboxIndex !== null ? ALL_LIGHTBOX_PHOTOS[lightboxIndex] : null;

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* ========================================================
          A. PAGE INTRODUCTION (--bg)
         ======================================================== */}
      <section className="py-12 sm:py-16 md:py-20 bg-[var(--bg)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="max-w-3xl">
            <Reveal variant="fade" delay={0} immediate>
              <div className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold mb-3">
                Patient Results
              </div>
            </Reveal>

            <RevealLines
              as="h1"
              immediate
              baseDelay={40}
              lineDelay={90}
              className="font-serif text-4xl sm:text-5xl text-[var(--ink)] font-normal tracking-tight leading-[1.12] [text-wrap:balance]"
              lines={[
                'Real Results.',
                <span key="confidence" className="italic text-[var(--accent)]">
                  Real Confidence.
                </span>,
              ]}
            />

            <Reveal variant="up" delay={140} immediate>
              <p className="text-base sm:text-lg text-[var(--ink-soft)] mt-5 leading-relaxed font-normal max-w-2xl">
                Explore genuine before-and-after photographs from patient treatment journeys at Mayura&apos;s Skin &amp; Hair Clinic. Every treatment plan begins with a personal examination by Dr. Mayura to address the underlying cause calmly and methodically.
              </p>
            </Reveal>

            {/* Quiet unboxed editorial metadata — fades in 150ms after heading */}
            <Reveal variant="fade" delay={260} immediate>
              <div className="mt-6 pt-5 border-t border-[var(--line)] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[var(--ink-soft)]">
                <span>Real patient photographs</span>
                <span aria-hidden="true">·</span>
                <span>Shared with patient consent</span>
                <span aria-hidden="true">·</span>
                <span>Original aspect ratios preserved</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========================================================
          B. PATIENT BEFORE & AFTER GALLERY (--bg-alt)
         ======================================================== */}
      <section className="py-16 sm:py-20 md:py-24 bg-[var(--bg-alt)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Category Filter Tabs */}
          {categories.length > 2 && (
            <Reveal variant="up" immediate className="mb-10 pb-4 border-b border-[var(--line)]">
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`motion-btn px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-all border rounded-xl cursor-pointer ${
                        isActive
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                          : 'bg-[var(--field)] text-[var(--ink-soft)] border-[var(--line)] hover:bg-[var(--bg)]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          )}

          {/* Cases List with 250ms crossfade & stable min-height */}
          <div key={activeCategory} className="space-y-10 sm:space-y-12 min-h-[420px] motion-crossfade-250">
            {visibleCases.length === 0 ? (
              <Reveal variant="up" immediate>
                <div className="py-16 text-center surface-card rounded-2xl p-8">
                  <p className="font-serif text-xl text-[var(--ink)]">
                    No documented cases are currently shown in this category.
                  </p>
                  <p className="text-xs text-[var(--ink-soft)] mt-2">
                    Patient cases are shared only with explicit written consent.
                  </p>
                  {activeCategory !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setActiveCategory('all')}
                      className="motion-btn mt-4 px-4 py-2 text-xs uppercase tracking-wider text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] btn-sheen font-semibold rounded-xl transition-colors cursor-pointer"
                    >
                      Show all cases
                    </button>
                  )}
                </div>
              </Reveal>
            ) : (
              visibleCases.map((patientCase, caseIdx) => (
                <article
                  key={patientCase.id}
                  style={
                    {
                      '--row-delay': `${Math.min(caseIdx, 7) * 80}ms`,
                    } as React.CSSProperties
                  }
                  className="motion-row-enter surface-card rounded-2xl p-6 sm:p-8 lg:p-10"
                >
                  {/* Case Header: index fades in first, text fields slide in staggered 70ms apart */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[var(--line)]">
                    <div className="flex items-start gap-4 sm:gap-6">
                      <Reveal variant="fade" delay={0} className="pt-1 shrink-0">
                        <span className="font-mono text-xs text-[var(--accent)] font-semibold block tabular-nums">
                          {patientCase.number}
                        </span>
                        <span
                          className="block w-10 h-px bg-[var(--detail)] mt-1"
                          aria-hidden="true"
                        />
                      </Reveal>
                      <div>
                        <Reveal variant="right" delay={70}>
                          <h2 className="font-serif text-2xl sm:text-3xl text-[var(--ink)] font-normal tracking-tight">
                            {patientCase.title}
                          </h2>
                        </Reveal>
                        <Reveal variant="right" delay={140}>
                          <p className="text-sm text-[var(--ink-soft)] mt-1.5 leading-relaxed max-w-2xl">
                            {patientCase.summary}
                          </p>
                        </Reveal>
                      </div>
                    </div>

                    <Reveal variant="right" delay={210} className="text-xs text-[var(--ink-soft)] sm:text-right shrink-0">
                      <span>{patientCase.category}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>
                        {patientCase.kind === 'composite' || patientCase.after
                          ? 'Before & After'
                          : 'Before Treatment'}
                      </span>
                    </Reveal>
                  </div>

                  {/* Comparison Layout:
                      - composite side-by-side image: preserved intact & unsplit
                      - confirmed pair: interactive BeforeAfterSlider with "Slide | Side by side" toggle
                      - standalone Before: single intact ResultPhotoCard */}
                  {patientCase.kind === 'composite' ? (
                    <div className="max-w-2xl mx-auto">
                      <ResultPhotoCard
                        photo={patientCase.composite}
                        eager={caseIdx === 0}
                        aspectClass="aspect-square"
                        onInspect={openLightbox}
                      />
                    </div>
                  ) : patientCase.after ? (
                    <BeforeAfterSlider
                      before={patientCase.before}
                      after={patientCase.after}
                      caseTitle={patientCase.title}
                      eager={caseIdx === 0}
                      onInspect={openLightbox}
                    />
                  ) : (
                    <div className="max-w-xl">
                      <ResultPhotoCard
                        photo={patientCase.before}
                        eager={caseIdx === 0}
                        onInspect={openLightbox}
                      />
                    </div>
                  )}

                  {patientCase.kind === 'pair' && patientCase.before.note && (
                    <p className="mt-4 text-sm text-[var(--ink-soft)] text-center">{patientCase.before.note}</p>
                  )}
                </article>
              ))
            )}
          </div>

          {/* Clinical Authenticity Note */}
          <Reveal
            variant="up"
            className="mt-12 pt-8 border-t border-[var(--line)] flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[var(--ink-soft)]"
          >
            <p className="max-w-3xl leading-relaxed">
              Except where noted, these photographs are presented exactly as documented, without retouching, colour filters, or cosmetic edits. Clinical response depends on individual skin type, underlying health factors, and adherence to the prescribed care plan.
            </p>
            <AppLink
              to="/treatments"
              className="motion-link motion-btn text-xs font-medium text-[var(--ink)] hover:text-[var(--accent)] underline decoration-[var(--accent)] decoration-1 underline-offset-4 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1"
            >
              <span>Explore skin &amp; hair treatments</span>
              <span className="btn-arrow">→</span>
            </AppLink>
          </Reveal>
        </div>
      </section>

      {/* ========================================================
          C. CLOSING CONSULTATION CTA (--bg-deep)
         ======================================================== */}
      <section className="band-deep py-20 sm:py-24 bg-[var(--bg-deep)] text-[var(--on-deep)]">
        <Reveal variant="up" className="max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-6">
          <h2 className="font-serif text-3xl sm:text-4xl text-[var(--on-deep)] font-normal tracking-tight [text-wrap:balance]">
            Begin with an in-person skin assessment
          </h2>
          <p className="text-sm sm:text-base text-[var(--on-deep-soft)] max-w-xl leading-relaxed">
            Every case is evaluated individually by Dr. Mayura before recommending treatments or lab investigations. Clinic hours: {CLINIC_HOURS_SUMMARY_LINES.join(', ')}.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 pt-2">
            <AppLink
              to="/book"
              className="motion-btn px-6 py-3.5 text-xs font-semibold tracking-wider uppercase bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--bg-alt)] transition-colors border border-[var(--bg)] rounded-xl whitespace-nowrap"
            >
              Book a consultation
            </AppLink>
            <a
              href={`tel:${CLINIC_CONFIG.phoneTel}`}
              className="motion-btn px-6 py-3.5 text-xs font-medium tracking-wider text-[var(--on-deep)] border border-[var(--line-deep)] bg-transparent hover:bg-[var(--line-deep)] transition-colors rounded-xl whitespace-nowrap"
            >
              Call {CLINIC_CONFIG.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </section>

      {/* ========================================================
          FULL-SIZE LIGHTBOX MODAL (--bg)
         ======================================================== */}
      {lightboxIndex !== null && activePhoto && (
        <div
          ref={lightboxModalRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Full-size view: ${activePhoto.caseTitle} — ${activePhoto.stage}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-[var(--bg)] flex flex-col justify-between p-4 sm:p-6 md:p-8 motion-lightbox-enter"
        >
          {/* Top Bar */}
          <div className="max-w-5xl w-full mx-auto flex items-center justify-between pb-4 border-b border-[var(--line)]">
            <div className="flex items-center gap-3 text-xs">
              <span className="font-mono text-[var(--ink-soft)] tabular-nums">
                {String(lightboxIndex + 1).padStart(2, '0')} / {String(ALL_LIGHTBOX_PHOTOS.length).padStart(2, '0')}
              </span>
              <span className="text-[var(--line)]" aria-hidden="true">|</span>
              <span className="font-medium text-[var(--ink)]">{activePhoto.caseTitle}</span>
              <span className="text-[var(--ink-soft)]" aria-hidden="true">·</span>
              <span
                className={`uppercase tracking-wider font-semibold ${
                  activePhoto.stage === 'After Treatment' || activePhoto.stage === 'Before & After'
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--ink-soft)]'
                }`}
              >
                {activePhoto.stage}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              className="motion-btn p-2 text-[var(--ink)] hover:text-[var(--accent)] border border-[var(--line)] rounded-xl hover:bg-[var(--bg-alt)] transition-colors cursor-pointer"
              aria-label="Close full-size viewer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Center Image Stage */}
          <div className="flex-1 flex items-center justify-between gap-3 sm:gap-4 max-w-5xl w-full mx-auto py-6 min-h-0">
            <button
              type="button"
              onClick={showPrev}
              className="motion-btn p-2.5 sm:p-3 text-[var(--ink)] hover:text-[var(--accent)] border border-[var(--line)] rounded-xl hover:bg-[var(--bg-alt)] transition-colors shrink-0 cursor-pointer"
              aria-label="Previous patient photograph"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex-1 h-full max-h-[70vh] flex items-center justify-center min-w-0">
              <div
                key={activePhoto.id}
                className={`max-w-full max-h-[68vh] border border-[var(--line-soft)] bg-[var(--bg-alt)] rounded-2xl overflow-hidden flex items-center justify-center ${
                  slideDirection === 'next'
                    ? 'motion-slide-next'
                    : slideDirection === 'prev'
                    ? 'motion-slide-prev'
                    : ''
                }`}
              >
                <img
                  src={activePhoto.src}
                  // Show the small copy at once while the full-size file arrives
                  style={{
                    background: `center / 100% 100% no-repeat url("${responsiveImage(activePhoto.src, '').src}")`,
                  }}
                  alt={activePhoto.alt}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[66vh] w-auto h-auto object-contain"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={showNext}
              className="motion-btn p-2.5 sm:p-3 text-[var(--ink)] hover:text-[var(--accent)] border border-[var(--line)] rounded-xl hover:bg-[var(--bg-alt)] transition-colors shrink-0 cursor-pointer"
              aria-label="Next patient photograph"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Bottom Caption */}
          <div className="max-w-5xl w-full mx-auto pt-4 border-t border-[var(--line)] text-center">
            <p className="text-sm text-[var(--ink)]">
              {activePhoto.caseTitle} — {activePhoto.stage}
            </p>
            {activePhoto.note && <p className="text-sm text-[var(--ink-soft)] mt-1">{activePhoto.note}</p>}
            <p className="text-xs text-[var(--ink-soft)] mt-1">
              Use arrow keys or swipe to navigate · Esc to close
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

