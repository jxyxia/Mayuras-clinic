import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { flushSync } from 'react-dom';

export interface RouterLocation {
  pathname: string;
  search: string;
  hash: string;
}

interface RouterContextValue extends RouterLocation {
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

const LEGACY_PATH_MAP: Record<string, string> = {
  '': '/',
  '/': '/',
  '/treatments': '/treatments',
  '/lab': '/pathology-lab',
  '/pathology-lab': '/pathology-lab',
  '/diet': '/diet-plans',
  '/diet-plans': '/diet-plans',
  '/gallery': '/gallery',
  '/results': '/patient-results',
  '/patient-results': '/patient-results',
  '/book': '/book',
};

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed || '/';
}

/**
 * Redirects legacy hash URLs starting with "/#/" (e.g. /#/treatments?category=hair or /#/lab#cbc)
 * once on startup to the matching path-based URL via history.replaceState.
 */
export function redirectLegacyHashRoute(): void {
  if (typeof window === 'undefined') return;
  const { hash } = window.location;
  if (!hash.startsWith('#/')) return;

  const afterHash = hash.slice(1); // starts with "/"
  const queryIdx = afterHash.indexOf('?');
  const fragIdx = afterHash.indexOf('#');

  let pathEnd = afterHash.length;
  if (queryIdx !== -1 && fragIdx !== -1) {
    pathEnd = Math.min(queryIdx, fragIdx);
  } else if (queryIdx !== -1) {
    pathEnd = queryIdx;
  } else if (fragIdx !== -1) {
    pathEnd = fragIdx;
  }

  const rawPath = normalizePathname(afterHash.slice(0, pathEnd));
  const mappedPath = LEGACY_PATH_MAP[rawPath] ?? rawPath;

  let queryPart = '';
  let fragmentPart = '';
  if (queryIdx !== -1 && (fragIdx === -1 || queryIdx < fragIdx)) {
    queryPart = fragIdx !== -1 ? afterHash.slice(queryIdx, fragIdx) : afterHash.slice(queryIdx);
  }
  if (fragIdx !== -1) {
    fragmentPart = afterHash.slice(fragIdx);
  }

  const targetUrl = `${mappedPath}${queryPart}${fragmentPart}`;
  window.history.replaceState(null, '', targetUrl);
}

function reducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getWindowLocation(): RouterLocation {
  return {
    pathname: normalizePathname(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  };
}

function scrollToHashElement(hash: string): boolean {
  if (!hash || hash === '#') return false;
  const id = decodeURIComponent(hash.slice(1));
  const attemptScroll = (remainingAttempts: number) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
      return;
    }
    if (remainingAttempts > 0) {
      window.setTimeout(() => attemptScroll(remainingAttempts - 1), 50);
    }
  };
  window.requestAnimationFrame(() => attemptScroll(6));
  return true;
}

/* ------------------------------------------------------------------ *
 * Page-change motion
 * - A lens opens onto the new page from the spot that was pressed, using the
 *   browser's View Transitions API (Back and Forward simply cross-fade); elsewhere the page swaps instantly (plus the CSS enter fade).
 * - New pages always open at the top, instantly: no scrolling rush.
 * - Back/forward returns to where you were on that page.
 * - A treatment photo carries over between a card and its treatment page.
 * ------------------------------------------------------------------ */

type ViewTransitionLike = { finished: Promise<void>; ready: Promise<void> };
type DocumentWithVT = Document & {
  startViewTransition?: (update: () => void | Promise<void>) => ViewTransitionLike;
};

/* Pages are split into separate files; the router asks for a page's code
 * before switching to it (see pages/routes.tsx). */
type RoutePreloader = (pathname: string) => Promise<unknown>;
let routePreloader: RoutePreloader | null = null;
const loadedRoutes = new Set<string>();

export function setRoutePreloader(preloader: RoutePreloader): void {
  routePreloader = preloader;
}

/** Starts fetching a page's code (e.g. on hover). Calls `then` once it is ready. */
function whenRouteReady(pathname: string, then: () => void): void {
  if (!routePreloader || loadedRoutes.has(pathname)) {
    then();
    return;
  }
  routePreloader(pathname).finally(() => {
    loadedRoutes.add(pathname);
    then();
  });
}

export function prefetchRoute(to: string): void {
  if (typeof window === 'undefined') return;
  const path = normalizePathname(new URL(to, window.location.origin).pathname);
  if (new URL(to, window.location.origin).origin !== window.location.origin) return;
  whenRouteReady(path, () => {});
}

const PHOTO_VT_NAME = 'treatment-photo';
const scrollPositions = new Map<string, number>();
let currentEntryKey = '';

function newEntryKey(): string {
  return Math.random().toString(36).slice(2, 10);
}

