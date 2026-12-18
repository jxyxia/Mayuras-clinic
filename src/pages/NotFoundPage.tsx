import React from 'react';
import { AppLink } from '../utils/router';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[65vh] flex items-center py-16 sm:py-24 bg-[var(--bg)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-6">
        <h1 className="page-title">
          Page not found
        </h1>
        <p className="page-lead !mt-0 !max-w-md">
          The page you are looking for does not exist or may have moved. Return to the clinic home page to explore treatments, lab tests, or book an appointment.
        </p>
        <div className="pt-2 flex flex-wrap justify-center items-center gap-4">
          <AppLink
            to="/"
            className="lens-btn"
          >
            Back to Home
          </AppLink>
          <AppLink
            to="/book"
            className="lens-btn lens-btn-quiet"
          >
            Book Appointment
          </AppLink>
        </div>
      </div>
    </div>
  );
};
