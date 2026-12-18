import React, { useState, useEffect } from 'react';
import { TREATMENTS_DATA, TreatmentItem } from '../config/clinicData';
import { AppLink, useRouter } from '../utils/router';
import { Reveal } from '../components/Reveal';
import { runLayoutTransition } from '../utils/motion';
import { preloadImage, responsiveImage, SIZES } from '../utils/images';

export const TreatmentsPage: React.FC = () => {
  const { search } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'skin' | 'hair'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Read URL params if any (e.g. /treatments?category=hair)
  useEffect(() => {
    const params = new URLSearchParams(search);
    const cat = params.get('category');
    if (cat === 'skin' || cat === 'hair' || cat === 'all') {
      setSelectedCategory(cat);
    }
  }, [search]);

  // Filter treatments
  const filteredTreatments = TREATMENTS_DATA.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase().trim());
    return matchesCategory && matchesSearch;
  });

  const skinTreatments = filteredTreatments.filter((t) => t.category === 'skin');
  const hairTreatments = filteredTreatments.filter((t) => t.category === 'hair');

  const totalSkinCount = TREATMENTS_DATA.filter((t) => t.category === 'skin').length;
  const totalHairCount = TREATMENTS_DATA.filter((t) => t.category === 'hair').length;

  return (
    <div className="min-h-screen py-12 sm:py-16 bg-[var(--bg)]">
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Header Title */}
        <Reveal variant="up" immediate className="max-w-2xl mb-12">
          <div className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold mb-2">
            Our Services
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[var(--ink)] font-normal tracking-tight">
            Skin and Hair Treatments
          </h1>
          <p className="text-base text-[var(--ink-soft)] mt-4 leading-relaxed font-normal">
            Every treatment begins with a careful examination by Dr. Mayura. We look closely at what is happening and recommend care suited to your skin and hair goals.
          </p>
        </Reveal>

        {/* Category Filter and Search Bar */}
        <Reveal variant="up" delay={100} immediate>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--line)] pb-5 mb-10">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: `All Treatments (${TREATMENTS_DATA.length})` },
                { id: 'skin', label: `Skin Treatments (${totalSkinCount})` },
                { id: 'hair', label: `Hair Treatments (${totalHairCount})` },
              ].map((tab) => {
                const active = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      if (tab.id === selectedCategory) return;
                      runLayoutTransition(() => setSelectedCategory(tab.id as 'all' | 'skin' | 'hair'));
                    }}
                    aria-pressed={active}
                    className={`motion-btn px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-all border rounded-xl cursor-pointer ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                        : 'bg-[var(--field)] text-[var(--ink-soft)] border-[var(--line)] hover:bg-[var(--bg-alt)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              {/* Search Input */}
              <div className="relative motion-field-wrap">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search treatment..."
                  className="w-56 sm:w-64 px-3.5 py-2 text-xs surface-card rounded-2xl text-[var(--ink)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[var(--ink-soft)] hover:text-[var(--ink)] cursor-pointer"
                    aria-label="Clear search"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Filtered treatment lists: cards stay mounted and glide to new places on category change */}
        <div className="space-y-16">
          {/* 1. SKIN SECTION */}
          {(selectedCategory === 'all' || selectedCategory === 'skin') && skinTreatments.length > 0 && (
            <div>
              <Reveal variant="up" data-vt-card="heading-skin" className="flex items-baseline gap-3 mb-6 pb-2 border-b border-[var(--line)]">
                <div>
                  <span className="font-mono text-xs text-[var(--accent)] font-semibold block">01</span>
                  <span className="block w-10 h-px bg-[var(--detail)] mt-1" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-2xl text-[var(--ink)]">Skin treatments</h2>
                <span className="text-xs text-[var(--ink-soft)]">({skinTreatments.length})</span>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skinTreatments.map((t, idx) => (
                  <TreatmentCard key={t.id} treatment={t} index={idx} />
                ))}
              </div>
            </div>
          )}

          {/* 2. HAIR SECTION */}
          {(selectedCategory === 'all' || selectedCategory === 'hair') && hairTreatments.length > 0 && (
            <div>
              <Reveal variant="up" data-vt-card="heading-hair" className="flex items-baseline gap-3 mb-6 pb-2 border-b border-[var(--line)]">
                <div>
                  <span className="font-mono text-xs text-[var(--accent)] font-semibold block">02</span>
                  <span className="block w-10 h-px bg-[var(--detail)] mt-1" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-2xl text-[var(--ink)]">Hair and scalp treatments</h2>
                <span className="text-xs text-[var(--ink-soft)]">({hairTreatments.length})</span>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {hairTreatments.map((t, idx) => (
                  <TreatmentCard key={t.id} treatment={t} index={idx} />
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {filteredTreatments.length === 0 && (
            <div className="motion-panel-slide py-16 text-center surface-card rounded-2xl p-8">
              <p className="font-serif text-xl text-[var(--ink)]">No treatments matched "{searchQuery}".</p>
              <p className="text-xs text-[var(--ink-soft)] mt-2">Try clearing your search query or switching categories.</p>
              <button
                type="button"
                onClick={() => {
                  runLayoutTransition(() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  });
                }}
                className="motion-btn mt-4 px-4 py-2 text-xs uppercase tracking-wider text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] btn-sheen font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        {/* Medical Consultation Note */}
        <Reveal variant="up" className="mt-20 pt-8 border-t border-[var(--line)] max-w-2xl flex flex-col gap-2">
          <h3 className="font-serif text-xl text-[var(--ink)] font-normal">
            Why treatment fees are decided after examination
          </h3>
          <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
            Treatment plans vary depending on the condition, number of sessions, and whether medicines or in-clinic procedures are needed. Dr. Mayura explains the complete plan and expected timeline in person before starting any care.
          </p>
          <div className="pt-3">
            <AppLink
              to="/book"
              className="motion-btn inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] btn-sheen rounded-xl transition-colors"
            >
              <span>Book consultation with Dr. Mayura</span>
              <span className="btn-arrow">→</span>
            </AppLink>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

interface TreatmentCardProps {
  treatment: TreatmentItem;
  index: number;
}

const TreatmentCard: React.FC<TreatmentCardProps> = ({ treatment, index }) => {
  const [imageError, setImageError] = useState(false);
  // During a page transition the whole page already fades in; skip the card's own rise
  // so a photo gliding back onto its card lands exactly in place.
  const [skipEnter] = useState(() => typeof document !== 'undefined' && 'vt' in document.documentElement.dataset);
  const askUrl = `/book?treatment=${encodeURIComponent(treatment.name)}&category=${encodeURIComponent(treatment.category)}`;
  // Start fetching the treatment page's photo as soon as someone shows interest,
  // so it is ready by the time the page opens.
  const warmPhoto = () => {
    if (treatment.image) void preloadImage(treatment.image, SIZES.treatmentHero);
  };

  return (
    <div
      data-vt-card={treatment.id}
      onPointerEnter={warmPhoto}
      onTouchStart={warmPhoto}
      onFocus={warmPhoto}
      className={`motion-row ${skipEnter ? '' : 'motion-row-enter '}surface-card relative p-4 sm:p-5 flex flex-col justify-between rounded-2xl group`}
      style={
        {
          '--row-delay': `${Math.min(index, 7) * 30}ms`,
        } as React.CSSProperties
      }
    >
      <div>
        {/* Treatment visual: rounded frame with a soft, unified warm tone */}
        {treatment.image && !imageError && (
          <div data-vt-photo={treatment.id} className="motion-img-frame treatment-photo mb-5 overflow-hidden rounded-xl aspect-[16/10] bg-[var(--bg-alt)]">
            <img
              {...responsiveImage(treatment.image, SIZES.treatmentCard)}
              alt={treatment.imageAlt || treatment.name}
              width={600}
              height={375}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Category Label and Layer */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] uppercase tracking-wider font-semibold text-[var(--secondary-ink)] bg-[var(--secondary-tint)] px-2.5 py-0.5 border border-[var(--secondary)]/40 rounded-md">
            {treatment.category === 'skin' ? 'Skin Care' : 'Hair Therapy'}
          </span>
          {treatment.layerLabel && (
            <span className="text-[11px] text-[var(--ink-soft)]">
              {treatment.layerLabel}
            </span>
          )}
        </div>

        <h3 className="row-title font-serif text-lg font-medium text-[var(--ink)] mb-2 leading-snug">
          <AppLink
            to={`/treatments/${treatment.id}`}
            className="treatment-card-link group-hover:text-[var(--accent)] transition-colors"
          >
            {treatment.name}
          </AppLink>
        </h3>

        <p className="text-sm text-[var(--ink-soft)] leading-relaxed font-normal">
          {treatment.summary}
        </p>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-[var(--line)] flex items-center justify-between gap-3">
        <AppLink
          to={`/treatments/${treatment.id}`}
          className="motion-link motion-btn text-xs font-semibold tracking-wider text-[var(--ink)] hover:text-[var(--accent)] inline-flex items-center gap-1.5"
        >
          <span>Learn more</span>
          <span className="btn-arrow">→</span>
        </AppLink>
        <AppLink
          to={askUrl}
          className="motion-btn text-xs font-semibold tracking-wider text-[var(--accent)] hover:text-[var(--accent-hover)] inline-flex items-center gap-1.5 py-1.5 px-3 bg-[var(--bg)] hover:bg-[var(--accent-tint)] border border-[var(--line)] hover:border-[var(--accent)] rounded-xl transition-colors"
        >
          <span>Ask about this</span>
          <span className="btn-arrow">→</span>
        </AppLink>
      </div>
    </div>
  );
};

