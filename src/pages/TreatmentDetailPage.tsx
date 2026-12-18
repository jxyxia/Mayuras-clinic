import React, { useState } from 'react';
import {
  CLINIC_CONFIG,
  DOCTOR_FULL_NAME,
  LAB_NAME,
  PHONE_DISPLAY,
  PHONE_TEL,
  TREATMENTS_DATA,
  TreatmentItem,
  WHATSAPP_NUMBER,
} from '../config/clinicData';
import { TREATMENT_DETAILS } from '../config/treatmentDetails';
import { AppLink } from '../utils/router';
import { Reveal, RevealLines } from '../components/Reveal';
import { FaqList } from '../components/look/FaqList';
import { LayerLens, LayerMark } from '../components/look/LayerMark';
import { NotFoundPage } from './NotFoundPage';
import { useReveal } from '../utils/motion';
import { preloadImage, responsiveImage, SIZES } from '../utils/images';

export function findTreatment(id: string): TreatmentItem | undefined {
  return TREATMENTS_DATA.find((t) => t.id === id);
}

export function bookingUrlFor(treatment: TreatmentItem): string {
  return `/book?treatment=${encodeURIComponent(treatment.name)}&category=${encodeURIComponent(treatment.category)}`;
}

/** What happens at the clinic, joined by one line that draws itself downwards. */
const StepLine: React.FC<{ steps: string[] }> = ({ steps }) => {
  const { ref, revealed } = useReveal<HTMLOListElement>({ threshold: 0.15 });
  return (
    <ol ref={ref} className="step-line" data-drawn={revealed}>
      {steps.map((step, i) => (
        <li key={step} style={{ '--i': i } as React.CSSProperties}>{step}</li>
      ))}
    </ol>
  );
};

interface TreatmentDetailPageProps {
  id: string;
}

