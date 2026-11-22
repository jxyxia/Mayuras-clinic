import React from 'react';
import { CLINIC_CONFIG, CLINIC_HOURS_SUMMARY_LINES } from '../config/clinicData';
import { useClinicStatus } from '../utils/useClinicStatus';
import { AppLink } from '../utils/router';
import { Reveal } from './Reveal';

export const Footer: React.FC = () => {
  const clinicStatus = useClinicStatus();
  return (
    <footer className="band-deep bg-[var(--bg-deep)] border-t border-[var(--line-deep)] text-[var(--on-deep)] pt-16 pb-12">
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Main 4-column editorial footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--line-deep)]">
          {/* Col 1: Clinic Identity */}
          <Reveal variant="up" staggerIndex={0} className="md:col-span-4 flex flex-col gap-3">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-2xl font-medium tracking-tight text-[var(--on-deep)]">
                Mayura's
              </span>
              <span className="text-xs uppercase tracking-widest text-[var(--on-deep-soft)] font-medium">
                Skin & Hair Clinic
              </span>
            </div>
            <p className="text-xs text-[var(--on-deep-soft)] font-normal">
              {CLINIC_CONFIG.nameRegional}
            </p>
            <p className="text-sm text-[var(--on-deep-soft)] leading-relaxed mt-2">
              Cosmetology, hair care, and trichology. We look for underlying causes and carry out lab tests in our clinic.
            </p>
            <div className="mt-2 text-xs text-[var(--on-deep-soft)]">
              <span className="font-medium text-[var(--on-deep)]">{CLINIC_CONFIG.doctorName}</span>
              <br />
              <span>{CLINIC_CONFIG.doctorTitle}</span>
              {CLINIC_CONFIG.doctorQualifications ? (
                <>
                  <br />
                  <span className="text-[var(--on-deep-soft)] text-[11px]">{CLINIC_CONFIG.doctorQualifications}</span>
                </>
              ) : null}
            </div>
          </Reveal>

          {/* Col 2: Navigation Links */}
          <Reveal variant="up" staggerIndex={1} className="md:col-span-2 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[var(--on-deep-soft)] font-semibold">
              Index
            </span>
            <ul className="space-y-2 text-sm text-[var(--on-deep)]">
              <li>
                <AppLink to="/" className="motion-link underline decoration-[var(--on-deep)] decoration-1 underline-offset-4 hover:text-[var(--on-deep-soft)] transition-colors">
                  Home
                </AppLink>
              </li>
              <li>
                <AppLink to="/treatments" className="motion-link underline decoration-[var(--on-deep)] decoration-1 underline-offset-4 hover:text-[var(--on-deep-soft)] transition-colors">
                  Treatments
                </AppLink>
              </li>
              <li>
                <AppLink to="/pathology-lab" className="motion-link underline decoration-[var(--on-deep)] decoration-1 underline-offset-4 hover:text-[var(--on-deep-soft)] transition-colors">
                  Pathology Lab
                </AppLink>
              </li>
              <li>
                <AppLink to="/diet-plans" className="motion-link underline decoration-[var(--on-deep)] decoration-1 underline-offset-4 hover:text-[var(--on-deep-soft)] transition-colors">
                  Diet Plans
                </AppLink>
              </li>
              <li>
                <AppLink to="/patient-results" className="motion-link underline decoration-[var(--on-deep)] decoration-1 underline-offset-4 hover:text-[var(--on-deep-soft)] transition-colors">
                  Patient Results
                </AppLink>
              </li>
              <li>
                <AppLink to="/gallery" className="motion-link underline decoration-[var(--on-deep)] decoration-1 underline-offset-4 hover:text-[var(--on-deep-soft)] transition-colors">
                  Gallery
                </AppLink>
              </li>
              <li>
                <AppLink to="/book" className="motion-link underline decoration-[var(--on-deep)] decoration-1 underline-offset-4 hover:text-[var(--on-deep-soft)] transition-colors">
                  Book Appointment
                </AppLink>
              </li>
            </ul>
          </Reveal>

          {/* Col 3: Address & Directions */}
          <Reveal variant="up" staggerIndex={2} className="md:col-span-3 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[var(--on-deep-soft)] font-semibold">
              Clinic Location
            </span>
            <address className="not-italic text-sm text-[var(--on-deep-soft)] leading-relaxed">
              {CLINIC_CONFIG.address.shop}
              <br />
              {CLINIC_CONFIG.address.street}
              <br />
              {CLINIC_CONFIG.address.locality}
              <br />
              {CLINIC_CONFIG.address.city}, {CLINIC_CONFIG.address.state} {CLINIC_CONFIG.address.pincode}
            </address>
            <div className="pt-1">
              <a
                href={CLINIC_CONFIG.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="motion-link text-xs text-[var(--on-deep)] underline decoration-[var(--on-deep)] decoration-1 underline-offset-4 hover:text-[var(--on-deep-soft)] font-medium inline-flex items-center gap-1 transition-colors"
              >
                <span>Get directions on Google Maps</span>
                <span>↗</span>
              </a>
            </div>
          </Reveal>

          {/* Col 4: Timings & Direct Contact */}
          <Reveal variant="up" staggerIndex={3} className="md:col-span-3 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[var(--on-deep-soft)] font-semibold">
              Hours & Inquiries
            </span>
            <div className="text-sm text-[var(--on-deep-soft)] leading-relaxed space-y-0.5">
              <p className="font-medium text-[var(--on-deep)]">Clinic Hours</p>
              {CLINIC_HOURS_SUMMARY_LINES.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="text-xs text-[var(--on-deep)] font-sans pt-1">
                {clinicStatus}
              </p>
            </div>
            <div className="pt-2 text-sm space-y-1">
              <div>
                <span className="text-xs text-[var(--on-deep-soft)]">Phone: </span>
                <a
                  href={`tel:${CLINIC_CONFIG.phoneTel}`}
                  className="motion-link font-medium text-[var(--on-deep)] underline decoration-[var(--on-deep)] decoration-1 underline-offset-4 hover:text-[var(--on-deep-soft)] transition-colors"
                >
                  {CLINIC_CONFIG.phoneDisplay}
                </a>
              </div>
              <div>
                <span className="text-xs text-[var(--on-deep-soft)]">Email: </span>
                <span className="text-xs text-[var(--on-deep-soft)] font-mono">{CLINIC_CONFIG.email}</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Disclaimer & Copyright */}
        <Reveal variant="fade" delay={140} className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[var(--on-deep-soft)]">
          <p className="max-w-2xl leading-relaxed">
            Information on this site is for general awareness and does not replace a medical consultation. Treatment recommendations are made only after an in-person assessment.
          </p>
          <p className="shrink-0">
            © {new Date().getFullYear()} Mayura's Skin & Hair Clinic.
          </p>
        </Reveal>
      </div>
    </footer>
  );
};
