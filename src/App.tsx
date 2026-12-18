import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { LabPage } from './pages/LabPage';
import { BookPage } from './pages/BookPage';
import { GalleryPage } from './pages/GalleryPage';
import { DietPage } from './pages/DietPage';
import { PatientResultsPage } from './pages/PatientResultsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { TreatmentDetailPage, findTreatment } from './pages/TreatmentDetailPage';
import {
  CLINIC_HOURS,
  CLINIC_HOURS_SUMMARY_LINES,
  PHONES,
  SITE_URL,
} from './config/clinicData';
import { getOpeningHoursSpecification } from './utils/clinicHours';
import { RouterProvider, useRouter } from './utils/router';

interface RouteSeoMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const OG_IMAGE_PATH = '/images/dr-mayura.jpeg';
const OG_SITE_NAME = "Mayura's Skin & Hair Clinic";

const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    title: "Mayura's Skin & Hair Clinic – Kamthe Nagar, Pune",
    description:
      "Boutique cosmetology and trichology clinic at Kamthe Nagar, Yewalewadi Road, Pune by Dr. Mayura. Skin treatments, hair therapies, and in-house pathology lab.",
  },
  '/treatments': {
    title: "Treatments – Mayura's Skin & Hair Clinic",
    description:
      "Skin and hair treatments at Dr. Mayura's clinic at Kamthe Nagar, Yewalewadi Road, Pune, including acne care, melasma, peels, PRP, GFC, and laser therapies.",
  },
  '/pathology-lab': {
    title: "Pathology Lab – Mayura's Skin & Hair Clinic",
    description:
      "In-house Rudhira Pathology Lab at Dr. Mayura's clinic at Kamthe Nagar, Yewalewadi Road, Pune for blood, hair fall, hormonal, thyroid, allergy, and skin tests.",
  },
  '/diet-plans': {
    title: "Diet Plans – Mayura's Skin & Hair Clinic",
    description:
      "Clinical nutrition and diet guidance from Dr. Mayura's clinic for skin, hair, blood sugar, heart health, iron levels, and weight.",
  },
  '/gallery': {
    title: "Clinic Gallery – Mayura's Skin & Hair Clinic",
    description:
      "Photos of Dr. Mayura's consultation room, procedure units, and in-house Rudhira Pathology Lab at Kamthe Nagar, Yewalewadi Road, Pune.",
  },
  '/patient-results': {
    title: "Patient Results – Mayura's Skin & Hair Clinic",
    description:
      "Genuine, unedited before-and-after patient skin treatment photographs from Mayura's Skin & Hair Clinic at Kamthe Nagar, Yewalewadi Road, Pune.",
  },
  '/results': {
    title: "Patient Results – Mayura's Skin & Hair Clinic",
    description:
      "Genuine, unedited before-and-after patient skin treatment photographs from Mayura's Skin & Hair Clinic at Kamthe Nagar, Yewalewadi Road, Pune.",
  },
  '/book': {
    title: "Book Appointment – Mayura's Skin & Hair Clinic",
    description: `Book an in-person consultation or lab test with Dr. Mayura at Kamthe Nagar, Yewalewadi Road, Pune. ${CLINIC_HOURS_SUMMARY_LINES.join('. ')}.`,
  },
};

const TREATMENT_PATH_PREFIX = '/treatments/';

function treatmentIdFromPath(pathname: string): string | null {
  return pathname.startsWith(TREATMENT_PATH_PREFIX) ? pathname.slice(TREATMENT_PATH_PREFIX.length) : null;
}

function seoForPath(pathname: string): RouteSeoMeta | undefined {
  if (ROUTE_SEO[pathname]) return ROUTE_SEO[pathname];
  const id = treatmentIdFromPath(pathname);
  const treatment = id ? findTreatment(id) : undefined;
  if (!treatment) return undefined;
  return {
    title: `${treatment.name} in Kamthe Nagar, Pune – Mayura's Skin & Hair Clinic`,
    description: `${treatment.summary} In-person consultation with Dr. Mayura at Kamthe Nagar, Yewalewadi Road, Pune.`,
  };
}

const NOT_FOUND_SEO: RouteSeoMeta = {
  title: "Page Not Found – Mayura's Skin & Hair Clinic",
  description:
    "The page you are looking for could not be found on Mayura's Skin & Hair Clinic website.",
  noindex: true,
};

function resolveBaseUrl(): string {
  const configured = SITE_URL.replace(/\/+$/, '');
  if (configured && configured !== 'https://www.example.com') {
    return configured;
  }
  return typeof window !== 'undefined' ? window.location.origin : configured;
}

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
  const { pathname } = useRouter();

  // Keep JSON-LD openingHoursSpecification and url synchronized with config
  useEffect(() => {
    const ldEl = document.getElementById('clinic-jsonld');
    if (ldEl && ldEl.textContent) {
      try {
        const baseUrl = resolveBaseUrl();
        const parsed = JSON.parse(ldEl.textContent);
        parsed['@type'] = 'MedicalClinic';
        parsed.url = baseUrl;
        parsed.image = `${baseUrl}${OG_IMAGE_PATH}`;
        parsed.telephone = PHONES.map((phone) =>
          phone.tel.replace(/^\+(\d{2})(\d+)$/, '+$1-$2')
        );
        parsed.openingHoursSpecification = getOpeningHoursSpecification(CLINIC_HOURS);
        delete parsed.medicalSpecialty;
        ldEl.textContent = JSON.stringify(parsed, null, 2);
      } catch {
        // Keep existing static JSON-LD if parsing fails
      }
    }
  }, []);

  // Update document title, meta description, canonical link, Open Graph, Twitter Card, and robots on route changes
  useEffect(() => {
    const baseUrl = resolveBaseUrl();
    const seo = seoForPath(pathname) || NOT_FOUND_SEO;
    const normalizedPath = pathname === '/' ? '/' : pathname;
    const canonicalUrl = `${baseUrl}${normalizedPath}`;
    const ogImageUrl = `${baseUrl}${OG_IMAGE_PATH}`;

    document.title = seo.title;
    upsertMetaTag('name', 'description', seo.description);
    upsertCanonicalLink(canonicalUrl);

    upsertMetaTag('property', 'og:site_name', OG_SITE_NAME);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:image', ogImageUrl);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertMetaTag('name', 'twitter:image', ogImageUrl);

    const robotsValue = seo.noindex ? 'noindex, nofollow' : DEFAULT_ROBOTS;
    upsertMetaTag('name', 'robots', robotsValue);
    upsertMetaTag('name', 'googlebot', robotsValue);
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
      default: {
        const treatmentId = treatmentIdFromPath(pathname);
        if (treatmentId) return <TreatmentDetailPage id={treatmentId} />;
        return <NotFoundPage />;
      }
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
