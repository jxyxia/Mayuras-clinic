import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { LabPage } from './pages/LabPage';
import { BookPage } from './pages/BookPage';
import { GalleryPage } from './pages/GalleryPage';
import { DietPage } from './pages/DietPage';

export default function App() {
  const [currentHash, setCurrentHash] = useState<string>(
    window.location.hash || '#/'
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/';
      setCurrentHash(hash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Normalize path without query parameters for page routing
  const rawPath = currentHash.split('?')[0];

  // Dynamic Page Titles for SEO
  useEffect(() => {
    if (rawPath === '#/diet') {
      document.title = "Diet Plans | Mayura's Skin & Hair Clinic";
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute(
        'content',
        'Simple diet guidance from the clinic for skin, hair, sugar, heart, iron levels and weight, planned after a consultation.'
      );
    } else if (rawPath === '#/treatments') {
      document.title = "Treatments and Care | Mayura's Skin & Hair Clinic, Pune";
    } else if (rawPath === '#/lab') {
      document.title = "In-House Pathology Lab & Diagnostic Panels | Mayura's Clinic";
    } else if (rawPath === '#/gallery') {
      document.title = "Inside the Clinic | Mayura's Skin & Hair Clinic, Pune";
    } else if (rawPath === '#/book') {
      document.title = "Book an Appointment & Clinic Directions | Mayura's Clinic";
    } else {
      document.title = "Mayura's Skin & Hair Clinic | Cosmetologist and Trichologist in Kondhwa, Pune";
    }
  }, [rawPath]);

  // Route renderer
  const renderCurrentPage = () => {
    switch (rawPath) {
      case '#/diet':
        return <DietPage />;
      case '#/treatments':
        return <TreatmentsPage />;
      case '#/lab':
        return <LabPage />;
      case '#/gallery':
        return <GalleryPage />;
      case '#/book':
        return <BookPage />;
      case '#/':
      case '#':
      case '':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#1C1815] font-sans antialiased selection:bg-[#4F5D3A]/20 selection:text-[#1C1815]">
      {/* Shared Header */}
      <Header currentPath={currentHash} />

      {/* Main Dynamic View */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Shared Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