export const TreatmentDetailPage: React.FC<TreatmentDetailPageProps> = ({ id }) => {
  const treatment = findTreatment(id);
  const detail = TREATMENT_DETAILS[id];
  const [imageError, setImageError] = useState(false);
  // When the card photo glides into place, skip this photo's own wipe-in animation
  const [arrivedByPhoto] = useState(() => typeof document !== 'undefined' && document.documentElement.dataset.vt === 'photo');

  if (!treatment) return <NotFoundPage />;

  const categoryLabel = treatment.category === 'skin' ? 'Skin care' : 'Hair therapy';
  const bookUrl = bookingUrlFor(treatment);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello, I would like to ask about ${treatment.name} at ${CLINIC_CONFIG.name}.`,
  )}`;
  const related = (detail?.related ?? [])
    .map(findTreatment)
    .filter((t): t is TreatmentItem => Boolean(t))
    .slice(0, 3);

  const facts: { label: string; value: string }[] = [
    { label: 'Category', value: categoryLabel },
    { label: 'Sessions', value: detail?.sessions ?? 'Planned after your consultation' },
    { label: 'Downtime', value: detail?.downtime ?? 'Explained before treatment' },
    ...(detail?.priceFrom ? [{ label: 'Price', value: detail.priceFrom }] : []),
  ];

  return (
    <div className="relative">
      {import.meta.env.DEV && detail && !detail.reviewed && (
        <div className="bg-[#FFF4D6] text-[#6B4E00] text-xs text-center px-4 py-2 border-b border-[#EAD7A0]">
          Draft text awaiting Dr. Mayura’s review. This notice only shows while running locally.
        </div>
      )}

      {/* ===== Intro ===== */}
      <section className="pt-8 sm:pt-12 pb-16 sm:pb-20 bg-[var(--bg)]">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <Reveal variant="fade" immediate>
            <nav aria-label="Breadcrumb" className="text-xs text-[var(--ink-mid)] mb-8 flex flex-wrap items-center gap-1.5">
              <AppLink to="/treatments" className="motion-link hover:text-[var(--ink)]">
                Treatments
              </AppLink>
              <span aria-hidden="true">/</span>
              <span>{categoryLabel}</span>
              <span aria-hidden="true">/</span>
              <span className="text-[var(--ink)]" aria-current="page">
                {treatment.name}
              </span>
            </nav>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-5">
              <RevealLines
                as="h1"
                immediate
                baseDelay={60}
                className="page-title"
                lines={[treatment.name]}
              />
              <Reveal variant="up" delay={160} immediate>
                <p className="page-lead !mt-0 max-w-xl">
                  {detail?.overview ?? treatment.summary}
                </p>
              </Reveal>
              <Reveal variant="up" delay={240} immediate>
                <div className="pt-2 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <AppLink to={bookUrl} className="lens-btn">Book a consultation</AppLink>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="quiet-link">
                    Ask on WhatsApp
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 w-full relative treatment-hero">
              <Reveal variant="focus" immediate disabled={arrivedByPhoto}>
              {treatment.image && !imageError ? (
                <div data-vt-photo={treatment.id} className="treatment-photo overflow-hidden rounded-[28px] aspect-[16/10] bg-[var(--bg-alt)] shadow-[var(--shadow-md)]">
                  <img
                    {...responsiveImage(treatment.image, SIZES.treatmentHero)}
                    alt={treatment.imageAlt || treatment.name}
                    width={1200}
                    height={750}
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-[16/10] rounded-[28px] bg-[var(--bg-alt)]" aria-hidden="true" />
              )}
              </Reveal>
              <LayerLens key={treatment.id} layer={treatment.layer} label={treatment.layerLabel} />
            </div>
          </div>

          {/* Quick facts */}
          <Reveal variant="up" delay={100} className="mt-12 sm:mt-16">
            <dl className="fact-list fact-row">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {detail && (
        <>
          {/* ===== Who it suits + how we approach it ===== */}
          <section className="py-16 sm:py-24 bg-[var(--bg-alt)]">
            <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <Reveal variant="up" className="lg:col-span-5">
                <h2 className="section-title">Who this may suit</h2>
                <ul className="mt-6 space-y-3">
                  {detail.suitableFor.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base text-[var(--ink)] leading-relaxed">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-[var(--ink-mid)] leading-relaxed">
                  Whether it suits you is decided only after an in-person examination by {DOCTOR_FULL_NAME}.
                </p>
              </Reveal>

              <div className="lg:col-span-7">
                <Reveal variant="up">
                  <h2 className="section-title">How we approach it</h2>
                </Reveal>
                <StepLine steps={detail.approach} />
                {/(test|lab)/i.test(detail.approach.join(' ')) && (
                  <Reveal variant="up" className="mt-5">
                    <AppLink to="/pathology-lab" className="quiet-link">
                      About the in-house lab ({LAB_NAME})
                    </AppLink>
                  </Reveal>
                )}
              </div>
            </div>
          </section>

          {/* ===== Aftercare + FAQ ===== */}
          <section className="py-16 sm:py-24 bg-[var(--bg)]">
            <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <Reveal variant="up" className="lg:col-span-5">
                <h2 className="section-title">Aftercare</h2>
                <ul className="mt-6 space-y-3">
                  {detail.aftercare.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base text-[var(--ink)] leading-relaxed">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <div className="lg:col-span-7">
                <Reveal variant="up">
                  <h2 className="section-title">Common questions</h2>
                </Reveal>
                <div className="mt-6">
                  <FaqList items={detail.faqs} initialOpen={0} />
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ===== Related ===== */}
      {related.length > 0 && (
        <section className="py-16 sm:py-20 bg-[var(--bg-alt)]">
          <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
            <Reveal variant="up" className="flex items-end justify-between gap-4 mb-8">
              <h2 className="section-title">Related treatments</h2>
              <AppLink to="/treatments" className="quiet-link whitespace-nowrap">All treatments</AppLink>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
              {related.map((t, idx) => (
                <Reveal key={t.id} variant="up" staggerIndex={idx}>
                  <AppLink
                    to={`/treatments/${t.id}`}
                    onPointerEnter={() => t.image && void preloadImage(t.image, SIZES.treatmentHero)}
                    onTouchStart={() => t.image && void preloadImage(t.image, SIZES.treatmentHero)}
                    onFocus={() => t.image && void preloadImage(t.image, SIZES.treatmentHero)}
                    className="block group"
                  >
                    {t.image && (
                      <div data-vt-photo={t.id} className="motion-img-frame treatment-photo overflow-hidden rounded-[22px] aspect-[16/10] bg-[var(--bg)]">
                        <img {...responsiveImage(t.image, SIZES.treatmentCard)} alt="" loading="lazy" decoding="async" width={600} height={375} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <p className="layer-line">
                      <LayerMark layer={t.layer} />
                      <span>{t.layerLabel}</span>
                    </p>
                    <h3 className="font-serif text-2xl leading-[1.2] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">{t.name}</h3>
                    <p className="text-base text-[var(--ink-mid)] mt-2 leading-relaxed">{t.summary}</p>
                  </AppLink>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== Closing call to action ===== */}
      <section className="band-deep py-20 sm:py-28 bg-[var(--bg-deep)] text-[var(--on-deep)]">
        <Reveal variant="up" className="max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-5">
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.1] font-normal">Ask about {treatment.name}</h2>
          <p className="text-sm sm:text-base text-[var(--on-deep-soft)] max-w-lg leading-relaxed">
            Every plan starts with an in-person consultation, so you know what to expect before anything begins.
          </p>
          <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-3 pt-2">
            <AppLink
              to={bookUrl}
              className="lens-btn lens-btn-light"
            >
              Book a consultation
            </AppLink>
            <a
              href={`tel:${PHONE_TEL}`}
              className="lens-btn lens-btn-outline tabular-nums"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
          <p className="pt-4 text-xs text-[var(--on-deep-soft)] max-w-md leading-relaxed">
            This page is general information and does not replace a medical consultation. Results vary from person to person.
          </p>
        </Reveal>
      </section>
    </div>
  );
};
