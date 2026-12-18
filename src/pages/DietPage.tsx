import React, { useRef, useState } from 'react';
import { Check, Minus, Moon, Sun, Sunrise, Sunset } from 'lucide-react';
import { BodyZoneId, DIET_PLANS, DietPlanItem, SampleDay, ZONE_LABELS } from '../config/dietData';
import { CLINIC_CONFIG, LAB_TESTS_DATA, LabTestItem } from '../config/clinicData';
import { DietFigure } from '../components/DietFigure';
import { AppLink } from '../utils/router';
import { Reveal } from '../components/Reveal';
import './DietPage.css';

const BOOK_DIET_URL = '/book?concern=Diet%20consultation';

const DAY: { key: keyof SampleDay; label: string; Icon: typeof Sun }[] = [
  { key: 'morning', label: 'Morning', Icon: Sunrise },
  { key: 'lunch', label: 'Lunch', Icon: Sun },
  { key: 'evening', label: 'Evening', Icon: Sunset },
  { key: 'dinner', label: 'Dinner', Icon: Moon },
];

/** Words in a plan's test name, and the id of the lab test they mean */
const TEST_ALIASES: [string, string][] = [
  ['fasting blood sugar', 'fasting-blood-sugar'],
  ['liver function', 'lft'],
  ['thyroid', 'thyroid-profile'],
  ['serum iron', 'serum-iron'],
  ['cbc', 'cbc'],
  ['hba1c', 'hba1c'],
  ['lipid', 'lipid-profile'],
  ['vitamin d', 'vitamin-d'],
  ['vitamin b12', 'vitamin-b12'],
];

/** The plan's tests that the clinic's lab lists; any others are left out */
function labTestsFor(plan: DietPlanItem): { name: string; item: LabTestItem }[] {
  return plan.tests.flatMap((name) => {
    const clean = name.trim().toLowerCase();
    const item = LAB_TESTS_DATA.find((test) => {
      const labName = test.name.toLowerCase();
      return (
        labName.includes(clean) ||
        clean.includes(labName) ||
        TEST_ALIASES.some(([words, id]) => clean.includes(words) && test.id === id)
      );
    });
    return item ? [{ name, item }] : [];
  });
}

const swapDelay = (ms: number) => ({ '--sd': `${ms}ms` }) as React.CSSProperties;