function entryKeyFromState(state: unknown): string | null {
  return state && typeof state === 'object' && 'key' in state && typeof (state as { key: unknown }).key === 'string'
    ? (state as { key: string }).key
    : null;
}

function treatmentIdOf(pathname: string): string | null {
  const m = /^\/treatments\/([^/]+)$/.exec(pathname);
  return m ? decodeURIComponent(m[1]) : null;
}


export function supportsViewTransitions(): boolean {
  return typeof document !== 'undefined' && typeof (document as DocumentWithVT).startViewTransition === 'function';
}

function scrollInstantly(top: number) {
  window.scrollTo({ top, left: 0, behavior: 'instant' as ScrollBehavior });
  // Let scroll-dependent UI (the header's collapsed state) settle in this same frame,
  // so nothing shifts after the new page appears.
  flushSync(() => window.dispatchEvent(new Event('scroll')));
  // The header may have changed height; scroll once more so the browser's
  // scroll anchoring doesn't leave us a few pixels off the saved spot.
  window.scrollTo({ top, left: 0, behavior: 'instant' as ScrollBehavior });
}

/* The lens: a page change opens from the spot that was pressed. */
interface LensPoint {
  x: number;
  y: number;
}
let pressed: (LensPoint & { at: number }) | null = null;

/** Remembers where the visitor last pressed (the middle of the link for keyboard users). */
function rememberPress(e: MouseEvent) {
  let { clientX: x, clientY: y } = e;
  if (e.detail === 0) {
    const r = (e.target as Element | null)?.getBoundingClientRect?.();
    if (r) {
      x = r.left + r.width / 2;
      y = r.top + r.height / 2;
    }
  }
  pressed = { x, y, at: performance.now() };
}

function lensPoint(): LensPoint {
  if (pressed && performance.now() - pressed.at < 1000) return pressed;
  return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

/** Sets the lens's centre and its final size (just past the furthest corner). */
function aimLens({ x, y }: LensPoint): HTMLElement {
  const root = document.documentElement;
  const w = root.clientWidth;
  const h = window.innerHeight;
  const reach = Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y))) + 24;
  root.style.setProperty('--lens-x', `${x}px`);
  root.style.setProperty('--lens-y', `${y}px`);
  root.style.setProperty('--lens-r', `${reach}px`);
  root.style.setProperty('--lens-scale', `${reach / 400}`);
  const rim = document.createElement('div');
  rim.className = 'lens-rim';
  rim.setAttribute('aria-hidden', 'true');
  return rim;
}

function findPhoto(id: string): HTMLElement | null {
  return document.querySelector<HTMLElement>(`[data-vt-photo="${CSS.escape(id)}"]`);
}

function makeGlideCompositorOnly(pseudoElement: string) {
  const anim = document
    .getAnimations()
    .find((a) => (a.effect as KeyframeEffect | null)?.pseudoElement === pseudoElement);
  const effect = anim?.effect as KeyframeEffect | undefined;
  if (!effect) return;
  const frames = effect.getKeyframes();
  if (frames.length < 2) return;
  const from = frames[0];
  const to = frames[frames.length - 1];
  const fromWidth = parseFloat(String(from.width));
  const toWidth = parseFloat(String(to.width));
  if (!fromWidth || !toWidth || !from.transform || !to.transform) return;
  const scale = fromWidth / toWidth;
  effect.setKeyframes([
    { transform: `${from.transform} scale(${scale})`, width: to.width, height: to.height },
    { transform: to.transform, width: to.width, height: to.height },
  ]);
}

/**
 * Runs a page change. `update` must change the DOM synchronously (it is wrapped in flushSync).
 */
