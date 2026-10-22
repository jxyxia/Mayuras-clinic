import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CLINIC_CONFIG } from '../config/clinicData';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'clinic' | 'treatments' | 'lab';
  aspect: '4:5' | '3:2' | '1:1';
  width: number;
  height: number;
  slotLabel: string;
  sublabel: string;
}

/**
 * Editorial Gallery Image Slots
 * 14 slots across 3 categories: 5 for The Clinic, 6 for Treatments, 3 for Lab.
 * Mixed portrait (4:5), landscape (3:2) and square (1:1) in a deliberate rhythm.
 * If src is empty, renders the labelled oat-tone placeholder.
 * Adding a real src automatically renders the loaded image with no other changes.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  // 1. The Clinic (5 items)
  {
    id: 'clinic-01',
    src: '',
    alt: 'Clinic reception and greeting desk at Mayura Skin and Hair Clinic',
    caption: 'Reception and greeting desk, Nirman Square',
    category: 'clinic',
    aspect: '3:2',
    width: 1200,
    height: 800,
    slotLabel: 'Reception',
    sublabel: 'Front desk and patient greeting area'
  },
  {
    id: 'clinic-02',
    src: '',
    alt: 'Private consultation desk and examination space',
    caption: 'Consultation room with private examination desk',
    category: 'clinic',
    aspect: '4:5',
    width: 960,
    height: 1200,
    slotLabel: 'Consultation room',
    sublabel: 'One-on-one medical assessment space'
  },
  {
    id: 'clinic-03',
    src: '',
    alt: 'Quiet patient waiting lounge with natural daylight',
    caption: 'Patient waiting lounge with quiet seating',
    category: 'clinic',
    aspect: '1:1',
    width: 1000,
    height: 1000,
    slotLabel: 'Waiting area',
    sublabel: 'Quiet waiting space before appointments'
  },
  {
    id: 'clinic-04',
    src: '',
    alt: 'Clinic exterior entrance at Nirman Square, Kondhwa Budruk',
    caption: 'Clinic entrance on Yewalewadi Road',
    category: 'clinic',
    aspect: '3:2',
    width: 1200,
    height: 800,
    slotLabel: 'Clinic entrance',
    sublabel: 'Street view at Nirman Square'
  },
  {
    id: 'clinic-05',
    src: '',
    alt: 'Private procedure suite and treatment couch',
    caption: 'Procedure suite and treatment couch',
    category: 'clinic',
    aspect: '4:5',
    width: 960,
    height: 1200,
    slotLabel: 'Procedure suite',
    sublabel: 'Clean room for minor procedures and therapies'
  },

  // 2. Treatments (6 items)
  {
    id: 'treatments-01',
    src: '',
    alt: 'Laser and optical light therapy workstation',
    caption: 'Laser procedure suite and cooling setup',
    category: 'treatments',
    aspect: '3:2',
    width: 1200,
    height: 800,
    slotLabel: 'Laser room',
    sublabel: 'Laser and IPL procedure setup'
  },
  {
    id: 'treatments-02',
    src: '',
    alt: 'Chemical peel application tray with neutralising agents',
    caption: 'Chemical peel preparation tray and neutralising solution',
    category: 'treatments',
    aspect: '1:1',
    width: 1000,
    height: 1000,
    slotLabel: 'Chemical peel setup',
    sublabel: 'Pre-procedure topical solutions'
  },
  {
    id: 'treatments-03',
    src: '',
    alt: 'Sterile preparation table for hair and skin therapies',
    caption: 'PRP and GFC sterile preparation station',
    category: 'treatments',
    aspect: '4:5',
    width: 960,
    height: 1200,
    slotLabel: 'PRP preparation',
    sublabel: 'Aseptic growth factor preparation table'
  },
  {
    id: 'treatments-04',
    src: '',
    alt: 'Contact polarised dermoscopy instrument on examination desk',
    caption: 'Polarised contact dermoscopy instrument in use',
    category: 'treatments',
    aspect: '1:1',
    width: 1000,
    height: 1000,
    slotLabel: 'Dermoscope in use',
    sublabel: 'High magnification surface skin optics'
  },
  {
    id: 'treatments-05',
    src: '',
    alt: 'Skin rejuvenation equipment and serum infusion system',
    caption: 'Hydra rejuvenation setup and serum infusers',
    category: 'treatments',
    aspect: '3:2',
    width: 1200,
    height: 800,
    slotLabel: 'Skin rejuvenation area',
    sublabel: 'Hydra exfoliation and infusion console'
  },
  {
    id: 'treatments-06',
    src: '',
    alt: 'Autoclave sterilisation unit and sealed medical instrument packs',
    caption: 'Autoclave sterilisation bay and sealed instruments',
    category: 'treatments',
    aspect: '4:5',
    width: 960,
    height: 1200,
    slotLabel: 'Instrument bay',
    sublabel: 'Medical autoclave and hygiene station'
  },

  // 3. Lab (3 items)
  {
    id: 'lab-01',
    src: '',
    alt: 'Sample collection phlebotomy desk with vacutainer tubes',
    caption: 'In-house sample collection and phlebotomy desk',
    category: 'lab',
    aspect: '3:2',
    width: 1200,
    height: 800,
    slotLabel: 'Lab collection area',
    sublabel: 'Sterile blood drawing and specimen desk'
  },
  {
    id: 'lab-02',
    src: '',
    alt: 'Binocular optical microscope on diagnostic workstation',
    caption: 'Optical microscope for skin scrapings and blood smears',
    category: 'lab',
    aspect: '1:1',
    width: 1000,
    height: 1000,
    slotLabel: 'Diagnostic microscope station',
    sublabel: 'Direct slide and smear microscopy'
  },
  {
    id: 'lab-03',
    src: '',
    alt: 'Digital clinical centrifuge for blood and serum processing',
    caption: 'Digital centrifuge for serum and plasma processing',
    category: 'lab',
    aspect: '4:5',
    width: 960,
    height: 1200,
    slotLabel: 'Centrifuge station',
    sublabel: 'Rapid sample centrifugation'
  }
];

type CategoryFilter = 'all' | 'clinic' | 'treatments' | 'lab';

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isFading, setIsFading] = useState<boolean>(false);

  // Store the element that triggered the lightbox to restore focus upon close
  const triggerElementRef = useRef<HTMLElement | null>(null);
  const lightboxModalRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Filter items
  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const handleCategoryChange = (cat: CategoryFilter) => {
    if (cat === activeCategory) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveCategory(cat);
      setIsFading(false);
    }, 150);
  };

  const openLightbox = (index: number, event: React.MouseEvent<HTMLElement>) => {
    triggerElementRef.current = event.currentTarget;
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    if (triggerElementRef.current) {
      triggerElementRef.current.focus();
    }
  }, []);

  const showNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => ((prev! + 1) % filteredItems.length));
  }, [lightboxIndex, filteredItems.length]);

  const showPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! === 0 ? filteredItems.length - 1 : prev! - 1));
  }, [lightboxIndex, filteredItems.length]);

  // Keyboard navigation & Focus trapping for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;

    // Trap focus inside modal
    if (closeButtonRef.current) {
      closeButtonRef.current.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
      } else if (e.key === 'Tab') {
        if (!lightboxModalRef.current) return;
        const focusableElements = lightboxModalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;
        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Lock body scroll
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  // Touch swipe support on mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        showNext();
      } else {
        showPrev();
      }
    }
    setTouchStartX(null);
  };

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="py-12 sm:py-16 md:py-20">
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1C1815] tracking-tight">
            Inside the clinic
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#585048] leading-relaxed">
            Take a look through our consultation rooms, procedure bays, and in-house testing lab before your appointment.
          </p>
        </div>

        {/* Filter Row */}
        <div className="border-b border-[#E2DBD0] pb-4 mb-12 flex flex-wrap items-center gap-6 sm:gap-10 text-sm">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`relative py-1.5 transition-colors font-medium cursor-pointer ${
              activeCategory === 'all'
                ? 'text-[#1C1815]'
                : 'text-[#84796F] hover:text-[#1C1815]'
            }`}
          >
            All
            {activeCategory === 'all' && (
              <span className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-[#4F5D3A]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleCategoryChange('clinic')}
            className={`relative py-1.5 transition-colors font-medium cursor-pointer ${
              activeCategory === 'clinic'
                ? 'text-[#1C1815]'
                : 'text-[#84796F] hover:text-[#1C1815]'
            }`}
          >
            The Clinic
            {activeCategory === 'clinic' && (
              <span className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-[#4F5D3A]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleCategoryChange('treatments')}
            className={`relative py-1.5 transition-colors font-medium cursor-pointer ${
              activeCategory === 'treatments'
                ? 'text-[#1C1815]'
                : 'text-[#84796F] hover:text-[#1C1815]'
            }`}
          >
            Treatments
            {activeCategory === 'treatments' && (
              <span className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-[#4F5D3A]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleCategoryChange('lab')}
            className={`relative py-1.5 transition-colors font-medium cursor-pointer ${
              activeCategory === 'lab'
                ? 'text-[#1C1815]'
                : 'text-[#84796F] hover:text-[#1C1815]'
            }`}
          >
            Lab
            {activeCategory === 'lab' && (
              <span className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-[#4F5D3A]" />
            )}
          </button>
        </div>

        {/* Editorial Masonry Grid */}
        <div
          className={`columns-1 sm:columns-2 lg:columns-3 gap-8 sm:gap-10 transition-opacity duration-300 motion-reduce:transition-none ${
            isFading ? 'opacity-20' : 'opacity-100'
          }`}
        >
          {filteredItems.map((item, index) => {
            const aspectClass =
              item.aspect === '4:5'
                ? 'aspect-[4/5]'
                : item.aspect === '3:2'
                ? 'aspect-[3/2]'
                : 'aspect-square';

            return (
              <article
                key={item.id}
                className="break-inside-avoid mb-10 group"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={(e) => openLightbox(index, e)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openLightbox(index, e as unknown as React.MouseEvent<HTMLElement>);
                    }
                  }}
                  className={`w-full ${aspectClass} relative overflow-hidden bg-[#FAF8F5] border border-[#E2DBD0] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F5D3A] transition-all`}
                  aria-label={`View full image of ${item.slotLabel}`}
                >
                  {item.src ? (
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
                    />
                  ) : (
                    /* Labelled oat-tone placeholder slot */
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none bg-[#EFECE6]/70 group-hover:bg-[#EAE5DC]/80 transition-colors">
                      <div className="w-12 h-12 rounded-full border border-[#D5CCC0] flex items-center justify-center text-[#84796F] mb-4 bg-white/60">
                        <svg
                          className="w-5 h-5 text-[#4F5D3A]/80"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.25}
                            d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.25}
                            d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <span className="font-serif text-lg text-[#1C1815] font-normal tracking-tight">
                        {item.slotLabel}
                      </span>
                      <span className="text-[11px] text-[#84796F] max-w-[200px] mt-1 leading-snug">
                        {item.sublabel}
                      </span>
                      <span className="mt-4 text-[10px] uppercase tracking-widest text-[#4F5D3A] font-semibold border-b border-[#4F5D3A]/30 pb-0.5 group-hover:border-[#4F5D3A] transition-colors">
                        Click to enlarge
                      </span>
                    </div>
                  )}
                </div>

                {/* Caption row */}
                <div className="mt-3 flex items-baseline justify-between gap-4 text-xs text-[#585048]">
                  <p className="font-normal tracking-normal text-[#585048] leading-relaxed">
                    {item.caption}
                  </p>
                  <span className="font-mono text-[11px] text-[#84796F] shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Quiet Closing Links */}
        <section className="mt-20 pt-12 border-t border-[#E2DBD0] text-center">
          <p className="text-sm text-[#585048]">
            Plan your visit to our clinic. Reach out to{' '}
            <a
              href="#/book"
              className="font-medium text-[#1C1815] underline decoration-[#4F5D3A] underline-offset-4 hover:text-[#4F5D3A] transition-colors"
            >
              book an appointment
            </a>{' '}
            or explore our{' '}
            <a
              href="#/lab"
              className="font-medium text-[#1C1815] underline decoration-[#4F5D3A] underline-offset-4 hover:text-[#4F5D3A] transition-colors"
            >
              pathology lab tests
            </a>
            .
          </p>
        </section>
      </div>

      {/* Lightbox on Bone Background */}
      {lightboxIndex !== null && currentItem && (
        <div
          ref={lightboxModalRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged view: ${currentItem.slotLabel}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-[#F7F4EE] flex flex-col justify-between p-4 sm:p-6 md:p-8 animate-fade-in"
        >
          {/* Top Bar with counter and close button */}
          <div className="max-w-5xl w-full mx-auto flex items-center justify-between pb-4 border-b border-[#E2DBD0]">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#84796F]">
                {String(lightboxIndex + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')}
              </span>
              <span className="text-[#E2DBD0]">|</span>
              <span className="text-xs font-medium uppercase tracking-wider text-[#585048]">
                {currentItem.slotLabel}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              className="p-2 text-[#1C1815] hover:text-[#4F5D3A] border border-[#E2DBD0] rounded-xl hover:bg-[#EFE9DE] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F5D3A]"
              aria-label="Close lightbox"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Center Stage with Image/Slot and Prev/Next arrows */}
          <div className="flex-1 flex items-center justify-between gap-4 max-w-5xl w-full mx-auto py-6 min-h-0">
            {/* Prev Button */}
            <button
              type="button"
              onClick={showPrev}
              className="p-3 text-[#1C1815] hover:text-[#4F5D3A] border border-[#E2DBD0] rounded-xl hover:bg-[#EFE9DE] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F5D3A] shrink-0"
              aria-label="Previous image"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Visual Box */}
            <div className="flex-1 max-h-[70vh] flex flex-col items-center justify-center">
              <div
                className={`max-w-full max-h-[62vh] relative border border-[#E2DBD0] bg-white overflow-hidden ${
                  currentItem.aspect === '4:5'
                    ? 'aspect-[4/5] h-[62vh]'
                    : currentItem.aspect === '3:2'
                    ? 'aspect-[3/2] w-full max-w-2xl'
                    : 'aspect-square h-[55vh]'
                }`}
              >
                {currentItem.src ? (
                  <img
                    src={currentItem.src}
                    alt={currentItem.alt}
                    width={currentItem.width}
                    height={currentItem.height}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#EFECE6]/80 select-none">
                    <div className="w-16 h-16 rounded-full border border-[#D5CCC0] flex items-center justify-center text-[#4F5D3A] mb-4 bg-white/70">
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.25}
                          d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.25}
                          d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <span className="font-serif text-xl sm:text-2xl text-[#1C1815] font-normal">
                      {currentItem.slotLabel}
                    </span>
                    <span className="text-sm text-[#585048] max-w-xs mt-2 leading-relaxed">
                      {currentItem.sublabel}
                    </span>
                    <span className="text-xs text-[#84796F] mt-4 font-mono">
                      Image slot · {currentItem.aspect}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={showNext}
              className="p-3 text-[#1C1815] hover:text-[#4F5D3A] border border-[#E2DBD0] rounded-xl hover:bg-[#EFE9DE] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F5D3A] shrink-0"
              aria-label="Next image"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Lightbox Footer Caption */}
          <div className="max-w-5xl w-full mx-auto pt-4 border-t border-[#E2DBD0] text-center">
            <p className="text-sm sm:text-base text-[#1C1815] font-normal">
              {currentItem.caption}
            </p>
            <p className="text-xs text-[#84796F] mt-1">
              Use arrow keys or swipe to navigate · Esc to close
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
