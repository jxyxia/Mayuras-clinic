import { DEFAULT_THEME, SHOW_THEME_PREVIEW, THEMES, ThemeName } from '../config/clinicData';

const THEME_STORAGE_KEY = 'mayura-clinic-theme';

export function parseThemeName(raw: string | null): ThemeName | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (trimmed === 'mulberry' || trimmed === 'bottleGreen' || trimmed === 'tealBlush') {
    return trimmed;
  }
  const lower = trimmed.toLowerCase();
  if (lower === 'mulberry') return 'mulberry';
  if (lower === 'bottlegreen' || lower === 'bottle-green' || lower === 'bottle_green') return 'bottleGreen';
  if (lower === 'tealblush' || lower === 'teal-blush' || lower === 'teal_blush') return 'tealBlush';
  return null;
}

export function resolveInitialTheme(search: string): ThemeName {
  if (!SHOW_THEME_PREVIEW) {
    return DEFAULT_THEME;
  }

  const params = new URLSearchParams(search);
  const paramTheme = parseThemeName(params.get('theme'));
  if (paramTheme) {
    try {
      window.sessionStorage.setItem(THEME_STORAGE_KEY, paramTheme);
    } catch {
      // Ignore storage failures
    }
    return paramTheme;
  }

  try {
    const stored = parseThemeName(window.sessionStorage.getItem(THEME_STORAGE_KEY));
    if (stored) {
      return stored;
    }
  } catch {
    // Ignore storage failures
  }

  return DEFAULT_THEME;
}

export function persistThemeChoice(theme: ThemeName): void {
  try {
    window.sessionStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage failures
  }
}

export function applyThemeToDocument(theme: ThemeName): void {
  if (typeof document === 'undefined') return;
  const tokens = THEMES[theme] || THEMES[DEFAULT_THEME];

  document.documentElement.setAttribute('data-theme', theme);

  let themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (!themeColorMeta) {
    themeColorMeta = document.createElement('meta');
    themeColorMeta.setAttribute('name', 'theme-color');
    document.head.appendChild(themeColorMeta);
  }
  themeColorMeta.setAttribute('content', tokens.bgDeep);

  const faviconEl = document.getElementById('clinic-favicon') as HTMLLinkElement | null;
  if (faviconEl) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${tokens.bgDeep}"/><rect x="6" y="6" width="52" height="52" rx="10" fill="none" stroke="${tokens.detail}" stroke-width="1.5"/><text x="32" y="42" text-anchor="middle" font-family="Georgia,serif" font-size="30" fill="${tokens.onDeep}">M</text></svg>`;
    faviconEl.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }
}
