import React from 'react';
import { SHOW_THEME_PREVIEW, THEMES, ThemeName } from '../config/clinicData';
import { useRouter } from '../utils/router';

interface ThemePreviewSwitchProps {
  activeTheme: ThemeName;
  onSelectTheme: (theme: ThemeName) => void;
}

const THEME_ORDER: ThemeName[] = ['mulberry', 'bottleGreen', 'tealBlush'];

export const ThemePreviewSwitch: React.FC<ThemePreviewSwitchProps> = ({
  activeTheme,
  onSelectTheme,
}) => {
  const { search } = useRouter();

  if (!SHOW_THEME_PREVIEW) {
    return null;
  }

  const params = new URLSearchParams(search);
  if (params.get('preview') !== '1') {
    return null;
  }

  return (
    <aside
      aria-label="Theme preview switcher"
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 max-w-[calc(100vw-5.5rem)] bg-[var(--field)] border border-[var(--line)] rounded-xl px-3 py-2 text-xs text-[var(--ink-soft)] flex flex-wrap items-center gap-x-3 gap-y-1"
    >
      <span className="text-[11px] uppercase tracking-wider text-[var(--ink-soft)] font-semibold">
        Theme:
      </span>
      {THEME_ORDER.map((themeKey) => {
        const isActive = activeTheme === themeKey;
        return (
          <button
            key={themeKey}
            type="button"
            onClick={() => onSelectTheme(themeKey)}
            aria-pressed={isActive}
            className={`cursor-pointer transition-colors py-0.5 ${
              isActive
                ? 'text-[var(--accent)] font-semibold underline decoration-[var(--accent)] decoration-1 underline-offset-4'
                : 'text-[var(--ink-soft)] hover:text-[var(--ink)] font-normal'
            }`}
          >
            {THEMES[themeKey].label}
          </button>
        );
      })}
    </aside>
  );
};
