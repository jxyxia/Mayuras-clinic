import React from 'react';
import { CLINIC_CONFIG, CLINIC_HOURS_SUMMARY_LINES } from '../config/clinicData';
import { useClinicStatus } from '../utils/useClinicStatus';
import { AppLink } from '../utils/router';
import { Reveal } from './Reveal';

export const Footer: React.FC = () => {
  const clinicStatus = useClinicStatus();
  const qualificationParts = CLINIC_CONFIG.doctorQualifications
    ? CLINIC_CONFIG.doctorQualifications.split(/,\s+/).filter(Boolean)
    : [];

  const indexLinks = [
    { to: '/', label: 'Home' },
    { to: '/treatments', label: 'Treatments' },
    { to: '/pathology-lab', label: 'Pathology Lab' },
    { to: '/diet-plans', label: 'Diet Plans' },
    { to: '/patient-results', label: 'Patient Results' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/book', label: 'Book Appointment' },
  ];

  return (
    <footer className="band-deep overflow-x-clip bg-[var(--bg-deep)] border-t border-[var(--line-deep)] text-[var(--on-deep)] pt-12 pb-20 sm:pt-16 sm:pb-12">
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-8 xl:px-10">
        {/* Main 4-column editorial footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-10 pb-8 sm:pb-12 border-b border-[var(--line-deep)]">
          {/* Col 1: Clinic Identity */}
          <Reveal variant="up" staggerIndex={0} className="min-w-0 md:col-span-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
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
            <div className="mt-2 text-xs text-[var(--on-deep-soft)] min-w-0">
              <span className="font-medium text-[var(--on-deep)] block">{CLINIC_CONFIG.doctorName}</span>
              <span className="block">{CLINIC_CONFIG.doctorTitle}</span>
              {qualificationParts.length > 0 ? (
                <p className="text-[var(--on-deep-soft)] text-[13px] leading-[1.5] sm:text-xs sm:leading-normal mt-1 sm:mt-0.5">
                  {qualificationParts.map((part, idx) => (
                    <React.Fragment key={part}>
                      <span className="inline-block whitespace-nowrap">
                        {part}
                        {idx < qualificationParts.length - 1 ? ',' : ''}
                      </span>
                      {idx < qualificationParts.length - 1 ? ' ' : null}
                    </React.Fragment>
                  ))}
                </p>
              ) : null}
            </div>
          </Reveal>

          {/* Col 2: Navigation Links */}
          <Reveal
            variant="up"
            staggerIndex={1}
            className="min-w-0 md:col-span-2 flex flex-col gap-2.5 sm:gap-3 pt-7 border-t border-[var(--line-deep)] sm:pt-0 sm:border-t-0"
          >
            <span className="text-xs uppercase tracking-widest text-[var(--on-deep-soft)] font-semibold">
              Index
            </span>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:block sm:space-y-2 text-sm text-[var(--on-deep)]">
              {indexLinks.map((link) => (
                <li key={link.to} className="min-w-0">
                  <AppLink
                    to={link.to}
                    className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[var(--on-deep-soft)] transition-colors"
                  >
                    <span className="motion-link underline decoration-[var(--on-deep)] decoration-1 underline-offset-4">
                      {link.label}
                    </span>
                  </AppLink>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Col 3: Address & Directions */}
          <Reveal
            variant="up"
            staggerIndex={2}
            className="min-w-0 md:col-span-3 flex flex-col gap-3 pt-7 border-t border-[var(--line-deep)] sm:pt-0 sm:border-t-0"
          >
            <span className="text-xs uppercase tracking-widest text-[var(--on-deep-soft)] font-semibold">
              Clinic Location
            </span>
            <address className="not-italic text-sm text-[var(--on-deep-soft)] leading-relaxed">
              {CLINIC_CONFIG.address.shop}
              <br />
              <span className="sm:hidden">{CLINIC_CONFIG.locationShort}</span>
              <span className="hidden sm:inline">{CLINIC_CONFIG.locationFull}</span>
              <br />
              {CLINIC_CONFIG.address.city}, {CLINIC_CONFIG.address.state} {CLINIC_CONFIG.address.pincode}
            </address>
            <div className="pt-0 sm:pt-1">
              <a
                href={CLINIC_CONFIG.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] sm:min-h-0 inline-flex items-center text-xs text-[var(--on-deep)] hover:text-[var(--on-deep-soft)] font-medium transition-colors"
              >
                <span className="motion-link underline decoration-[var(--on-deep)] decoration-1 underline-offset-4 inline-flex items-center gap-1">
                  <span>Get directions on Google Maps</span>
                  <span>↗</span>
                </span>
              </a>
            </div>
          </Reveal>

          {/* Col 4: Timings & Direct Contact */}
          <Reveal
            variant="up"
            staggerIndex={3}
            className="min-w-0 md:col-span-3 flex flex-col gap-3 pt-7 border-t border-[var(--line-deep)] sm:pt-0 sm:border-t-0"
          >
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
            <div className="pt-1 sm:pt-2 text-sm space-y-2 min-w-0">
              <div className="min-w-0">
                <span className="text-xs text-[var(--on-deep-soft)] block mb-0.5">Phone:</span>
                <div className="flex flex-col items-start">
                  {CLINIC_CONFIG.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      aria-label={`Call ${phone.display}`}
                      className="min-h-[44px] w-full sm:w-auto inline-flex items-center whitespace-nowrap font-medium text-[var(--on-deep)] hover:text-[var(--on-deep-soft)] transition-colors"
                    >
                      <span className="motion-link underline decoration-[var(--on-deep)] decoration-1 underline-offset-4 tabular-nums">
                        {phone.display}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
              <div className="pt-1">
                <a
                  href={`https://wa.me/${CLINIC_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message on WhatsApp"
                  className="motion-btn min-h-[48px] w-full sm:w-auto px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[var(--on-deep)] border border-[var(--line-deep)] bg-transparent hover:bg-[var(--line-deep)] transition-colors rounded-xl inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Message on WhatsApp</span>
                  <span className="btn-arrow">→</span>
                </a>
              </div>
              {/* Hidden while the config still holds the [CLIENT_EMAIL: ...] placeholder */}
              {!CLINIC_CONFIG.email.startsWith('[') && (
                <div className="min-w-0 pt-1">
                  <span className="text-xs text-[var(--on-deep-soft)]">Email: </span>
                  <a
                    href={`mailto:${CLINIC_CONFIG.email}`}
                    className="motion-link text-xs text-[var(--on-deep)] max-sm:break-all"
                  >
                    {CLINIC_CONFIG.email}
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Disclaimer & Copyright */}
        <Reveal variant="fade" delay={140} className="pt-6 sm:pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[var(--on-deep-soft)] min-w-0">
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
