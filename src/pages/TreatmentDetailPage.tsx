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
import { AccordionContent, Reveal, RevealLines } from '../components/Reveal';
import { NotFoundPage } from './NotFoundPage';
import { preloadImage, responsiveImage, SIZES } from '../utils/images';

export function findTreatment(id: string): TreatmentItem | undefined {
  return TREATMENTS_DATA.find((t) => t.id === id);
}

export function bookingUrlFor(treatment: TreatmentItem): string {
  return `/book?treatment=${encodeURIComponent(treatment.name)}&category=${encodeURIComponent(treatment.category)}`;
}

interface TreatmentDetailPageProps {
  id: string;
}

export const TreatmentDetailPage: React.FC<TreatmentDetailPageProps> = ({ id }) => {
  const treatment = findTreatment(id);
  const detail = TREATMENT_DETAILS[id];
  const [openFaq, setOpenFaq] = useState<number | null>(0);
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
    { label: 'Works on', value: treatment.layerLabel },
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
            <nav aria-label="Breadcrumb" className="text-xs text-[var(--ink-soft)] mb-8 flex flex-wrap items-center gap-1.5">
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
              <Reveal variant="fade" immediate>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--detail)]" aria-hidden="true" />
                  {categoryLabel} · {treatment.layerLabel}
                </div>
              </Reveal>
              <RevealLines
                as="h1"
                immediate
                baseDelay={60}
                className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] text-[var(--ink)] font-normal tracking-tight leading-[1.1]"
                lines={[treatment.name]}
              />
              <Reveal variant="up" delay={160} immediate>
                <p className="text-base sm:text-lg text-[var(--ink-soft)] leading-relaxed max-w-xl">
                  {detail?.overview ?? treatment.summary}
                </p>
              </Reveal>
              <Reveal variant="up" delay={240} immediate>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <AppLink
                    to={bookUrl}
                    className="motion-btn px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] btn-sheen border border-[var(--accent)] rounded-xl inline-flex items-center gap-1.5"
                  >
                    <span>Book a consultation</span>
                    <span className="btn-arrow">→</span>
                  </AppLink>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="motion-link motion-btn text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)] inline-flex items-center gap-1.5"
                  >
                    <span>Ask on WhatsApp</span>
                    <span className="btn-arrow">→</span>
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal variant="image" immediate delay={120} disabled={arrivedByPhoto} className="lg:col-span-6 w-full">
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
          </div>

          {/* Quick facts */}
          <Reveal variant="up" delay={100} className="mt-12">
            <dl className={`surface-card rounded-2xl grid grid-cols-2 ${facts.length > 4 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} divide-x divide-y lg:divide-y-0 divide-[var(--line-soft)] overflow-hidden`}>
              {facts.map((f) => (
                <div key={f.label} className="px-5 py-4 sm:px-6 sm:py-5">
                  <dt className="text-xs uppercase tracking-wider text-[var(--ink-soft)] font-semibold">{f.label}</dt>
                  <dd className="text-sm sm:text-base text-[var(--ink)] mt-1 leading-snug">{f.value}</dd>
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
                <p className="text-xs uppercase tracking-widest text-[var(--secondary-ink)] font-semibold mb-2.5">Is it for you?</p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[var(--ink)] font-normal leading-[1.15]">Who this may suit</h2>
                <ul className="mt-6 space-y-3">
                  {detail.suitableFor.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base text-[var(--ink)] leading-relaxed">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-[var(--ink-soft)] leading-relaxed">
                  Whether it suits you is decided only after an in-person examination by {DOCTOR_FULL_NAME}.
                </p>
              </Reveal>

              <div className="lg:col-span-7">
                <Reveal variant="up">
                  <p className="text-xs uppercase tracking-widest text-[var(--secondary-ink)] font-semibold mb-2.5">At the clinic</p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[var(--ink)] font-normal leading-[1.15]">How we approach it</h2>
                </Reveal>
                <ol className="mt-8 space-y-4">
                  {detail.approach.map((step, idx) => (
                    <Reveal as="li" key={step} variant="up" staggerIndex={idx} className="surface-card rounded-2xl p-5 sm:p-6 flex gap-5">
                      <span className="font-serif text-2xl text-[var(--accent)] leading-none tabular-nums shrink-0 w-8">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="text-sm sm:text-base text-[var(--ink)] leading-relaxed">{step}</p>
                    </Reveal>
                  ))}
                </ol>
                {/(test|lab)/i.test(detail.approach.join(' ')) && (
                  <Reveal variant="up" className="mt-5">
                    <AppLink
                      to="/pathology-lab"
                      className="motion-link motion-btn text-xs uppercase tracking-wider font-semibold text-[var(--accent)] inline-flex items-center gap-1.5"
                    >
                      <span>About the in-house lab ({LAB_NAME})</span>
                      <span className="btn-arrow">→</span>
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
                <p className="text-xs uppercase tracking-widest text-[var(--secondary-ink)] font-semibold mb-2.5">After your visit</p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[var(--ink)] font-normal leading-[1.15]">Aftercare</h2>
                <ul className="mt-6 space-y-3">
                  {detail.aftercare.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base text-[var(--ink)] leading-relaxed">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--secondary)] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <div className="lg:col-span-7">
                <Reveal variant="up">
                  <p className="text-xs uppercase tracking-widest text-[var(--secondary-ink)] font-semibold mb-2.5">Questions</p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[var(--ink)] font-normal leading-[1.15]">Common questions</h2>
                </Reveal>
                <div className="mt-8 surface-card rounded-2xl divide-y divide-[var(--line-soft)]">
                  {detail.faqs.map((faq, idx) => {
                    const open = openFaq === idx;
                    return (
                      <div key={faq.q}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(open ? null : idx)}
                          aria-expanded={open}
                          className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-5 cursor-pointer group"
                        >
                          <span className="font-serif text-lg text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                            {faq.q}
                          </span>
                          <span
                            className={`shrink-0 w-7 h-7 rounded-full border border-[var(--line)] flex items-center justify-center text-[var(--accent)] transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
                            aria-hidden="true"
                          >
                            +
                          </span>
                        </button>
                        <AccordionContent isOpen={open}>
                          <p className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-[var(--ink-soft)] leading-relaxed">{faq.a}</p>
                        </AccordionContent>
                      </div>
                    );
                  })}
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
              <h2 className="font-serif text-2xl sm:text-3xl text-[var(--ink)] font-normal">Related treatments</h2>
              <AppLink
                to="/treatments"
                className="motion-link motion-btn text-xs uppercase tracking-wider font-semibold text-[var(--accent)] inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>All treatments</span>
                <span className="btn-arrow">→</span>
              </AppLink>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {related.map((t, idx) => (
                <Reveal key={t.id} variant="up" staggerIndex={idx}>
                  <AppLink
                    to={`/treatments/${t.id}`}
                    onPointerEnter={() => t.image && void preloadImage(t.image, SIZES.treatmentHero)}
                    onTouchStart={() => t.image && void preloadImage(t.image, SIZES.treatmentHero)}
                    onFocus={() => t.image && void preloadImage(t.image, SIZES.treatmentHero)}
                    className="motion-row surface-card rounded-2xl p-4 flex flex-col h-full group"
                  >
                    {t.image && (
                      <div data-vt-photo={t.id} className="motion-img-frame treatment-photo overflow-hidden rounded-xl aspect-[16/10] bg-[var(--bg)] mb-4">
                        <img {...responsiveImage(t.image, SIZES.treatmentCard)} alt="" loading="lazy" decoding="async" width={600} height={375} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <h3 className="row-title font-serif text-lg text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">{t.name}</h3>
                    <p className="text-sm text-[var(--ink-soft)] mt-1.5 leading-relaxed">{t.summary}</p>
                  </AppLink>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== Closing call to action ===== */}
      <section className="band-deep cta-glow relative overflow-hidden py-20 sm:py-24 bg-[var(--bg-deep)] text-[var(--on-deep)]">
        <Reveal variant="up" className="max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-5">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal">Ask about {treatment.name}</h2>
          <p className="text-sm sm:text-base text-[var(--on-deep-soft)] max-w-lg leading-relaxed">
            Every plan starts with an in-person consultation, so you know what to expect before anything begins.
          </p>
          <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-3 pt-2">
            <AppLink
              to={bookUrl}
              className="motion-btn min-h-[44px] inline-flex items-center justify-center px-6 py-3 text-xs font-semibold tracking-wider uppercase bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--bg-alt)] transition-colors rounded-xl"
            >
              Book a consultation
            </AppLink>
            <a
              href={`tel:${PHONE_TEL}`}
              className="motion-btn min-h-[44px] inline-flex items-center justify-center px-6 py-3 text-xs font-medium tracking-wider tabular-nums text-[var(--on-deep)] border border-[var(--line-deep)] hover:bg-[var(--line-deep)] transition-colors rounded-xl"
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
