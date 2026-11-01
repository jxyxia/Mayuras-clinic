import React, { useState, useEffect } from 'react';
import { TREATMENTS_DATA, TreatmentItem } from '../config/clinicData';
import { ClinicPhoto } from '../components/ClinicPhoto';

export const TreatmentsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'skin' | 'hair'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Read URL params if any (e.g. #/treatments?category=hair)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.includes('category=skin')) setSelectedCategory('skin');
      else if (hash.includes('category=hair')) setSelectedCategory('hair');
      else if (hash.includes('category=all')) setSelectedCategory('all');
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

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
    <div className="min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Header Title */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold mb-2">
            Our Services
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1C1815] font-normal tracking-tight">
            Skin and Hair Treatments
          </h1>
          <p className="text-base text-[#585048] mt-4 leading-relaxed font-normal">
            Every treatment begins with a careful examination by Dr. Mayura. We look closely at what is happening and recommend care suited to your skin and hair goals.
          </p>
        </div>

        {/* Category Filter and Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2DBD0] pb-5 mb-10">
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
                  onClick={() => setSelectedCategory(tab.id as 'all' | 'skin' | 'hair')}
                  className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-all border rounded-xl ${
                    active
                      ? 'bg-[#1C1815] text-white border-[#1C1815] shadow-xs'
                      : 'bg-white text-[#585048] border-[#E2DBD0] hover:bg-[#EFE9DE]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search treatment..."
                className="w-56 sm:w-64 px-3.5 py-2 text-xs bg-white border border-[#E2DBD0] rounded-xl text-[#1C1815] focus:outline-none focus:border-[#4F5D3A] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#84796F] hover:text-[#1C1815]"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filtered Treatments Lists */}
        <div className="space-y-16">
          {/* 1. SKIN SECTION */}
          {(selectedCategory === 'all' || selectedCategory === 'skin') && skinTreatments.length > 0 && (
            <div>
              <div className="flex items-baseline gap-3 mb-6 pb-2 border-b border-[#E2DBD0]">
                <span className="font-mono text-xs text-[#4F5D3A] font-semibold">01</span>
                <h2 className="font-serif text-2xl text-[#1C1815]">Skin treatments</h2>
                <span className="text-xs text-[#84796F]">({skinTreatments.length})</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skinTreatments.map((t) => (
                  <TreatmentCard key={t.id} treatment={t} />
                ))}
              </div>

              {/* Quiet inline equipment figure near cosmetology group */}
              <figure className="mt-8 max-w-2xl">
                <ClinicPhoto
                  src="/images/treat-led.webp"
                  alt="Low level LED therapy unit with colour mode buttons"
                  width={1600}
                  height={1200}
                  aspect="3:2"
                  loading="lazy"
                  objectPosition="center bottom"
                  className="w-full max-h-[380px] rounded-xl shadow-xs"
                  fallbackLabel="LED light therapy unit"
                  fallbackSublabel="Equipment used for cosmetology treatments"
                />
                <figcaption className="mt-2 text-xs text-[#84796F]">
                  Equipment used for cosmetology treatments
                </figcaption>
              </figure>
            </div>
          )}

          {/* 2. HAIR SECTION */}
          {(selectedCategory === 'all' || selectedCategory === 'hair') && hairTreatments.length > 0 && (
            <div>
              <div className="flex items-baseline gap-3 mb-6 pb-2 border-b border-[#E2DBD0]">
                <span className="font-mono text-xs text-[#4F5D3A] font-semibold">02</span>
                <h2 className="font-serif text-2xl text-[#1C1815]">Hair and scalp treatments</h2>
                <span className="text-xs text-[#84796F]">({hairTreatments.length})</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {hairTreatments.map((t) => (
                  <TreatmentCard key={t.id} treatment={t} />
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {filteredTreatments.length === 0 && (
            <div className="py-16 text-center bg-white border border-[#E2DBD0] rounded-xl p-8">
              <p className="font-serif text-xl text-[#1C1815]">No treatments matched "{searchQuery}".</p>
              <p className="text-xs text-[#585048] mt-2">Try clearing your search query or switching categories.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 text-xs uppercase tracking-wider text-white bg-[#4F5D3A] hover:bg-[#3E492D] font-semibold rounded-xl transition-colors"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        {/* Medical Consultation Note */}
        <div className="mt-20 pt-8 border-t border-[#E2DBD0] max-w-2xl flex flex-col gap-2">
          <h3 className="font-serif text-xl text-[#1C1815] font-normal">
            Why treatment fees are decided after examination
          </h3>
          <p className="text-xs text-[#585048] leading-relaxed">
            Treatment plans vary depending on the condition, number of sessions, and whether medicines or in-clinic procedures are needed. Dr. Mayura explains the complete plan and expected timeline in person before starting any care.
          </p>
          <div className="pt-3">
            <a
              href="#/book"
              className="inline-block px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#4F5D3A] hover:bg-[#3E492D] rounded-xl transition-colors shadow-xs"
            >
              Book consultation with Dr. Mayura →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

interface TreatmentCardProps {
  treatment: TreatmentItem;
}

const TreatmentCard: React.FC<TreatmentCardProps> = ({ treatment }) => {
  const askUrl = `#/book?treatment=${encodeURIComponent(treatment.name)}&category=${encodeURIComponent(treatment.category)}`;

  return (
    <div className="bg-white border border-[#E2DBD0] p-5 sm:p-6 flex flex-col justify-between hover:border-[#4F5D3A]/40 transition-colors rounded-xl shadow-xs group">
      <div>
        {/* Category Pill */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[10px] uppercase font-semibold text-[#4F5D3A] bg-[#F0F3EC] px-2.5 py-0.5 border border-[#4F5D3A]/20 rounded-md">
            {treatment.category === 'skin' ? 'Skin Care' : 'Hair Therapy'}
          </span>
        </div>

        <h3 className="font-serif text-lg font-medium text-[#1C1815] mb-2 leading-snug">
          {treatment.name}
        </h3>

        <p className="text-xs text-[#585048] leading-relaxed font-normal">
          {treatment.summary}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E2DBD0]/60 flex items-center justify-between">
        <a
          href={askUrl}
          className="text-xs font-semibold tracking-wider text-[#4F5D3A] hover:text-[#3E492D] inline-flex items-center gap-1.5 group/btn py-1.5 px-3 bg-[#FAF8F5] hover:bg-[#F0F3EC] border border-[#E2DBD0] hover:border-[#4F5D3A]/30 rounded-xl transition-colors"
        >
          <span>Ask about this</span>
          <span className="transition-transform group-hover/btn:translate-x-0.5">→</span>
        </a>
      </div>
    </div>
  );
};
