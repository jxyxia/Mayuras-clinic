import React, { useState } from 'react';
import { LAB_TESTS_DATA, LAB_FAQS, LAB_NAME, LAB_COLLECTION_NOTE, WHATSAPP_NUMBER } from '../config/clinicData';
import { SIZES } from '../utils/images';
import { ClinicPhoto } from '../components/ClinicPhoto';
import { AppLink } from '../utils/router';
import { Reveal, AccordionContent } from '../components/Reveal';

export const LabPage: React.FC = () => {
  const [selectedPanel, setSelectedPanel] = useState<string>('all');
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const panels = [
    { id: 'all', label: 'All Tests (22)' },
    { id: 'hair', label: 'Hair Fall Panel (8)' },
    { id: 'hormonal', label: 'Hormonal & PCOS (4)' },
    { id: 'metabolic', label: 'Diabetes & Metabolic (4)' },
    { id: 'allergy', label: 'Allergy & Immunity (3)' },
    { id: 'infection', label: 'Infection & Scrapings (3)' },
    { id: 'general', label: 'General Health (4)' },
  ];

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
        {/* Header Title */}
        <Reveal variant="up" immediate className="max-w-2xl mb-10">
          <div className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold mb-2">
            In-House Diagnostics · {LAB_NAME}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[var(--ink)] font-normal tracking-tight">
            The lab at our clinic. Answers from the same visit.
          </h1>
          <p className="text-base text-[var(--ink-soft)] mt-4 leading-relaxed font-normal">
            Many skin and hair problems have root causes inside the body, such as iron levels, thyroid balance, hormones, or allergies. Dr. Mayura may suggest blood tests alongside topical care so we address what is causing the issue.
          </p>
        </Reveal>

        {/* Full-width overview image */}
        <div className="mb-12">
          <Reveal variant="image">
            <ClinicPhoto
              src="/images/lab-overview.webp"
              alt="Pathology lab counter with biochemistry, serology and clinical pathology sections"
              width={1600}
              height={1200}
              aspect="3:2"
              loading="lazy"
              objectPosition="center"
              sizes={SIZES.wide}
              className="photo-depth w-full max-h-[500px] rounded-2xl shadow-[var(--shadow-md)]"
              fallbackLabel="The Lab"
              fallbackSublabel="Pathology counter overview"
            />
          </Reveal>
          <p className="mt-2.5 text-xs text-[var(--ink-soft)]">
            Pathology lab counter with biochemistry, serology and clinical pathology sections.
          </p>
        </div>

        {/* Quiet 4-part strip: Four sections of the lab */}
        <div className="mb-14 pb-12 border-b border-[var(--line)]">
          <Reveal variant="up" className="max-w-2xl mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl text-[var(--ink)] font-normal tracking-tight">
              Four sections of the lab
            </h2>
            <p className="text-xs text-[var(--ink-soft)] mt-1.5">
              Specialized testing sections within {LAB_NAME} at our clinic.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 surface-card divide-y sm:divide-y-0 sm:divide-x divide-[var(--line-soft)] rounded-2xl overflow-hidden">
            {/* 1. Haematology */}
            <Reveal variant="up" staggerIndex={0} className="p-5 flex flex-col justify-between">
              <div>
                <div className="motion-img-frame mb-4 overflow-hidden rounded-xl">
                  <ClinicPhoto
                    src="/images/lab-analyzer.webp"
                    alt="Haematology analyzer station"
                    width={1200}
                    height={1600}
                    aspect="4:5"
                    sizes={SIZES.third}
                    loading="lazy"
                    objectPosition="center bottom"
                    className="w-full border-0"
                    fallbackLabel="Haematology Analyzer"
                    fallbackSublabel="Blood counts station"
                  />
                </div>
                <h3 className="font-serif text-lg font-medium text-[var(--ink)] mb-1.5">
                  Haematology
                </h3>
                <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                  Automated counters for blood counts, hemoglobin levels, and platelet monitoring.
                </p>
              </div>
            </Reveal>

            {/* 2. Biochemistry */}
            <Reveal
              variant="up"
              staggerIndex={1}
              className="p-5 flex flex-col justify-between border-t sm:border-t-0 border-[var(--line)]"
            >
              <div>
                <div className="motion-img-frame mb-4 overflow-hidden rounded-xl">
                  <ClinicPhoto
                    src="/images/lab-biochemistry.webp"
                    alt="Biochemistry analyzer with sample racks"
                    width={1600}
                    height={1200}
                    aspect="4:5"
                    sizes={SIZES.third}
                    loading="lazy"
                    objectPosition="center bottom"
                    className="w-full border-0"
                    fallbackLabel="Biochemistry Analyzer"
                    fallbackSublabel="Metabolic testing bench"
                  />
                </div>
                <h3 className="font-serif text-lg font-medium text-[var(--ink)] mb-1.5">
                  Biochemistry
                </h3>
                <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                  Precision photometric analyzer for sugar, lipids, liver and kidney tests.
                </p>
              </div>
            </Reveal>

            {/* 3. Serology */}
            <Reveal
              variant="up"
              staggerIndex={2}
              className="p-5 flex flex-col justify-between border-t lg:border-t-0 border-[var(--line)]"
            >
              <div>
                <div className="motion-img-frame mb-4 overflow-hidden rounded-xl">
                  <ClinicPhoto
                    src="/images/lab-serology.webp"
                    alt="Serology testing bench and centrifuge"
                    width={1600}
                    height={1200}
                    aspect="4:5"
                    sizes={SIZES.third}
                    loading="lazy"
                    objectPosition="center"
                    className="w-full border-0"
                    fallbackLabel="Serology Bench"
                    fallbackSublabel="Immunity markers setup"
                  />
                </div>
                <h3 className="font-serif text-lg font-medium text-[var(--ink)] mb-1.5">
                  Serology
                </h3>
                <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                  Targeted evaluations for immunity and allergy markers, including antibody screening.
                </p>
              </div>
            </Reveal>

            {/* 4. Clinical Pathology */}
            <Reveal
              variant="up"
              staggerIndex={3}
              className="p-5 flex flex-col justify-between border-t lg:border-t-0 border-[var(--line)]"
            >
              <div>
                <div className="motion-img-frame mb-4 overflow-hidden rounded-xl">
                  <ClinicPhoto
                    src="/images/lab-serology.webp"
                    alt="Clinical pathology station and slide preparation"
                    width={1600}
                    height={1200}
                    aspect="4:5"
                    sizes={SIZES.third}
                    loading="lazy"
                    objectPosition="center"
                    className="w-full border-0"
                    fallbackLabel="Clinical Pathology"
                    fallbackSublabel="Routine microscopy station"
                  />
                </div>
                <h3 className="font-serif text-lg font-medium text-[var(--ink)] mb-1.5">
                  Clinical Pathology
                </h3>
                <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                  Centrifuge and microscope stations for urine and routine tests, as well as fungal skin scrapings.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* "Before You Come" Guidance (--bg-alt, no box-in-box) */}
        <Reveal variant="up" className="p-6 sm:p-8 bg-[var(--bg-alt)] border border-[var(--line-soft)] rounded-2xl mb-12">
          <h2 className="font-serif text-2xl text-[var(--ink)] font-normal mb-3">
            Before you come for sample collection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-[var(--ink-soft)] leading-relaxed pt-2">
            <div>
              <strong className="block text-[var(--ink)] font-medium mb-1">Fasting Instructions</strong>
              Fasting for 8 to 10 hours is needed only for blood sugar, lipid profiles, and certain hormone tests. Drinking plain water is completely fine.
            </div>
            <div>
              <strong className="block text-[var(--ink)] font-medium mb-1">Previous Reports</strong>
              Bring any recent blood tests, scans, or prescriptions from the past 6 to 12 months. This helps us avoid repeating tests you already have.
            </div>
            <div>
              <strong className="block text-[var(--ink)] font-medium mb-1">Collection Timings</strong>
              {LAB_COLLECTION_NOTE.trim()
                ? LAB_COLLECTION_NOTE
                : 'Please call the clinic to confirm sample collection timings.'}
            </div>
          </div>
        </Reveal>

        {/* Selected Tests Action Bar */}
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
              <span className="text-xs font-semibold text-[var(--ink)]">
                Selected tests:
              </span>
              <span className="text-xs font-mono text-[var(--accent)] font-semibold">
                {selectedTests.length} chosen
              </span>
              {selectedTests.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedTests([])}
                  className="motion-link text-xs text-[var(--accent)] underline decoration-[var(--accent)] decoration-1 underline-offset-4 hover:text-[var(--accent-hover)] cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <AppLink
                to={bookingUrl}
                className="motion-btn inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] btn-sheen transition-colors border border-[var(--accent)] rounded-xl"
              >
                <span>
                  {selectedTests.length > 0 ? `Book selected tests (${selectedTests.length})` : 'Book a test'}
                </span>
                <span className="btn-arrow">→</span>
              </AppLink>
            </div>
          </div>
        </div>

        {/* Panel Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
          {panels.map((p) => {
            const active = selectedPanel === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPanel(p.id)}
                className={`motion-btn whitespace-nowrap px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-all border rounded-xl cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                    : 'bg-[var(--field)] text-[var(--ink-soft)] border-[var(--line)] hover:bg-[var(--bg-alt)]'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        {/* Lab Tests Table */}
        <div className="surface-card overflow-hidden mb-16 rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="band-deep border-b border-[var(--line-deep)] bg-[var(--bg-deep)] text-xs uppercase tracking-wider text-[var(--on-deep)] font-semibold">
                  <th className="py-3 px-4 w-12 text-center">Select</th>
                  <th className="py-3 px-4 min-w-[200px]">Test Name & Panel</th>
                  <th className="py-3 px-4 min-w-[280px]">What it checks</th>
                  <th className="py-3 px-4 w-32">Fasting</th>
                  <th className="py-3 px-4 w-28 text-right">Sample</th>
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
                        isChecked ? 'bg-[var(--bg-alt)]' : 'hover:bg-[var(--bg)]'
                      }`}
                    >
                      {/* Accessible custom checkbox with 200ms SVG checkmark stroke draw */}
                      <td className="py-3.5 px-4 text-center">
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
                            className={`w-4 h-4 rounded-sm border flex items-center justify-center transition-colors duration-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--accent)] peer-focus-visible:outline-offset-2 ${
                              isChecked
                                ? 'bg-[var(--accent)] border-[var(--accent)]'
                                : 'bg-[var(--field)] border-[var(--line)]'
                            }`}
                          >
                            <svg className="w-3 h-3" viewBox="0 0 16 16" fill="none">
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
                      <td className="py-3.5 px-4">
                        <div className="row-title font-serif text-base text-[var(--ink)] font-medium">
                          {test.name}
                        </div>
                        <div className="text-xs text-[var(--ink-soft)] mt-0.5">
                          {test.categoryLabel}
                        </div>
                      </td>

                      {/* What it checks */}
                      <td className="py-3.5 px-4 text-sm text-[var(--ink-soft)] leading-relaxed">
                        <p>{test.checks}</p>
                        {test.partnerLabNote && (
                          <p className="text-xs text-[var(--accent)] mt-1 italic">
                            * {test.partnerLabNote}
                          </p>
                        )}
                      </td>

                      {/* Fasting Needed */}
                      <td className="py-3.5 px-4 text-xs font-mono">
                        {test.fastingRequired ? (
                          <span className="text-[var(--accent)] font-medium">Yes (8–10 hrs)</span>
                        ) : (
                          <span className="text-[var(--ink-soft)]">Not required</span>
                        )}
                      </td>

                      {/* Sample Type */}
                      <td className="py-3.5 px-4 text-xs text-[var(--ink-soft)] text-right font-mono">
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
          <div className="mb-8">
            <h2 className="font-serif text-3xl text-[var(--ink)] font-normal">
              Frequently asked questions about lab tests
            </h2>
          </div>

          <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {LAB_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={index} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between text-left text-base text-[var(--ink)] font-serif hover:text-[var(--accent)] transition-colors py-1 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span className="font-mono text-sm ml-4 text-[var(--ink-soft)]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  <AccordionContent isOpen={isOpen}>
                    <div className="pt-2 pb-2 text-sm text-[var(--ink-soft)] leading-relaxed max-w-2xl">
                      {faq.a}
                    </div>
                  </AccordionContent>
                </div>
              );
            })}
          </div>

          {/* Contact for lab prescription */}
          <div className="mt-8 flex items-center gap-4 text-xs text-[var(--ink-soft)]">
            <span>Have a specific test prescription?</span>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hello Dr. Mayura, I would like to inquire about getting a specific laboratory test done.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="motion-link motion-btn text-[var(--accent)] font-medium underline decoration-[var(--accent)] decoration-1 underline-offset-4 hover:text-[var(--accent-hover)] inline-flex items-center gap-1"
            >
              <span>Send prescription on WhatsApp</span>
              <span className="btn-arrow">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

