import React, { lazy, Suspense, type ComponentType } from 'react';
import { HomePage } from './HomePage';

/**
 * Pages other than Home are split into their own files so a first visit only
 * downloads the page being opened. The rest are fetched quietly in the
 * background once the site is idle, or as soon as someone points at a link,
 * and the router waits for a page's code before changing page, so a page
 * change never shows a blank gap.
 */

interface PageEntry<P> {
  load: () => Promise<ComponentType<P>>;
  Page: ComponentType<P>;
}

function definePage<P extends object>(loader: () => Promise<ComponentType<P>>): PageEntry<P> {
  let ready: ComponentType<P> | null = null;
  let promise: Promise<ComponentType<P>> | null = null;
  const load = () =>
    (promise ??= loader().then(
      (component) => (ready = component),
      (error) => {
        promise = null; // allow a retry after a network hiccup
        throw error;
      },
    ));
  const Lazy = lazy(() => load().then((component) => ({ default: component })));
  const Page: ComponentType<P> = (props) => {
    const Component = ready;
    if (Component) return <Component {...props} />;
    return (
      <Suspense fallback={<div className="min-h-[70vh]" />}>
        <Lazy {...props} />
      </Suspense>
    );
  };
  return { load, Page };
}

export const Pages = {
  Treatments: definePage(() => import('./TreatmentsPage').then((m) => m.TreatmentsPage)),
  TreatmentDetail: definePage<{ id: string }>(() =>
    import('./TreatmentDetailPage').then((m) => m.TreatmentDetailPage),
  ),
  Lab: definePage(() => import('./LabPage').then((m) => m.LabPage)),
  Diet: definePage(() => import('./DietPage').then((m) => m.DietPage)),
  Gallery: definePage(() => import('./GalleryPage').then((m) => m.GalleryPage)),
  PatientResults: definePage(() => import('./PatientResultsPage').then((m) => m.PatientResultsPage)),
  Book: definePage(() => import('./BookPage').then((m) => m.BookPage)),
  NotFound: definePage(() => import('./NotFoundPage').then((m) => m.NotFoundPage)),
};

export { HomePage };

const TREATMENT_PATH_PREFIX = '/treatments/';

export function treatmentIdFromPath(pathname: string): string | null {
  return pathname.startsWith(TREATMENT_PATH_PREFIX) ? pathname.slice(TREATMENT_PATH_PREFIX.length) : null;
}

function entryFor(pathname: string): PageEntry<never> | null {
  switch (pathname) {
    case '/':
      return null;
    case '/treatments':
      return Pages.Treatments as PageEntry<never>;
    case '/pathology-lab':
      return Pages.Lab as PageEntry<never>;
    case '/diet-plans':
      return Pages.Diet as PageEntry<never>;
    case '/gallery':
      return Pages.Gallery as PageEntry<never>;
    case '/patient-results':
    case '/results':
      return Pages.PatientResults as PageEntry<never>;
    case '/book':
      return Pages.Book as PageEntry<never>;
    default:
      return (treatmentIdFromPath(pathname) ? Pages.TreatmentDetail : Pages.NotFound) as PageEntry<never>;
  }
}

/** Fetches a page's code. Resolves straight away if it is already loaded. */
export function loadRoute(pathname: string): Promise<unknown> {
  const entry = entryFor(pathname);
  return entry ? entry.load().catch(() => undefined) : Promise.resolve();
}

/** Fetches every page's code in the background, once the browser is idle. */
export function preloadAllRoutes(): void {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return; // respect data-saver mode: load pages on demand only
  const run = () => Object.values(Pages).forEach((entry) => void entry.load().catch(() => undefined));
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void })
    .requestIdleCallback;
  if (idle) idle(run, { timeout: 4000 });
  else setTimeout(run, 2000);
}
