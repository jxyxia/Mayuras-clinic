import React, { useState, useRef, useEffect } from 'react';
import {
  DIET_PLANS,
  DietPlanItem,
  ZONE_LABELS,
} from '../config/dietData';
import { LAB_TESTS_DATA, LabTestItem, CLINIC_CONFIG } from '../config/clinicData';
import { DietFigure } from '../components/DietFigure';

export const DietPage: React.FC = () => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(DIET_PLANS[0].id);
  const [isCompareMode, setIsCompareMode] = useState<boolean>(false);
  const [comparePlanBId, setComparePlanBId] = useState<string>(DIET_PLANS[1].id);

  const figureContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Update Page Title and Meta Description
  useEffect(() => {
    document.title = "Diet Plans | Mayura's Skin & Hair Clinic";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Simple diet guidance from the clinic for skin, hair, sugar, heart, iron levels and weight, planned after a consultation.'
    );
  }, []);

  const selectedPlan =
    DIET_PLANS.find((p) => p.id === selectedPlanId) || DIET_PLANS[0];
  const comparePlanB =
    DIET_PLANS.find((p) => p.id === comparePlanBId) || DIET_PLANS[1];

  // Match test names against LAB_TESTS_DATA; silently skip if missing
  const matchTestInLab = (testName: string): LabTestItem | undefined => {
    const clean = testName.trim().toLowerCase();
    return LAB_TESTS_DATA.find((t) => {
      const tName = t.name.toLowerCase();
      return (
        tName === clean ||
        tName.includes(clean) ||
        clean.includes(tName) ||
        (clean.includes('fasting blood sugar') && t.id === 'fasting-blood-sugar') ||
        (clean.includes('liver function') && t.id === 'lft') ||
        (clean.includes('thyroid') && t.id === 'thyroid-profile') ||
        (clean.includes('serum iron') && t.id === 'serum-iron') ||
        (clean.includes('cbc') && t.id === 'cbc') ||
        (clean.includes('hba1c') && t.id === 'hba1c') ||
        (clean.includes('lipid') && t.id === 'lipid-profile') ||
        (clean.includes('vitamin d') && t.id === 'vitamin-d') ||
        (clean.includes('vitamin b12') && t.id === 'vitamin-b12')
      );
    });
  };

  const getValidTestsForPlan = (plan: DietPlanItem) => {
    return plan.tests
      .map((name) => {
        const matched = matchTestInLab(name);
        return matched ? { rawName: name, labItem: matched } : null;
      })
      .filter((item): item is { rawName: string; labItem: LabTestItem } => item !== null);
  };

  const handleSelectPlan = (planId: string) => {
    setSelectedPlanId(planId);

    // On mobile, smoothly scroll figure into view if it is scrolled off screen
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && figureContainerRef.current) {
      const rect = figureContainerRef.current.getBoundingClientRect();
      if (rect.top < 0 || rect.bottom < 80) {
        figureContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  // Keyboard navigation for tablist
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let newIndex = index;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      newIndex = (index + 1) % DIET_PLANS.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      newIndex = (index - 1 + DIET_PLANS.length) % DIET_PLANS.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      newIndex = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      newIndex = DIET_PLANS.length - 1;
    } else {
      return;
    }

    const nextPlan = DIET_PLANS[newIndex];
    if (nextPlan) {
      handleSelectPlan(nextPlan.id);
      tabRefs.current[newIndex]?.focus();
    }
  };

  return (
    <div className="min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* ========================================================
            PAGE HEADER (NO EYEBROW LABEL AS REQUESTED)
           ======================================================== */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1815] font-normal tracking-tight leading-tight">
            What you eat shows up everywhere.
          </h1>
          <p className="text-base text-[#585048] mt-4 leading-relaxed font-normal">
            Skin, hair, energy, sugar, weight. A lot of it starts on the plate. Pick a plan to see which parts of the body it supports.
          </p>
        </div>

        {/* Compare Two Plans Toggle Bar */}
        <div className="mb-8 p-4 bg-white/70 border border-[#E2DBD0] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isCompareMode}
                onChange={(e) => setIsCompareMode(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-10 h-6 bg-[#E2DBD0] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-[#E2DBD0] after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4F5D3A]" />
              <span className="ml-3 text-xs uppercase tracking-wider font-semibold text-[#1C1815]">
                Compare two plans
              </span>
            </label>
            <span className="text-xs text-[#84796F] hidden md:inline">
              Compare body zones side by side
            </span>
          </div>

          {isCompareMode && (
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#4F5D3A]" />
                <span className="text-[#84796F]">Plan A:</span>
                <span className="font-semibold text-[#1C1815]">{selectedPlan.name}</span>
              </div>
              <span className="text-[#84796F]">vs</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#70805B]" />
                <span className="text-[#84796F]">Plan B:</span>
                <select
                  value={comparePlanBId}
                  onChange={(e) => setComparePlanBId(e.target.value)}
                  className="bg-white border border-[#E2DBD0] rounded-lg px-2.5 py-1 text-xs text-[#1C1815] font-medium focus:outline-none focus:border-[#4F5D3A]"
                  aria-label="Select Plan B to compare"
                >
                  {DIET_PLANS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.number} {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================
            MAIN LAYOUT:
            Desktop: Figure in left column and sticky
            Mobile: Figure first at max height 360px
           ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Figure (Sticky on Desktop) */}
          <div
            ref={figureContainerRef}
            className="lg:col-span-5 lg:sticky lg:top-24 self-start bg-white/70 border border-[#E2DBD0] p-6 rounded-xl"
          >
            <DietFigure
              activeZonesPlanA={selectedPlan.zones}
              activeZonesPlanB={comparePlanB.zones}
              isCompareMode={isCompareMode}
              planAName={selectedPlan.name}
              planBName={comparePlanB.name}
            />
          </div>

          {/* Right Column: 4 Plans as Numbered Editorial Rows (Tablist) */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="Diet plans"
              className="border-t border-[#E2DBD0]"
            >
              {DIET_PLANS.map((plan, idx) => {
                const isSelected = plan.id === selectedPlanId;
                const validTests = getValidTestsForPlan(plan);

                return (
                  <div key={plan.id} className="border-b border-[#E2DBD0]">
                    {/* Editorial Tab Button */}
                    <button
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      role="tab"
                      id={`tab-${plan.id}`}
                      aria-controls={`panel-${plan.id}`}
                      aria-selected={isSelected}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => handleSelectPlan(plan.id)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      className={`w-full py-6 text-left transition-colors flex items-start justify-between gap-4 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4F5D3A] ${
                        isSelected ? 'bg-transparent' : 'hover:bg-[#F7F4EE]/60'
                      }`}
                    >
                      <div className="flex items-start gap-4 sm:gap-6 min-w-0">
                        {/* Number 01 to 04 */}
                        <span
                          className={`font-mono text-xs pt-1 shrink-0 ${
                            isSelected ? 'text-[#4F5D3A] font-bold' : 'text-[#84796F]'
                          }`}
                        >
                          {plan.number}
                        </span>

                        <div>
                          <h2
                            className={`font-serif text-2xl sm:text-3xl transition-colors ${
                              isSelected
                                ? 'text-[#1C1815] font-medium'
                                : 'text-[#585048] hover:text-[#1C1815]'
                            }`}
                          >
                            {plan.name}
                          </h2>
                          <p className="text-sm text-[#585048] mt-1 leading-relaxed">
                            {plan.tagline}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`text-xs font-mono pt-1 text-[#84796F] shrink-0 transition-transform ${
                          isSelected ? 'rotate-90 text-[#4F5D3A]' : ''
                        }`}
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </button>

                    {/* Expanded Detail Panel */}
                    {isSelected && (
                      <div
                        role="tabpanel"
                        id={`panel-${plan.id}`}
                        aria-labelledby={`tab-${plan.id}`}
                        className="pb-8 pt-2 pl-8 sm:pl-12 space-y-7"
                      >
                        {/* 1. Who it is for */}
                        <div className="space-y-1.5">
                          <span className="text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold block">
                            Who it is for
                          </span>
                          <p className="text-sm text-[#1C1815] leading-relaxed">
                            {plan.who}
                          </p>
                        </div>

                        {/* 2. Supports (List of Zone Names) */}
                        <div className="space-y-2">
                          <span className="text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold block">
                            Supports
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {plan.zones.map((zoneId) => (
                              <span
                                key={zoneId}
                                className="px-3 py-1 bg-[#F0F3EC] border border-[#4F5D3A]/25 text-xs text-[#1C1815] rounded-lg"
                              >
                                {ZONE_LABELS[zoneId]}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* 3. Foods to include */}
                        <div className="space-y-2">
                          <span className="text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold block">
                            Foods to include
                          </span>
                          <ul className="space-y-1.5 text-sm text-[#585048]">
                            {plan.include.map((item, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-[#4F5D3A] font-bold text-xs pt-1 shrink-0">
                                  +
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* 4. Go easy on */}
                        <div className="space-y-2">
                          <span className="text-xs uppercase tracking-widest text-[#84796F] font-semibold block">
                            Go easy on
                          </span>
                          <ul className="space-y-1.5 text-sm text-[#585048]">
                            {plan.goEasy.map((item, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-[#84796F] text-xs pt-1 shrink-0">
                                  ·
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* 5. A sample day */}
                        <div className="space-y-3">
                          <span className="text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold block">
                            A sample day
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            <div className="p-3.5 bg-white border border-[#E2DBD0] rounded-xl">
                              <span className="font-semibold text-[#1C1815] block mb-1">
                                Morning
                              </span>
                              <p className="text-[#585048] leading-relaxed">
                                {plan.sampleDay.morning}
                              </p>
                            </div>
                            <div className="p-3.5 bg-white border border-[#E2DBD0] rounded-xl">
                              <span className="font-semibold text-[#1C1815] block mb-1">
                                Lunch
                              </span>
                              <p className="text-[#585048] leading-relaxed">
                                {plan.sampleDay.lunch}
                              </p>
                            </div>
                            <div className="p-3.5 bg-white border border-[#E2DBD0] rounded-xl">
                              <span className="font-semibold text-[#1C1815] block mb-1">
                                Evening
                              </span>
                              <p className="text-[#585048] leading-relaxed">
                                {plan.sampleDay.evening}
                              </p>
                            </div>
                            <div className="p-3.5 bg-white border border-[#E2DBD0] rounded-xl">
                              <span className="font-semibold text-[#1C1815] block mb-1">
                                Dinner
                              </span>
                              <p className="text-[#585048] leading-relaxed">
                                {plan.sampleDay.dinner}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* 6. Good to know */}
                        <div className="p-4 bg-[#F7F4EE] border border-[#E2DBD0] rounded-xl text-xs space-y-1">
                          <span className="font-semibold text-[#1C1815] uppercase tracking-wider text-[11px] block">
                            Good to know
                          </span>
                          <p className="text-[#585048] leading-relaxed">
                            {plan.note}
                          </p>
                        </div>

                        {/* 7. Tests that help */}
                        {validTests.length > 0 && (
                          <div className="space-y-3 pt-2">
                            <span className="text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold block">
                              Tests that help
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {validTests.map((t) => (
                                <a
                                  key={t.labItem.id}
                                  href={`#/lab#${t.labItem.id}`}
                                  className="px-3 py-1.5 bg-white border border-[#E2DBD0] text-xs text-[#1C1815] hover:border-[#4F5D3A] hover:text-[#4F5D3A] transition-colors rounded-lg inline-flex items-center gap-1.5"
                                  title={`View details of ${t.labItem.name} on Pathology Lab page`}
                                >
                                  <span>{t.rawName}</span>
                                  <span className="text-[10px] text-[#84796F]">↗</span>
                                </a>
                              ))}
                            </div>
                            <div className="pt-1">
                              <a
                                href={`#/book?concern=Lab%20test&tests=${encodeURIComponent(
                                  validTests.map((t) => t.labItem.name).join(', ')
                                )}`}
                                className="inline-block px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#1C1815] bg-white border border-[#E2DBD0] hover:bg-[#EFE9DE] transition-colors rounded-xl shadow-xs"
                              >
                                Book these tests →
                              </a>
                            </div>
                          </div>
                        )}

                        {/* 8. Plan CTA Button */}
                        <div className="pt-4 border-t border-[#E2DBD0]">
                          <a
                            href="#/book?concern=Diet%20consultation"
                            className="inline-block px-6 py-3 text-xs uppercase tracking-wider font-semibold text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors rounded-xl shadow-xs"
                          >
                            Book a diet consultation →
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ========================================================
            CLOSING BLOCK
           ======================================================== */}
        <section className="mt-20 sm:mt-28 pt-12 border-t border-[#E2DBD0]">
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1815] font-normal tracking-tight">
              Your plan is made for you.
            </h2>
            <p className="text-sm text-[#585048] mt-3 leading-relaxed">
              These plans are general guidance. Your own plan is made after a consultation, because age, medicines, pregnancy, kidney problems and other conditions can change what is right for you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#/book?concern=Diet%20consultation"
                className="px-6 py-3 text-xs uppercase tracking-wider font-semibold text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors rounded-xl shadow-xs"
              >
                Book a diet consultation →
              </a>
              <a
                href={`tel:${CLINIC_CONFIG.phoneTel}`}
                className="text-xs uppercase tracking-wider font-semibold text-[#585048] hover:text-[#4F5D3A] transition-colors underline underline-offset-4 decoration-[#84796F]/40 hover:decoration-[#4F5D3A]"
              >
                Call 090967 55387
              </a>
            </div>
          </div>
        </section>

        {/* Disclaimer Line */}
        <div className="mt-16 pt-6 border-t border-[#E2DBD0]/60 text-xs text-[#84796F] text-center">
          Information on this site is for general awareness and does not replace a medical consultation.
        </div>
      </div>
    </div>
  );
};
