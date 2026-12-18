import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { CLINIC_CONFIG } from '../config/clinicData';
import { AppLink } from '../utils/router';

interface HeaderProps {
  currentPath: string;
}

export const Header: React.FC<HeaderProps> = ({ currentPath }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuRendered, setMenuRendered] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  // Manage mobile menu mount/unmount for smooth 200ms reverse close
  useEffect(() => {
    if (mobileMenuOpen) {
      setMenuRendered(true);
      const rafId = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setMenuVisible(true);
        });
      });
      return () => window.cancelAnimationFrame(rafId);
    } else if (menuRendered) {
      setMenuVisible(false);
      const timerId = window.setTimeout(() => {
        setMenuRendered(false);
      }, 200);
      return () => window.clearTimeout(timerId);
    }
  }, [mobileMenuOpen, menuRendered]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Treatments', href: '/treatments' },
    { label: 'Patient Results', href: '/patient-results' },
    { label: 'Pathology Lab', href: '/pathology-lab' },
    { label: 'Diet Plans', href: '/diet-plans' },
    { label: 'Book Appointment', href: '/book' },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return currentPath === '/';
    }
    if (href === '/patient-results' && currentPath === '/results') {
      return true;
    }
    if (href === '/treatments' && currentPath.startsWith('/treatments/')) {
      return true;
    }
    return currentPath === href;
  };

  const activeHref = navLinks.find((link) => isActive(link.href))?.href ?? null;

  // Slide one shared underline to the hovered link, or back to the active page
  const placeIndicator = useCallback(() => {
    const target = hoveredHref ?? activeHref;
    const el = target ? linkRefs.current[target] : null;
    if (!el || !navRef.current) {
      setIndicator((prev) => ({ ...prev, visible: false }));
      return;
    }
    setIndicator({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
  }, [hoveredHref, activeHref]);

  useLayoutEffect(() => {
    placeIndicator();
  }, [placeIndicator]);

  useEffect(() => {
    window.addEventListener('resize', placeIndicator);
    // Fonts can change link widths after first paint
    document.fonts?.ready.then(placeIndicator).catch(() => undefined);
    return () => window.removeEventListener('resize', placeIndicator);
  }, [placeIndicator]);

  return (
    <header
      className={`header-load-fade header-frost sticky top-0 z-40 ${scrolled ? 'is-scrolled' : ''}`}
    >
      {/* Mobile Topmost Utility Bar (<640px): single-row deep band with location & phone */}
      <div className="sm:hidden band-deep border-b border-[var(--line-deep)] bg-[var(--bg-deep)] text-[var(--on-deep)]">
        <div className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs tracking-wider font-semibold">
          <div className="flex items-center gap-1.5 min-w-0">
            <svg
              className="w-3.5 h-3.5 shrink-0 text-[var(--detail)]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="uppercase truncate">{CLINIC_CONFIG.locationShort}</span>
          </div>

          <a
            href={`tel:${CLINIC_CONFIG.phoneTel}`}
            className="inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap tabular-nums text-[var(--on-deep)] hover:text-[var(--on-deep-soft)] transition-colors"
          >
            <svg
              className="w-3.5 h-3.5 shrink-0 text-[var(--detail)]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>{CLINIC_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Desktop & Tablet Top Utility Information Bar (>=640px) */}
      <div className="header-utility hidden sm:grid">
      <div className="min-h-0 overflow-hidden border-b border-[var(--line-soft)] bg-[var(--bg-alt)]/80 text-xs text-[var(--ink)] font-semibold">
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-2 flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-4 text-[12px]">
          {/* Left: Timing Notice & Clinic Locality */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-0.5 text-center sm:text-left">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0 hidden sm:inline-block" aria-hidden="true" />
            <span>{CLINIC_CONFIG.timingsNotice}</span>
            <span className="text-[var(--ink)] text-[11px]">·</span>
            <span>{CLINIC_CONFIG.locationFull}, Pune</span>
          </div>

          {/* Right: Google Rating & Direct Call Link */}
          <div className="flex items-center gap-3 sm:gap-4 text-[var(--ink)]">
            <div className="flex items-center gap-1.5">
              <span>Google Rating:</span>
              <span className="font-bold text-[var(--ink)]">4.9 / 5</span>
              <span className="text-xs">(16 reviews)</span>
            </div>
            <span className="text-[var(--ink)]/30 hidden sm:inline" aria-hidden="true">|</span>
            <a
              href={`tel:${CLINIC_CONFIG.phoneTel}`}
              className="motion-link font-bold text-[var(--ink)] hover:text-[var(--accent)] transition-colors underline decoration-[var(--ink)] decoration-1 underline-offset-4 inline-flex items-center gap-1"
            >
              <span>Call: {CLINIC_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
      </div>

      <div
        className={`max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between transition-[padding] duration-[250ms] ease-[var(--ease-out)] ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        {/* Logo Wordmark */}
        <AppLink to="/" className="group flex flex-col justify-center">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
              Mayura's
            </span>
            <span className="text-xs uppercase tracking-widest text-[var(--ink-soft)] font-medium">
              Skin & Hair Clinic
            </span>
          </div>
          <span className="text-xs text-[var(--ink-soft)] font-normal tracking-wide">
            {CLINIC_CONFIG.nameRegional}
          </span>
        </AppLink>

        {/* Desktop Nav Links */}
        <nav
          ref={navRef}
          className="hidden lg:flex items-center gap-3.5 xl:gap-5 relative"
          onMouseLeave={() => setHoveredHref(null)}
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <AppLink
                key={link.href}
                ref={(el: HTMLAnchorElement | null) => {
                  linkRefs.current[link.href] = el;
                }}
                to={link.href}
                onMouseEnter={() => setHoveredHref(link.href)}
                onFocus={() => setHoveredHref(link.href)}
                onBlur={() => setHoveredHref(null)}
                aria-current={active ? 'page' : undefined}
                className={`text-[13px] xl:text-sm tracking-wide transition-colors duration-300 relative py-1.5 whitespace-nowrap ${
                  active || hoveredHref === link.href
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--ink-soft)]'
                } ${active ? 'font-semibold' : 'font-normal'}`}
              >
                {link.label}
              </AppLink>
            );
          })}
          <span
            aria-hidden="true"
            className="nav-indicator"
            style={{
              transform: `translate3d(${indicator.left}px, 0, 0)`,
              width: indicator.width,
              opacity: indicator.visible ? 1 : 0,
            }}
          />
        </nav>

        {/* Right Action (visible on xl screens to avoid crowding at 1024px) */}
        <div className="hidden xl:flex items-center gap-3">
          <AppLink
            to="/book"
            className="motion-btn px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] btn-sheen border border-[var(--accent)] rounded-xl"
          >
            Book appointment
          </AppLink>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="motion-btn lg:hidden p-2 text-[var(--ink)] border border-[var(--line)] hover:bg-[var(--bg-alt)] rounded-xl cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation Drawer: slides down 12px + fade, 50ms link stagger, 200ms reverse close */}
      {menuRendered && (
        <div
          className={`lg:hidden border-b border-[var(--line)] bg-[var(--bg)] px-6 py-6 transition-[opacity,transform] ease-[var(--ease-out)] motion-reduce:transition-none ${
            menuVisible
              ? 'opacity-100 translate-y-0 duration-[260ms]'
              : 'opacity-0 -translate-y-3 duration-[200ms] pointer-events-none'
          }`}
        >
          <nav className="flex flex-col gap-4">
            {navLinks.map((link, idx) => {
              const active = isActive(link.href);
              return (
                <AppLink
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    transitionDelay: menuVisible ? `${idx * 50}ms` : '0ms',
                  }}
                  className={`text-base py-1.5 border-b border-[var(--line)] flex items-center justify-between transition-[opacity,transform,color] duration-[220ms] ease-[var(--ease-out)] motion-reduce:transition-none ${
                    menuVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1.5'
                  } ${
                    active
                      ? 'text-[var(--accent)] font-medium'
                      : 'text-[var(--ink)] hover:text-[var(--accent)]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[var(--ink-soft)] font-serif">→</span>
                </AppLink>
              );
            })}
            <div
              style={{
                transitionDelay: menuVisible ? `${navLinks.length * 50}ms` : '0ms',
              }}
              className={`pt-2 flex flex-col gap-2 transition-[opacity,transform] duration-[220ms] ease-[var(--ease-out)] motion-reduce:transition-none ${
                menuVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1.5'
              }`}
            >
              <AppLink
                to="/book"
                onClick={() => setMobileMenuOpen(false)}
                className="motion-btn w-full text-center px-4 py-3 text-xs font-semibold tracking-wider uppercase text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] btn-sheen rounded-xl"
              >
                Book appointment
              </AppLink>
              <a
                href={`tel:${CLINIC_CONFIG.phoneTel}`}
                className="motion-btn w-full text-center px-4 py-2.5 text-xs font-medium tracking-wider text-[var(--ink)] surface-card hover:bg-[var(--bg-alt)] rounded-2xl"
              >
                Call {CLINIC_CONFIG.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
