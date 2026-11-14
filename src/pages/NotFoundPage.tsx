import React from 'react';
import { AppLink } from '../utils/router';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[65vh] flex items-center py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-6">
        <div className="text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold">
          404
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#1C1815] font-normal tracking-tight">
          Page not found
        </h1>
        <p className="text-sm sm:text-base text-[#585048] max-w-md leading-relaxed">
          The page you are looking for does not exist or may have moved. Return to the clinic home page to explore treatments, lab tests, or book an appointment.
        </p>
        <div className="pt-2 flex flex-wrap justify-center items-center gap-4">
          <AppLink
            to="/"
            className="px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#4F5D3A] hover:bg-[#3E492D] transition-colors border border-[#3E492D] rounded-xl shadow-xs"
          >
            Back to Home
          </AppLink>
          <AppLink
            to="/book"
            className="px-6 py-3.5 text-xs font-medium tracking-wider text-[#1C1815] border border-[#E2DBD0] bg-white hover:bg-[#EFE9DE] transition-colors rounded-xl shadow-xs"
          >
            Book Appointment
          </AppLink>
        </div>
      </div>
    </div>
  );
};