function runPageChange(fromPath: string, toPath: string, update: () => void, afterUpdate: () => void, lensFrom?: LensPoint) {
  const doc = document as DocumentWithVT;
  const apply = () => {
    flushSync(update);
    afterUpdate();
  };

  if (!doc.startViewTransition || reducedMotion() || fromPath === toPath) {
    apply();
    return;
  }

  // Name the one photo that should glide between pages (old side first).
  const photoId = treatmentIdOf(toPath) ?? treatmentIdOf(fromPath);
  const oldPhoto = photoId ? findPhoto(photoId) : null;
  const oldPhotoVisible =
    !!oldPhoto && (() => {
      const r = oldPhoto.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    })();
  if (oldPhoto && oldPhotoVisible) oldPhoto.style.viewTransitionName = PHOTO_VT_NAME;
  const useLens = !!lensFrom && !oldPhotoVisible;
  const rim = useLens ? aimLens(lensFrom) : null;
  document.documentElement.dataset.vt = oldPhotoVisible ? 'photo' : useLens ? 'lens' : 'page';

  const transition = doc.startViewTransition(async () => {
    if (oldPhoto) oldPhoto.style.viewTransitionName = '';
    apply();
    if (rim) document.body.appendChild(rim);
    if (photoId && oldPhotoVisible) {
      const newPhoto = findPhoto(photoId);
      if (newPhoto) {
        newPhoto.style.viewTransitionName = PHOTO_VT_NAME;
        // Let the arriving photo finish decoding first (it is usually preloaded on
        // hover or touch), so the glide never lands on a blank frame. Capped, so a
        // slow connection only delays the start briefly.
        const img = newPhoto.querySelector('img');
        if (img && !img.complete) {
          await Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 250))]);
        }
      }
    }
  });

  // The browser animates the photo's width and height, which runs on the main thread
  // and stutters whenever the new page is busy. Photos share one shape (16:10), so
  // the same move can be done with transform alone, which the compositor runs smoothly.
  if (oldPhotoVisible) {
    transition.ready.then(() => makeGlideCompositorOnly(`::view-transition-group(${PHOTO_VT_NAME})`)).catch(() => {});
  }

  transition.finished.finally(() => {
    rim?.remove();
    document.querySelectorAll<HTMLElement>('[data-vt-photo]').forEach((el) => (el.style.viewTransitionName = ''));
    delete document.documentElement.dataset.vt;
  });
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location, setLocation] = useState<RouterLocation>(() => {
    redirectLegacyHashRoute();
    return getWindowLocation();
  });
  const locationRef = useRef(location);
  locationRef.current = location;

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    currentEntryKey = entryKeyFromState(window.history.state) ?? newEntryKey();
    window.history.replaceState({ key: currentEntryKey }, '', window.location.href);
    if (supportsViewTransitions()) document.documentElement.classList.add('has-vt');

    document.addEventListener('click', rememberPress, true);

    // Handle initial load with an in-page anchor hash (e.g. /book#credentials or /#reviews)
    if (window.location.hash && !window.location.hash.startsWith('#/')) {
      scrollToHashElement(window.location.hash);
    }

    const handlePopState = (event: PopStateEvent) => {
      scrollPositions.set(currentEntryKey, window.scrollY);
      currentEntryKey = entryKeyFromState(event.state) ?? newEntryKey();
      const next = getWindowLocation();
      const fromPath = locationRef.current.pathname;
      const savedTop = scrollPositions.get(currentEntryKey);

      whenRouteReady(next.pathname, () => runPageChange(
        fromPath,
        next.pathname,
        () => setLocation(next),
        () => {
          if (next.hash && !next.hash.startsWith('#/')) {
            scrollToHashElement(next.hash);
          } else if (fromPath !== next.pathname) {
            scrollInstantly(savedTop ?? 0);
          }
        },
      ));
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', rememberPress, true);
    };
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const url = new URL(to, window.location.origin);
    const nextPathname = normalizePathname(url.pathname);
    const nextSearch = url.search;
    const nextHash = url.hash;
    const nextFull = `${nextPathname}${nextSearch}${nextHash}`;
    const fromPath = normalizePathname(window.location.pathname);
    const currentFull = `${fromPath}${window.location.search}${window.location.hash}`;
    const samePage = fromPath === nextPathname;
    const lensFrom = lensPoint();

    whenRouteReady(nextPathname, () => {
      if (options?.replace) {
        window.history.replaceState({ key: currentEntryKey }, '', nextFull);
      } else if (nextFull !== currentFull) {
        scrollPositions.set(currentEntryKey, window.scrollY);
        currentEntryKey = newEntryKey();
        window.history.pushState({ key: currentEntryKey }, '', nextFull);
      }

      runPageChange(
        fromPath,
        nextPathname,
        () => setLocation({ pathname: nextPathname, search: nextSearch, hash: nextHash }),
        () => {
          if (nextHash && !nextHash.startsWith('#/')) {
            scrollToHashElement(nextHash);
          } else if (samePage) {
            window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
          } else {
            scrollInstantly(0);
          }
        },
        lensFrom,
      );
    });
  }, []);

  return (
    <RouterContext.Provider value={{ ...location, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface AppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  replace?: boolean;
  ref?: React.Ref<HTMLAnchorElement>;
}

export const AppLink: React.FC<AppLinkProps> = ({
  to,
  replace,
  onClick,
  target,
  children,
  ...rest
}) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    navigate(to, { replace });
  };

  // Fetch the page's code as soon as someone shows interest in the link.
  const { onPointerEnter, onFocus, onTouchStart } = rest;
  const warm = () => {
    if (target !== '_blank') prefetchRoute(to);
  };

  return (
    <a
      href={to}
      target={target}
      onClick={handleClick}
      {...rest}
      onPointerEnter={(e) => {
        warm();
        onPointerEnter?.(e);
      }}
      onFocus={(e) => {
        warm();
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        warm();
        onTouchStart?.(e);
      }}
    >
      {children}
    </a>
  );
};
