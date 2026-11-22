import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ThemePreviewSwitch } from './components/ThemePreviewSwitch';
import { HomePage } from './pages/HomePage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { LabPage } from './pages/LabPage';
import { BookPage } from './pages/BookPage';
import { GalleryPage } from './pages/GalleryPage';
import { DietPage } from './pages/DietPage';
import { PatientResultsPage } from './pages/PatientResultsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import {
  CLINIC_HOURS,
  CLINIC_HOURS_SUMMARY_LINES,
  PHONE_TEL,
  SHOW_THEME_PREVIEW,
  SITE_URL,
  ThemeName,
} from './config/clinicData';
import { getOpeningHoursSpecification } from './utils/clinicHours';
import { RouterProvider, useRouter } from './utils/router';
import {
  applyThemeToDocument,
  parseThemeName,
  persistThemeChoice,
  resolveInitialTheme,
} from './utils/theme';

interface RouteSeoMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    title: "Dr. Mayura's Skin, Hair & General Health Clinic | Kondhwa, Pune",
    description:
      "Boutique skin, hair, cosmetology, and trichology clinic in Kondhwa Budruk, Pune by Dr. Mayura, with in-house Rudhira Pathology Lab testing.",
  },
  '/treatments': {
    title: "Treatments | Dr. Mayura's Skin, Hair & General Health Clinic",
    description:
      "Skin and hair treatments at Dr. Mayura's clinic in Kondhwa, Pune, including acne care, melasma, peels, PRP, GFC, and laser therapies.",
  },
  '/pathology-lab': {
    title: "Pathology Lab | Dr. Mayura's Skin, Hair & General Health Clinic",
    description:
      "In-house Rudhira Pathology Lab at Dr. Mayura's clinic in Kondhwa, Pune for blood, hair fall, hormonal, thyroid, allergy, and skin tests.",
  },
  '/diet-plans': {
    title: "Diet Plans | Dr. Mayura's Skin, Hair & General Health Clinic",
    description:
      "Clinical nutrition and diet guidance from Dr. Mayura's clinic for skin, hair, blood sugar, heart health, iron levels, and weight.",
  },
  '/gallery': {
    title: "Gallery | Dr. Mayura's Skin, Hair & General Health Clinic",
    description:
      "Photos of Dr. Mayura's consultation room, procedure units, and in-house Rudhira Pathology Lab in Kondhwa Budruk, Pune.",
  },
  '/patient-results': {
    title: "Patient Results | Dr. Mayura's Skin, Hair & General Health Clinic",
    description:
      "Genuine, unedited before-and-after patient skin treatment photographs from Dr. Mayura's Skin, Hair & General Health Clinic in Kondhwa, Pune.",
  },
  '/results': {
    title: "Patient Results | Dr. Mayura's Skin, Hair & General Health Clinic",
    description:
      "Genuine, unedited before-and-after patient skin treatment photographs from Dr. Mayura's Skin, Hair & General Health Clinic in Kondhwa, Pune.",
  },
  '/book': {
    title: "Book Appointment | Dr. Mayura's Skin, Hair & General Health Clinic",
    description: `Book an in-person consultation or lab test with Dr. Mayura in Kondhwa, Pune. ${CLINIC_HOURS_SUMMARY_LINES.join('. ')}.`,
  },
};

const NOT_FOUND_SEO: RouteSeoMeta = {
  title: "Page Not Found | Dr. Mayura's Skin, Hair & General Health Clinic",
  description:
    "The page you are looking for could not be found on Dr. Mayura's Skin, Hair & General Health Clinic website.",
  noindex: true,
};

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

const AppShell: React.FC = () => {
  const { pathname, search } = useRouter();
  const [activeTheme, setActiveTheme] = useState<ThemeName>(() =>
    typeof window === 'undefined' ? resolveInitialTheme('') : resolveInitialTheme(window.location.search)
  );

  // Sync URL ?theme=... override when preview switching is enabled
  useEffect(() => {
    if (!SHOW_THEME_PREVIEW) return;
    const params = new URLSearchParams(search);
    const paramTheme = parseThemeName(params.get('theme'));
    if (paramTheme) {
      persistThemeChoice(paramTheme);
      setActiveTheme(paramTheme);
    }
  }, [search]);

  // Apply data-theme, theme-color meta, and dynamic SVG favicon whenever theme updates
  useEffect(() => {
    applyThemeToDocument(activeTheme);
  }, [activeTheme]);

  const handleSelectTheme = (theme: ThemeName) => {
    persistThemeChoice(theme);
    setActiveTheme(theme);
  };

  // Keep JSON-LD openingHoursSpecification and url synchronized with config
  useEffect(() => {
    const ldEl = document.getElementById('clinic-jsonld');
    if (ldEl && ldEl.textContent) {
      try {
        const parsed = JSON.parse(ldEl.textContent);
        parsed['@type'] = 'MedicalClinic';
        parsed.url = SITE_URL;
        parsed.telephone = PHONE_TEL.replace(/^\+(\d{2})(\d+)$/, '+$1-$2');
        parsed.openingHoursSpecification = getOpeningHoursSpecification(CLINIC_HOURS);
        delete parsed.medicalSpecialty;
        ldEl.textContent = JSON.stringify(parsed, null, 2);
      } catch {
        // Keep existing static JSON-LD if parsing fails
      }
    }
  }, []);

  // Update document title, meta description, canonical link, Open Graph tags, and robots on route changes
  useEffect(() => {
    const baseUrl = SITE_URL.replace(/\/+$/, '');
    const seo = ROUTE_SEO[pathname] || NOT_FOUND_SEO;
    const canonicalUrl = `${baseUrl}${pathname}`;
    const ogImageUrl = `${baseUrl}/og-image.jpg`;

    document.title = seo.title;
    upsertMetaTag('name', 'description', seo.description);
    upsertCanonicalLink(canonicalUrl);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:image', ogImageUrl);

    const existingRobots = document.querySelector('meta[name="robots"]');
    if (seo.noindex) {
      upsertMetaTag('name', 'robots', 'noindex');
    } else if (existingRobots) {
      existingRobots.remove();
    }
  }, [pathname]);

  const renderCurrentPage = () => {
    switch (pathname) {
      case '/':
        return <HomePage />;
      case '/treatments':
        return <TreatmentsPage />;
      case '/pathology-lab':
        return <LabPage />;
      case '/diet-plans':
        return <DietPage />;
      case '/gallery':
        return <GalleryPage />;
      case '/patient-results':
      case '/results':
        return <PatientResultsPage />;
      case '/book':
        return <BookPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] font-sans antialiased selection:bg-[var(--accent)] selection:text-[var(--accent-ink)]">
      {/* Shared Header */}
      <Header currentPath={pathname} />

      {/* Main Dynamic View with subtle 350ms fade + 12px rise enter transition */}
      <main className="flex-1">
        <div key={pathname} className="page-transition-enter">
          {renderCurrentPage()}
        </div>
      </main>

      {/* Shared Footer */}
      <Footer />

      {/* Floating Theme Preview Switcher (only shown when SHOW_THEME_PREVIEW && ?preview=1) */}
      <ThemePreviewSwitch activeTheme={activeTheme} onSelectTheme={handleSelectTheme} />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
