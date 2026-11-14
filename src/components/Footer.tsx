import React from 'react';
import { CLINIC_CONFIG, CLINIC_HOURS_SUMMARY_LINES } from '../config/clinicData';
import { useClinicStatus } from '../utils/useClinicStatus';
import { AppLink } from '../utils/router';

export const Footer: React.FC = () => {
  const clinicStatus = useClinicStatus();
  return (
    <footer className="bg-[#FAF8F5] border-t border-[#E2DBD0] text-[#1C1815] pt-16 pb-12 mt-20">
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Main 4-column editorial footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E2DBD0]">
          {/* Col 1: Clinic Identity */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-2xl font-medium tracking-tight text-[#1C1815]">
                Mayura's
              </span>
              <span className="text-xs uppercase tracking-widest text-[#585048] font-medium">
                Skin & Hair Clinic
              </span>
            </div>
            <p className="text-xs text-[#84796F] font-normal">
              {CLINIC_CONFIG.nameRegional}
            </p>
            <p className="text-sm text-[#585048] leading-relaxed mt-2">
              Cosmetology, hair care, and trichology. We look for underlying causes and carry out lab tests in our clinic.
            </p>
            <div className="mt-2 text-xs text-[#585048]">
              <span className="font-medium text-[#1C1815]">{CLINIC_CONFIG.doctorName}</span>
              <br />
              <span>{CLINIC_CONFIG.doctorTitle}</span>
              {CLINIC_CONFIG.doctorQualifications ? (
                <>
                  <br />
                  <span className="text-[#84796F] text-[11px]">{CLINIC_CONFIG.doctorQualifications}</span>
                </>
              ) : null}
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[#84796F] font-semibold">
              Index
            </span>
            <ul className="space-y-2 text-sm text-[#585048]">
              <li>
                <AppLink to="/" className="hover:text-[#4F5D3A] transition-colors">
                  Home
                </AppLink>
              </li>
              <li>
                <AppLink to="/treatments" className="hover:text-[#4F5D3A] transition-colors">
                  Treatments
                </AppLink>
              </li>
              <li>
                <AppLink to="/pathology-lab" className="hover:text-[#4F5D3A] transition-colors">
                  Pathology Lab
                </AppLink>
              </li>
              <li>
                <AppLink to="/diet-plans" className="hover:text-[#4F5D3A] transition-colors">
                  Diet Plans
                </AppLink>
              </li>
              <li>
                <AppLink to="/gallery" className="hover:text-[#4F5D3A] transition-colors">
                  Gallery
                </AppLink>
              </li>
              <li>
                <AppLink to="/book" className="hover:text-[#4F5D3A] transition-colors">
                  Book Appointment
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Col 3: Address & Directions */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[#84796F] font-semibold">
              Clinic Location
            </span>
            <address className="not-italic text-sm text-[#585048] leading-relaxed">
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
                className="text-xs text-[#4F5D3A] hover:underline font-medium inline-flex items-center gap-1"
              >
                <span>Get directions on Google Maps</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* Col 4: Timings & Direct Contact */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[#84796F] font-semibold">
              Hours & Inquiries
            </span>
            <div className="text-sm text-[#585048] leading-relaxed space-y-0.5">
              <p className="font-medium text-[#1C1815]">Clinic Hours</p>
              {CLINIC_HOURS_SUMMARY_LINES.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="text-xs text-[#1C1815] font-sans pt-1">
                {clinicStatus}
              </p>
            </div>
            <div className="pt-2 text-sm space-y-1">
              <div>
                <span className="text-xs text-[#84796F]">Phone: </span>
                <a
                  href={`tel:${CLINIC_CONFIG.phoneTel}`}
                  className="font-medium text-[#1C1815] hover:text-[#4F5D3A]"
                >
                  {CLINIC_CONFIG.phoneDisplay}
                </a>
              </div>
              <div>
                <span className="text-xs text-[#84796F]">Email: </span>
                <span className="text-xs text-[#585048] font-mono">{CLINIC_CONFIG.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#84796F]">
          <p className="max-w-2xl leading-relaxed">
            Information on this site is for general awareness and does not replace a medical consultation. Treatment recommendations are made only after an in-person assessment.
          </p>
          <p className="shrink-0">
            © {new Date().getFullYear()} Mayura's Skin & Hair Clinic.
          </p>
        </div>
      </div>
    </footer>
  );
};
