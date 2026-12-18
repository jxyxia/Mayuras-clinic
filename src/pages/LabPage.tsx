import React, { useRef, useState } from 'react';
import { LAB_TESTS_DATA, LAB_FAQS, LAB_NAME, LAB_COLLECTION_NOTE, WHATSAPP_NUMBER } from '../config/clinicData';
import { SIZES } from '../utils/images';
import { ClinicPhoto } from '../components/ClinicPhoto';
import { AppLink } from '../utils/router';
import { Reveal } from '../components/Reveal';
import { FaqList } from '../components/look/FaqList';
import { TestTube } from '../components/look/TestTube';
import { prefersReducedMotion } from '../utils/motion';

export const LabPage: React.FC = () => {
  const [selectedPanel, setSelectedPanel] = useState<string>('all');
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const listRef = useRef<HTMLDivElement>(null);

  const groups = [
    { id: 'hair', name: 'Hair Fall Panel' },
    { id: 'hormonal', name: 'Hormonal & PCOS' },
    { id: 'metabolic', name: 'Diabetes & Metabolic' },
    { id: 'allergy', name: 'Allergy & Immunity' },
    { id: 'infection', name: 'Infection & Scrapings' },
    { id: 'general', name: 'General Health' },
  ].map((g) => ({ ...g, count: LAB_TESTS_DATA.filter((t) => t.category === g.id).length }));

  const pickFromTube = (id: string) => {
    setSelectedPanel(id);
    listRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };

  const filteredTests = LAB_TESTS_DATA.filter((test) => {
    return selectedPanel === 'all' || test.category === selectedPanel;
  });

  const toggleTest = (testName: string) => {
    setSelectedTests((prev) =>
      prev.includes(testName) ? prev.filter((t) => t !== testName) : [...prev, testName]
    );
  };

  const bookingUrl =
    selectedTests.length > 0
      ? `/book?service=lab-test&concern=Lab+test&tests=${encodeURIComponent(selectedTests.join(', '))}`
      : `/book?service=lab-test&concern=Lab+test`;

  return (
    <div className="min-h-screen py-12 sm:py-16 bg-[var(--bg)]">
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Title, with the test tube beside it */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16 sm:mb-24">
          <Reveal variant="up" immediate className="lg:col-span-6">
            <h1 className="page-title">The lab at our clinic. Answers from the same visit.</h1>
            <p className="page-lead">
              Many skin and hair problems have root causes inside the body, such as iron levels, thyroid balance, hormones, or allergies. Dr. Mayura may suggest blood tests alongside topical care so we address what is causing the issue.
            </p>
            <p className="mt-4 text-base text-[var(--ink-mid)]">In-house diagnostics: {LAB_NAME}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <AppLink to={bookingUrl} className="lens-btn">Book a test</AppLink>
              <button type="button" className="quiet-link" onClick={() => pickFromTube('all')}>See all tests</button>
            </div>
          </Reveal>
          <div className="lg:col-span-6">
            <TestTube groups={groups} active={selectedPanel} onPick={pickFromTube} />
          </div>
        </div>

        {/* Full-width overview image */}
        <div className="mb-12">
          <Reveal variant="focus">
            <ClinicPhoto
              src="/images/lab-overview.webp"
              alt="Pathology lab counter with biochemistry, serology and clinical pathology sections"
              width={1600}
              height={1200}
              aspect="3:2"
              loading="lazy"
              objectPosition="center"
              sizes={SIZES.wide}
              className="w-full max-h-[560px] !border-0 !rounded-[28px]"
              fallbackLabel="The Lab"
              fallbackSublabel="Pathology counter overview"
            />
          </Reveal>
          <p className="mt-3 text-sm text-[var(--ink-mid)]">
            Pathology lab counter with biochemistry, serology and clinical pathology sections.
          </p>
        </div>

        {/* Quiet 4-part strip: Four sections of the lab */}
        <div className="mb-20 sm:mb-28">
          <Reveal variant="up" className="max-w-2xl mb-6">
            <h2 className="section-title">
              Four sections of the lab
            </h2>
            <p className="text-base text-[var(--ink-mid)] mt-3">
              Specialized testing sections within {LAB_NAME} at our clinic.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10">
            {/* 1. Haematology */}
            <Reveal variant="focus" delay={0 * 90}>
              <div>
                <div className="motion-img-frame mb-4 overflow-hidden rounded-[22px]">
                  <ClinicPhoto
                    src="/images/lab-analyzer.webp"
                    alt="Haematology analyzer station"
                    width={1200}
                    height={1600}
                    aspect="4:5"
                    sizes={SIZES.third}
                    loading="lazy"
                    objectPosition="center bottom"
                    className="w-full !border-0"
                    fallbackLabel="Haematology Analyzer"
                    fallbackSublabel="Blood counts station"
                  />
                </div>
                <h3 className="font-serif text-2xl text-[var(--ink)] mb-1.5">
                  Haematology
                </h3>
                <p className="text-base text-[var(--ink-mid)] leading-relaxed">
                  Automated counters for blood counts, hemoglobin levels, and platelet monitoring.
                </p>
              </div>
            </Reveal>

            {/* 2. Biochemistry */}
            <Reveal
              variant="focus"
              delay={1 * 90}
            >
              <div>
                <div className="motion-img-frame mb-4 overflow-hidden rounded-[22px]">
                  <ClinicPhoto
                    src="/images/lab-biochemistry.webp"
                    alt="Biochemistry analyzer with sample racks"
                    width={1600}
                    height={1200}
                    aspect="4:5"
                    sizes={SIZES.third}
                    loading="lazy"
                    objectPosition="center bottom"
                    className="w-full !border-0"
                    fallbackLabel="Biochemistry Analyzer"
                    fallbackSublabel="Metabolic testing bench"
                  />
                </div>
                <h3 className="font-serif text-2xl text-[var(--ink)] mb-1.5">
                  Biochemistry
                </h3>
                <p className="text-base text-[var(--ink-mid)] leading-relaxed">
                  Precision photometric analyzer for sugar, lipids, liver and kidney tests.
                </p>
              </div>
            </Reveal>

            {/* 3. Serology */}
            <Reveal
              variant="focus"
              delay={2 * 90}
            >
              <div>
                <div className="motion-img-frame mb-4 overflow-hidden rounded-[22px]">
                  <ClinicPhoto
                    src="/images/lab-serology.webp"
                    alt="Serology testing bench and centrifuge"
                    width={1600}
                    height={1200}
                    aspect="4:5"
                    sizes={SIZES.third}
                    loading="lazy"
                    objectPosition="center"
                    className="w-full !border-0"
                    fallbackLabel="Serology Bench"
                    fallbackSublabel="Immunity markers setup"
                  />
                </div>
                <h3 className="font-serif text-2xl text-[var(--ink)] mb-1.5">
                  Serology
                </h3>
                <p className="text-base text-[var(--ink-mid)] leading-relaxed">
                  Targeted evaluations for immunity and allergy markers, including antibody screening.
                </p>
              </div>
            </Reveal>

            {/* 4. Clinical Pathology */}
            <Reveal
              variant="focus"
              delay={3 * 90}
            >
              <div>
                <div className="motion-img-frame mb-4 overflow-hidden rounded-[22px]">
                  <ClinicPhoto
                    src="/images/lab-serology.webp"
                    alt="Clinical pathology station and slide preparation"
                    width={1600}
                    height={1200}
                    aspect="4:5"
                    sizes={SIZES.third}
                    loading="lazy"
                    objectPosition="center"
                    className="w-full !border-0"
                    fallbackLabel="Clinical Pathology"
                    fallbackSublabel="Routine microscopy station"
                  />
                </div>
                <h3 className="font-serif text-2xl text-[var(--ink)] mb-1.5">
                  Clinical Pathology
                </h3>
                <p className="text-base text-[var(--ink-mid)] leading-relaxed">
                  Centrifuge and microscope stations for urine and routine tests, as well as fungal skin scrapings.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* "Before You Come" Guidance (--bg-alt, no box-in-box) */}
        <Reveal variant="up" className="p-6 sm:p-10 bg-[var(--bg-alt)] rounded-[28px] mb-16 sm:mb-24">
          <h2 className="section-title mb-5">
            Before you come for sample collection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-base text-[var(--ink-mid)] leading-relaxed pt-2">
            <div>
              <strong className="block text-[var(--ink)] font-semibold mb-1">Fasting Instructions</strong>
              Fasting for 8 to 10 hours is needed only for blood sugar, lipid profiles, and certain hormone tests. Drinking plain water is completely fine.
            </div>
            <div>
              <strong className="block text-[var(--ink)] font-semibold mb-1">Previous Reports</strong>
              Bring any recent blood tests, scans, or prescriptions from the past 6 to 12 months. This helps us avoid repeating tests you already have.
            </div>
            <div>
              <strong className="block text-[var(--ink)] font-semibold mb-1">Collection Timings</strong>
              {LAB_COLLECTION_NOTE.trim()
                ? LAB_COLLECTION_NOTE
                : 'Please call the clinic to confirm sample collection timings.'}
            </div>
          </div>
        </Reveal>

        {/* Selected Tests Action Bar */}
        <div ref={listRef} className="scroll-mt-20" />
        <div
          className={`sticky top-20 z-30 bg-[var(--bg)] border-b border-[var(--line)] py-3.5 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 motion-bar-reveal`}
        >
          <div
            key={selectedTests.length > 0 ? 'has-selected' : 'empty-selected'}
            className={`flex flex-wrap items-center justify-between gap-4 ${
              selectedTests.length > 0 ? 'motion-panel-slide' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-base text-[var(--ink)]">
                Selected tests: <strong className="font-semibold tabular-nums text-[var(--accent)]">{selectedTests.length}</strong>
              </span>
              {selectedTests.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedTests([])}
                  className="quiet-link"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <AppLink to={bookingUrl} className="lens-btn lens-btn-sm">
                {selectedTests.length > 0 ? `Book selected tests (${selectedTests.length})` : 'Book a test'}
              </AppLink>
            </div>
          </div>
        </div>

        {/* Panel Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto py-1 -mx-4 px-4 sm:mx-0 sm:px-0.5 sm:flex-wrap mb-6 no-scrollbar">
          {[{ id: 'all', name: 'All tests', count: LAB_TESTS_DATA.length }, ...groups].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPanel(p.id)}
              aria-pressed={selectedPanel === p.id}
              className="pill"
            >
              {p.name} ({p.count})
            </button>
          ))}
        </div>

        {/* Lab Tests Table */}
        <div className="mb-20 sm:mb-28">
          <div>
            <table className="lab-table w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--line)] text-sm text-[var(--ink-mid)]">
                  <th className="py-3 px-4 font-medium w-12 text-center">Select</th>
                  <th className="py-3 px-4 font-medium ">Test Name & Panel</th>
                  <th className="py-3 px-4 font-medium ">What it checks</th>
                  <th className="py-3 px-4 font-medium w-32">Fasting</th>
                  <th className="py-3 px-4 font-medium w-28 text-right">Sample</th>
                </tr>
              </thead>
              <tbody key={selectedPanel} className="divide-y divide-[var(--line)] text-sm motion-crossfade-250">
                {filteredTests.map((test, idx) => {
                  const isChecked = selectedTests.includes(test.name);
                  return (
                    <tr
                      key={test.id}
                      id={test.id}
                      onClick={() => toggleTest(test.name)}
                      style={
                        {
                          '--row-delay': `${Math.min(idx, 7) * 20}ms`,
                        } as React.CSSProperties
                      }
                      className={`motion-row motion-row-enter scroll-mt-28 cursor-pointer transition-colors ${
                        isChecked ? 'bg-[var(--bg-alt)]' : 'hover:bg-[color-mix(in_srgb,var(--bg-alt)_45%,transparent)]'
                      }`}
                    >
                      {/* Accessible custom checkbox with 200ms SVG checkmark stroke draw */}
                      <td className="lab-pick py-4 px-4 text-center">
                        <span className="relative inline-flex items-center justify-center">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}} // handled by row click
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleTest(test.name);
                            }}
                            className="sr-only peer"
                            aria-label={`Select ${test.name}`}
                          />
                          <span
                            aria-hidden="true"
                            className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors duration-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--accent)] peer-focus-visible:outline-offset-2 ${
                              isChecked
                                ? 'bg-[var(--accent)] border-[var(--accent)]'
                                : 'bg-[var(--field)] border-[var(--line)]'
                            }`}
                          >
                            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                              <path
                                d="M3.5 8.5L6.5 11.5L12.5 4.5"
                                stroke="var(--accent-ink)"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className={`motion-check-path ${
                                  isChecked ? 'motion-check-path-checked' : ''
                                }`}
                              />
                            </svg>
                          </span>
                        </span>
                      </td>

                      {/* Name & Category */}
                      <td className="lab-name py-4 px-4">
                        <div className="row-title font-serif text-xl leading-snug text-[var(--ink)]">
                          {test.name}
                        </div>
                        <div className="text-sm text-[var(--ink-mid)] mt-0.5">
                          {test.categoryLabel}
                        </div>
                      </td>

                      {/* What it checks */}
                      <td className="lab-checks py-4 px-4 text-base text-[var(--ink-mid)] leading-relaxed">
                        <p>{test.checks}</p>
                        {test.partnerLabNote && (
                          <p className="text-sm text-[var(--accent)] mt-1">
                            * {test.partnerLabNote}
                          </p>
                        )}
                      </td>

                      {/* Fasting Needed */}
                      <td className="lab-fasting py-4 px-4 text-sm">
                        {test.fastingRequired ? (
                          <span className="text-[var(--accent)] font-medium">Yes (8–10 hrs)</span>
                        ) : (
                          <span className="text-[var(--ink-mid)]">Not required</span>
                        )}
                      </td>

                      {/* Sample Type */}
                      <td className="lab-sample py-4 px-4 text-sm text-[var(--ink-mid)] text-right">
                        {test.sampleType}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <Reveal variant="up" className="pt-8 max-w-3xl">
          <h2 className="section-title mb-7">Frequently asked questions about lab tests</h2>
          <FaqList items={LAB_FAQS} />

          {/* Contact for lab prescription */}
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 text-base text-[var(--ink-mid)]">
            <span>Have a specific test prescription?</span>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hello Dr. Mayura, I would like to inquire about getting a specific laboratory test done.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="quiet-link"
            >
              Send prescription on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

