import React, { useState, useEffect } from 'react';
import { CLINIC_CONFIG } from '../config/clinicData';

interface HeaderProps {
  currentPath: string;
}

export const Header: React.FC<HeaderProps> = ({ currentPath }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  const navLinks = [
    { label: 'Home', href: '#/' },
    { label: 'Treatments', href: '#/treatments' },
    { label: 'Pathology Lab', href: '#/lab' },
    { label: 'Gallery', href: '#/gallery' },
    { label: 'Book Appointment', href: '#/book' },
  ];

  const isActive = (href: string) => {
    if (href === '#/' && (currentPath === '#/' || currentPath === '' || currentPath === '#')) {
      return true;
    }
    return currentPath === href || currentPath.startsWith(href + '?');
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-[#F7F4EE]/95 backdrop-blur-md transition-all duration-200 border-b ${
        scrolled ? 'border-[#E2DBD0] shadow-[0_2px_12px_rgba(28,24,21,0.03)]' : 'border-[#E2DBD0]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Logo Wordmark */}
        <a href="#/" className="group flex flex-col justify-center">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#1C1815] group-hover:text-[#4F5D3A] transition-colors">
              Mayura's
            </span>
            <span className="text-xs uppercase tracking-widest text-[#585048] font-medium">
              Skin & Hair Clinic
            </span>
          </div>
          <span className="text-[11px] text-[#84796F] font-normal tracking-wide">
            {CLINIC_CONFIG.nameRegional}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide transition-colors relative py-1 ${
                  active
                    ? 'text-[#1C1815] font-semibold'
                    : 'text-[#585048] hover:text-[#1C1815] font-normal'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#4F5D3A]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Action */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#/book"
            className="px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors border border-[#3E492D] rounded-xl"
          >
            Book appointment
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#1C1815] border border-[#E2DBD0] hover:bg-[#EFE9DE] transition-colors rounded-xl"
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

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#E2DBD0] bg-[#FAF8F5] px-6 py-6 transition-all">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base py-1.5 border-b border-[#E2DBD0]/60 flex items-center justify-between ${
                    active
                      ? 'text-[#4F5D3A] font-medium'
                      : 'text-[#1C1815] hover:text-[#4F5D3A]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#84796F] font-serif">→</span>
                </a>
              );
            })}
            <div className="pt-2 flex flex-col gap-2">
              <a
                href="#/book"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center px-4 py-3 text-xs font-semibold tracking-wider uppercase text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors rounded-xl"
              >
                Book appointment
              </a>
              <a
                href={`tel:${CLINIC_CONFIG.phoneTel}`}
                className="w-full text-center px-4 py-2.5 text-xs font-medium tracking-wider text-[#1C1815] border border-[#E2DBD0] hover:bg-[#EFE9DE] transition-colors rounded-xl"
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
