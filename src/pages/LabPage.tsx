import React, { useState } from 'react';
import { LAB_TESTS_DATA, LAB_FAQS, LAB_NAME, LAB_COLLECTION_NOTE } from '../config/clinicData';
import { ClinicPhoto } from '../components/ClinicPhoto';
import { AppLink } from '../utils/router';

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
    <div className="min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Header Title */}
        <div className="max-w-2xl mb-10">
          <div className="text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold mb-2">
            In-House Diagnostics · {LAB_NAME}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1C1815] font-normal tracking-tight">
            The lab at our clinic. Answers from the same visit.
          </h1>
          <p className="text-base text-[#585048] mt-4 leading-relaxed font-normal">
            Many skin and hair problems have root causes inside the body, such as iron levels, thyroid balance, hormones, or allergies. Dr. Mayura may suggest blood tests alongside topical care so we address what is causing the issue.
          </p>
        </div>

        {/* Full-width overview image */}
        <div className="mb-12">
          <ClinicPhoto
            src="/images/lab-overview.webp"
            alt="Pathology lab counter with biochemistry, serology and clinical pathology sections"
            width={1600}
            height={1200}
            aspect="3:2"
            loading="lazy"
            objectPosition="center"
            className="w-full max-h-[500px] rounded-xl shadow-xs"
            fallbackLabel="The Lab"
            fallbackSublabel="Pathology counter overview"
          />
          <p className="mt-2.5 text-xs text-[#84796F]">
            Pathology lab counter with biochemistry, serology and clinical pathology sections.
          </p>
        </div>

        {/* Quiet 4-part strip: Four sections of the lab */}
        <div className="mb-14 pb-12 border-b border-[#E2DBD0]">
          <div className="max-w-2xl mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1815] font-normal tracking-tight">
              Four sections of the lab
            </h2>
            <p className="text-xs text-[#585048] mt-1.5">
              Specialized testing sections within {LAB_NAME} at our clinic.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E2DBD0] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E2DBD0] rounded-xl overflow-hidden shadow-xs">
            {/* 1. Haematology */}
            <div className="p-5 flex flex-col justify-between">
              <div>
                <div className="mb-4 overflow-hidden rounded-xl border border-[#E2DBD0]">
                  <ClinicPhoto
                    src="/images/lab-analyzer.webp"
                    alt="Haematology analyzer station"
                    width={1200}
                    height={1600}
                    aspect="4:5"
                    loading="lazy"
                    objectPosition="center bottom"
                    className="w-full border-0"
                    fallbackLabel="Haematology Analyzer"
                    fallbackSublabel="Blood counts station"
                  />
                </div>
                <h3 className="font-serif text-lg font-medium text-[#1C1815] mb-1.5">
                  Haematology
                </h3>
                <p className="text-xs text-[#585048] leading-relaxed">
                  Automated counters for blood counts, hemoglobin levels, and platelet monitoring.
                </p>
              </div>
            </div>

            {/* 2. Biochemistry */}
            <div className="p-5 flex flex-col justify-between border-t sm:border-t-0 border-[#E2DBD0]">
              <div>
                <div className="mb-4 overflow-hidden rounded-xl border border-[#E2DBD0]">
                  <ClinicPhoto
                    src="/images/lab-biochemistry.webp"
                    alt="Biochemistry analyzer with sample racks"
                    width={1600}
                    height={1200}
                    aspect="4:5"
                    loading="lazy"
                    objectPosition="center bottom"
                    className="w-full border-0"
                    fallbackLabel="Biochemistry Analyzer"
                    fallbackSublabel="Metabolic testing bench"
                  />
                </div>
                <h3 className="font-serif text-lg font-medium text-[#1C1815] mb-1.5">
                  Biochemistry
                </h3>
                <p className="text-xs text-[#585048] leading-relaxed">
                  Precision photometric analyzer for sugar, lipids, liver and kidney tests.
                </p>
              </div>
            </div>

            {/* 3. Serology */}
            <div className="p-5 flex flex-col justify-between border-t lg:border-t-0 border-[#E2DBD0]">
              <div>
                <div className="mb-4 overflow-hidden rounded-xl border border-[#E2DBD0]">
                  <ClinicPhoto
                    src="/images/lab-serology.webp"
                    alt="Serology testing bench and centrifuge"
                    width={1600}
                    height={1200}
                    aspect="4:5"
                    loading="lazy"
                    objectPosition="center"
                    className="w-full border-0"
                    fallbackLabel="Serology Bench"
                    fallbackSublabel="Immunity markers setup"
                  />
                </div>
                <h3 className="font-serif text-lg font-medium text-[#1C1815] mb-1.5">
                  Serology
                </h3>
                <p className="text-xs text-[#585048] leading-relaxed">
                  Targeted evaluations for immunity and allergy markers, including antibody screening.
                </p>
              </div>
            </div>

            {/* 4. Clinical Pathology */}
            <div className="p-5 flex flex-col justify-between border-t lg:border-t-0 border-[#E2DBD0]">
              <div>
                <div className="mb-4 overflow-hidden rounded-xl border border-[#E2DBD0]">
                  <ClinicPhoto
                    src="/images/lab-serology.webp"
                    alt="Clinical pathology station and slide preparation"
                    width={1600}
                    height={1200}
                    aspect="4:5"
                    loading="lazy"
                    objectPosition="center"
                    className="w-full border-0"
                    fallbackLabel="Clinical Pathology"
                    fallbackSublabel="Routine microscopy station"
                  />
                </div>
                <h3 className="font-serif text-lg font-medium text-[#1C1815] mb-1.5">
                  Clinical Pathology
                </h3>
                <p className="text-xs text-[#585048] leading-relaxed">
                  Centrifuge and microscope stations for urine and routine tests, as well as fungal skin scrapings.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* "Before You Come" Guidance (Clean whitespace, no box-in-box) */}
        <div className="py-8 border-y border-[#E2DBD0] mb-12">
          <h2 className="font-serif text-2xl text-[#1C1815] font-normal mb-3">
            Before you come for sample collection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-[#585048] leading-relaxed pt-2">
            <div>
              <strong className="block text-[#1C1815] font-medium mb-1">Fasting Instructions</strong>
              Fasting for 8 to 10 hours is needed only for blood sugar, lipid profiles, and certain hormone tests. Drinking plain water is completely fine.
            </div>
            <div>
              <strong className="block text-[#1C1815] font-medium mb-1">Previous Reports</strong>
              Bring any recent blood tests, scans, or prescriptions from the past 6 to 12 months. This helps us avoid repeating tests you already have.
            </div>
            <div>
              <strong className="block text-[#1C1815] font-medium mb-1">Collection Timings</strong>
              {LAB_COLLECTION_NOTE.trim()
                ? LAB_COLLECTION_NOTE
                : 'Please call the clinic to confirm sample collection timings.'}
            </div>
          </div>
        </div>

        {/* Selected Tests Action Bar */}
        <div className="sticky top-20 z-30 bg-[#F7F4EE]/95 backdrop-blur-sm border-b border-[#E2DBD0] py-3.5 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-[#1C1815]">
                Selected tests:
              </span>
              <span className="text-xs font-mono text-[#4F5D3A] font-semibold">
                {selectedTests.length} chosen
              </span>
              {selectedTests.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedTests([])}
                  className="text-[11px] text-[#84796F] underline hover:text-[#1C1815]"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <AppLink
                to={bookingUrl}
                className="px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors border border-[#3E492D] rounded-xl shadow-xs"
              >
                {selectedTests.length > 0 ? `Book selected tests (${selectedTests.length}) →` : 'Book a test →'}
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
                className={`whitespace-nowrap px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-all border rounded-xl ${
                  active
                    ? 'bg-[#1C1815] text-white border-[#1C1815] shadow-xs'
                    : 'bg-white text-[#585048] border-[#E2DBD0] hover:bg-[#EFE9DE]'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        {/* Lab Tests Table */}
        <div className="border border-[#E2DBD0] bg-white overflow-hidden mb-16 rounded-xl shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2DBD0] bg-[#FAF8F5] text-[11px] uppercase tracking-wider text-[#585048] font-semibold">
                  <th className="py-3 px-4 w-12 text-center">Select</th>
                  <th className="py-3 px-4 min-w-[200px]">Test Name & Panel</th>
                  <th className="py-3 px-4 min-w-[280px]">What it checks</th>
                  <th className="py-3 px-4 w-32">Fasting</th>
                  <th className="py-3 px-4 w-28 text-right">Sample</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DBD0] text-sm">
                {filteredTests.map((test) => {
                  const isChecked = selectedTests.includes(test.name);
                  return (
                    <tr
                      key={test.id}
                      id={test.id}
                      onClick={() => toggleTest(test.name)}
                      className={`scroll-mt-28 cursor-pointer transition-colors ${
                        isChecked ? 'bg-[#F0F3EC]' : 'hover:bg-[#FAF8F5]'
                      }`}
                    >
                      {/* Checkbox */}
                      <td className="py-3.5 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}} // handled by row click
                          className="w-4 h-4 accent-[#4F5D3A] cursor-pointer"
                          aria-label={`Select ${test.name}`}
                        />
                      </td>

                      {/* Name & Category */}
                      <td className="py-3.5 px-4">
                        <div className="font-serif text-base text-[#1C1815] font-medium">
                          {test.name}
                        </div>
                        <div className="text-[11px] text-[#84796F] mt-0.5">
                          {test.categoryLabel}
                        </div>
                      </td>

                      {/* What it checks */}
                      <td className="py-3.5 px-4 text-xs text-[#585048] leading-relaxed">
                        <p>{test.checks}</p>
                        {test.partnerLabNote && (
                          <p className="text-[11px] text-[#4F5D3A] mt-1 italic">
                            * {test.partnerLabNote}
                          </p>
                        )}
                      </td>

                      {/* Fasting Needed */}
                      <td className="py-3.5 px-4 text-xs font-mono">
                        {test.fastingRequired ? (
                          <span className="text-[#4F5D3A] font-medium">Yes (8–10 hrs)</span>
                        ) : (
                          <span className="text-[#585048]">Not required</span>
                        )}
                      </td>

                      {/* Sample Type */}
                      <td className="py-3.5 px-4 text-xs text-[#84796F] text-right font-mono">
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
        <div className="pt-8 max-w-3xl">
          <div className="mb-8">
            <h2 className="font-serif text-3xl text-[#1C1815] font-normal">
              Frequently asked questions about lab tests
            </h2>
          </div>

          <div className="divide-y divide-[#E2DBD0] border-t border-b border-[#E2DBD0]">
            {LAB_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={index} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between text-left text-base text-[#1C1815] font-serif hover:text-[#4F5D3A] transition-colors py-1"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span className="font-mono text-sm ml-4 text-[#84796F]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pt-2 pb-2 text-xs text-[#585048] leading-relaxed max-w-2xl">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Contact for lab prescription */}
          <div className="mt-8 flex items-center gap-4 text-xs text-[#585048]">
            <span>Have a specific test prescription?</span>
            <a
              href={`https://wa.me/919096755387?text=${encodeURIComponent(
                'Hello Dr. Mayura, I would like to inquire about getting a specific laboratory test done.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4F5D3A] font-medium hover:underline"
            >
              Send prescription on WhatsApp →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
