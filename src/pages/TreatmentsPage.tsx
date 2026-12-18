import React, { useState, useEffect } from 'react';
import { TREATMENTS_DATA, TreatmentItem } from '../config/clinicData';
import { AppLink, useRouter } from '../utils/router';
import { Reveal } from '../components/Reveal';
import { LayerMark } from '../components/look/LayerMark';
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
    <div className="min-h-screen pt-12 sm:pt-16 pb-20 sm:pb-28 bg-[var(--bg)]">
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <Reveal variant="up" immediate className="max-w-3xl mb-10 sm:mb-12">
          <h1 className="page-title">Skin and Hair Treatments</h1>
          <p className="page-lead">
            Every treatment begins with a careful examination by Dr. Mayura. We look closely at what is happening and recommend care suited to your skin and hair goals.
          </p>
        </Reveal>

        {/* Category filter and search */}
        <Reveal variant="up" delay={100} immediate>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-12 sm:mb-16">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: `All treatments (${TREATMENTS_DATA.length})` },
                { id: 'skin', label: `Skin (${totalSkinCount})` },
                { id: 'hair', label: `Hair (${totalHairCount})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    if (tab.id === selectedCategory) return;
                    runLayoutTransition(() => setSelectedCategory(tab.id as 'all' | 'skin' | 'hair'));
                  }}
                  aria-pressed={selectedCategory === tab.id}
                  className="pill"
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search treatment..."
                aria-label="Search treatments"
                className="search-field"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-1 top-1/2 -translate-y-1/2 size-10 grid place-items-center text-sm text-[var(--ink-mid)] hover:text-[var(--ink)] cursor-pointer"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Cards stay mounted and glide to new places on category change */}
        <div className="space-y-20 sm:space-y-28">
          {[
            { id: 'skin', title: 'Skin treatments', items: skinTreatments },
            { id: 'hair', title: 'Hair and scalp treatments', items: hairTreatments },
          ].map(
            (group) =>
              (selectedCategory === 'all' || selectedCategory === group.id) &&
              group.items.length > 0 && (
                <section key={group.id}>
                  <Reveal variant="up" data-vt-card={`heading-${group.id}`} className="mb-8 sm:mb-10">
                    <h2 className="section-title">{group.title}</h2>
                  </Reveal>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 sm:gap-y-16">
                    {group.items.map((t, idx) => (
                      <TreatmentCard key={t.id} treatment={t} index={idx} />
                    ))}
                  </div>
                </section>
              ),
          )}

          {/* Empty state */}
          {filteredTreatments.length === 0 && (
            <div className="motion-panel-slide py-16 text-center">
              <p className="font-serif text-2xl text-[var(--ink)]">No treatments matched "{searchQuery}".</p>
              <p className="text-base text-[var(--ink-mid)] mt-2">Try clearing your search query or switching categories.</p>
              <button
                type="button"
                onClick={() => {
                  runLayoutTransition(() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  });
                }}
                className="lens-btn lens-btn-sm mt-6"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        {/* Medical consultation note */}
        <Reveal variant="up" className="mt-24 sm:mt-32 max-w-3xl">
          <h3 className="section-title">Why treatment fees are decided after examination</h3>
          <p className="page-lead">
            Treatment plans vary depending on the condition, number of sessions, and whether medicines or in-clinic procedures are needed. Dr. Mayura explains the complete plan and expected timeline in person before starting any care.
          </p>
          <AppLink to="/book" className="lens-btn mt-8">
            Book consultation with Dr. Mayura
          </AppLink>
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
  // During a page transition the whole page already fades in; skip the photo's own focus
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
      className="treatment-card group"
    >
      {treatment.image && !imageError && (
        <Reveal variant="focus" disabled={skipEnter} delay={(index % 3) * 60}>
          <div data-vt-photo={treatment.id} className="motion-img-frame treatment-photo overflow-hidden rounded-[22px] aspect-[16/10] bg-[var(--bg-alt)]">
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
        </Reveal>
      )}

      <p className="layer-line">
        <LayerMark layer={treatment.layer} />
        <span>{treatment.layerLabel}</span>
      </p>

      <h3 className="font-serif text-2xl leading-[1.2] text-[var(--ink)]">
        <AppLink
          to={`/treatments/${treatment.id}`}
          className="treatment-card-link group-hover:text-[var(--accent)] transition-colors"
        >
          {treatment.name}
        </AppLink>
      </h3>
      <p className="mt-2 text-base text-[var(--ink-mid)] leading-relaxed">{treatment.summary}</p>

      <div className="relative z-10 mt-auto pt-3 flex flex-wrap items-center gap-x-6">
        <AppLink to={`/treatments/${treatment.id}`} className="quiet-link" aria-label={`Learn more about ${treatment.name}`}>
          Learn more
        </AppLink>
        <AppLink to={askUrl} className="quiet-link" aria-label={`Ask about ${treatment.name}`}>
          Ask about this
        </AppLink>
      </div>
    </div>
  );
};