export const DietPage: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [focusZone, setFocusZone] = useState<BodyZoneId | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const plan = DIET_PLANS[index];
  const tests = labTestsFor(plan);

  const selectPlan = (next: number) => {
    setFocusZone(null);
    setIndex(next);
  };

  const handleTabKey = (e: React.KeyboardEvent) => {
    const count = DIET_PLANS.length;
    let next: number;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % count;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index - 1 + count) % count;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = count - 1;
    else return;
    e.preventDefault();
    selectPlan(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="min-h-screen py-12 sm:py-16 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="up" immediate className="max-w-2xl mx-auto text-center mb-10">
          <h1 className="font-serif text-4xl lg:text-5xl text-[var(--ink)] font-normal tracking-tight leading-tight text-balance">
            What you eat shows up everywhere.
          </h1>
          <p className="text-base text-[var(--ink-soft)] mt-4 leading-relaxed text-pretty">
            Skin, hair, energy, sugar, weight. A lot of it starts on the plate. Pick a plan to see which parts of the body it supports.
          </p>
        </Reveal>

        {/* Plan picker */}
        <Reveal variant="up" delay={90} immediate>
          <div className="p-1.5 rounded-[1.35rem] bg-[var(--bg-alt)]">
            <div
              role="tablist"
              aria-label="Diet plans"
              className="relative grid grid-cols-2 lg:grid-cols-4 auto-rows-fr"
            >
              <span
                aria-hidden="true"
                className="diet-pill"
                style={{ '--i': index, '--col': index % 2, '--row': Math.floor(index / 2) } as React.CSSProperties}
              />
              {DIET_PLANS.map((p, i) => (
                <button
                  key={p.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${p.id}`}
                  aria-selected={i === index}
                  aria-controls="diet-plan"
                  tabIndex={i === index ? 0 : -1}
                  onClick={() => selectPlan(i)}
                  onKeyDown={handleTabKey}
                  className={`relative min-h-14 px-3 py-3 rounded-2xl text-sm font-semibold leading-snug text-balance cursor-pointer transition-colors duration-300 ${
                    i === index ? 'text-[var(--accent-ink)]' : 'text-[var(--ink)] hover:text-[var(--accent)]'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div role="tabpanel" id="diet-plan" aria-labelledby={`tab-${plan.id}`}>
          {/* Figure and summary */}
          <section className="mt-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <DietFigure zones={plan.zones} focusZone={focusZone} />

            <div key={plan.id}>
              <h2 className="diet-swap font-serif text-3xl sm:text-4xl text-[var(--ink)] font-normal tracking-tight text-balance">
                {plan.name}
              </h2>
              <p className="diet-swap text-lg text-[var(--ink)] mt-3 leading-relaxed" style={swapDelay(50)}>
                {plan.tagline}
              </p>
              <p
                className="diet-swap text-base text-[var(--ink-soft)] mt-3 leading-relaxed max-w-prose"
                style={swapDelay(100)}
              >
                {plan.who}
              </p>

              <div className="diet-swap mt-7" style={swapDelay(150)}>
                <h3 className="font-sans! text-sm font-semibold text-[var(--ink)] mb-3">Supports</h3>
                <ul className="flex flex-wrap gap-2" onPointerLeave={() => setFocusZone(null)}>
                  {plan.zones.map((zone) => (
                    <li key={zone}>
                      <button
                        type="button"
                        aria-pressed={focusZone === zone}
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'mouse') setFocusZone(zone);
                        }}
                        onClick={(e) => {
                          // A mouse already highlights by pointing; touch and keyboard toggle
                          const byMouse = (e.nativeEvent as PointerEvent).pointerType === 'mouse';
                          setFocusZone(focusZone === zone && !byMouse ? null : zone);
                        }}
                        className={`px-3.5 py-2 rounded-full text-sm cursor-pointer transition-colors duration-200 ${
                          focusZone === zone
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                            : 'bg-[var(--accent-tint)] text-[var(--ink)]'
                        }`}
                      >
                        {ZONE_LABELS[zone]}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="diet-swap mt-8" style={swapDelay(200)}>
                <AppLink
                  to={BOOK_DIET_URL}
                  className="motion-btn btn-sheen inline-flex items-center gap-1.5 px-6 py-3.5 text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-xl"
                >
                  <span>Book a diet consultation</span>
                  <span className="btn-arrow">→</span>
                </AppLink>
              </div>
            </div>
          </section>

          {/* Foods */}
          <Reveal as="section" variant="up" className="mt-16 sm:mt-24">
            <div key={plan.id} className="diet-swap grid md:grid-cols-2 gap-5">
              <div className="surface-card rounded-3xl p-6 sm:p-8">
                <h3 className="font-serif text-2xl text-[var(--ink)] mb-5">Foods to include</h3>
                <ul className="space-y-3 text-[var(--ink)]">
                  {plan.include.map((food) => (
                    <li key={food} className="flex gap-3 leading-relaxed">
                      <Check aria-hidden="true" className="size-4 mt-1.5 shrink-0 text-[var(--secondary-ink)]" />
                      {food}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl p-6 sm:p-8 bg-[var(--bg-alt)]">
                <h3 className="font-serif text-2xl text-[var(--ink)] mb-5">Go easy on</h3>
                <ul className="space-y-3 text-[var(--ink)]">
                  {plan.goEasy.map((food) => (
                    <li key={food} className="flex gap-3 leading-relaxed">
                      <Minus aria-hidden="true" className="size-4 mt-1.5 shrink-0 text-[var(--ink-soft)]" />
                      {food}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Sample day */}
          <Reveal as="section" variant="fade" className="mt-16 sm:mt-24">
            <h3 className="font-serif text-2xl sm:text-3xl text-[var(--ink)] mb-8">A sample day</h3>
            <ol className="relative grid lg:grid-cols-4 gap-8 lg:gap-6">
              {DAY.map(({ key, label, Icon }, i) => (
                <li key={key} className="relative flex lg:block gap-4">
                  {i < DAY.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="diet-day-line absolute bg-[var(--line)] left-[21px] top-[43px] -bottom-8 w-px lg:left-[43px] lg:-right-6 lg:top-[21px] lg:bottom-auto lg:w-auto lg:h-px"
                      style={{ transitionDelay: `${150 + i * 250}ms` }}
                    />
                  )}
                  <span className="size-[43px] shrink-0 grid place-items-center rounded-full bg-[var(--field)] border border-[var(--line)] text-[var(--accent)]">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.5} />
                  </span>
                  <div className="lg:mt-5">
                    <h4 className="font-sans! font-semibold text-[var(--ink)]">{label}</h4>
                    <p
                      key={plan.id}
                      className="diet-swap text-[var(--ink-soft)] mt-1 leading-relaxed"
                      style={swapDelay(i * 60)}
                    >
                      {plan.sampleDay[key]}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Note and tests */}
          <Reveal as="section" variant="up" className="mt-16 sm:mt-24 pt-10 border-t border-[var(--line)]">
            <div key={plan.id} className="diet-swap grid md:grid-cols-2 gap-10 lg:gap-16">
              <div>
                <h3 className="font-serif text-2xl text-[var(--ink)] mb-3">Good to know</h3>
                <p className="text-[var(--ink-soft)] leading-relaxed max-w-prose">{plan.note}</p>
              </div>
              {tests.length > 0 && (
                <div>
                  <h3 className="font-serif text-2xl text-[var(--ink)] mb-4">Tests that help</h3>
                  <ul className="flex flex-wrap gap-2">
                    {tests.map(({ name, item }) => (
                      <li key={item.id}>
                        <AppLink
                          to={`/pathology-lab#${item.id}`}
                          className="inline-block px-3.5 py-2 rounded-full text-sm text-[var(--ink)] border border-[var(--line)] hover:border-[var(--accent)] transition-colors"
                        >
                          {name}
                        </AppLink>
                      </li>
                    ))}
                  </ul>
                  <AppLink
                    to={`/book?service=lab-test&concern=Lab%20test&tests=${encodeURIComponent(
                      tests.map(({ item }) => item.name).join(', '),
                    )}`}
                    className="motion-btn inline-flex items-center gap-1.5 mt-5 py-2 text-sm font-semibold text-[var(--accent)]"
                  >
                    <span>Book these tests</span>
                    <span className="btn-arrow">→</span>
                  </AppLink>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal
          as="section"
          variant="up"
          className="band-deep mt-16 sm:mt-24 p-8 sm:p-12 bg-[var(--bg-deep)] text-[var(--on-deep)] rounded-3xl"
        >
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl text-[var(--on-deep)] font-normal tracking-tight">
              Your plan is made for you.
            </h2>
            <p className="text-base text-[var(--on-deep-soft)] mt-3 leading-relaxed">
              These plans are general guidance. Your own plan is made after a consultation, because age, medicines, pregnancy, kidney problems and other conditions can change what is right for you.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <AppLink
                to={BOOK_DIET_URL}
                className="motion-btn inline-flex items-center gap-1.5 px-6 py-3.5 text-sm font-semibold bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--bg-alt)] rounded-xl"
              >
                <span>Book a diet consultation</span>
                <span className="btn-arrow">→</span>
              </AppLink>
              <a
                href={`tel:${CLINIC_CONFIG.phoneTel}`}
                className="motion-link text-sm font-semibold text-[var(--on-deep)] underline underline-offset-4"
              >
                Call {CLINIC_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>

        <p className="mt-10 text-sm text-[var(--ink-soft)] text-center">
          Information on this site is for general awareness and does not replace a medical consultation.
        </p>
      </div>
    </div>
  );
};
