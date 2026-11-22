import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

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
      el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (remainingAttempts > 0) {
      window.setTimeout(() => attemptScroll(remainingAttempts - 1), 50);
    }
  };
  window.requestAnimationFrame(() => attemptScroll(6));
  return true;
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location, setLocation] = useState<RouterLocation>(() => {
    redirectLegacyHashRoute();
    return getWindowLocation();
  });

  useEffect(() => {
    // Handle initial load with an in-page anchor hash (e.g. /book#credentials or /#reviews)
    if (window.location.hash && !window.location.hash.startsWith('#/')) {
      scrollToHashElement(window.location.hash);
    }

    const handlePopState = () => {
      const next = getWindowLocation();
      setLocation(next);
      if (next.hash && !next.hash.startsWith('#/')) {
        scrollToHashElement(next.hash);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const url = new URL(to, window.location.origin);
    const nextPathname = normalizePathname(url.pathname);
    const nextSearch = url.search;
    const nextHash = url.hash;
    const nextFull = `${nextPathname}${nextSearch}${nextHash}`;

    const currentFull = `${normalizePathname(window.location.pathname)}${window.location.search}${window.location.hash}`;

    if (options?.replace) {
      window.history.replaceState(null, '', nextFull);
    } else if (nextFull !== currentFull) {
      window.history.pushState(null, '', nextFull);
    }

    setLocation({
      pathname: nextPathname,
      search: nextSearch,
      hash: nextHash,
    });

    if (nextHash && !nextHash.startsWith('#/')) {
      scrollToHashElement(nextHash);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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

  return (
    <a href={to} target={target} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
