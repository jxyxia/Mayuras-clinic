import React from 'react';
import { AppLink } from '../utils/router';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[65vh] flex items-center py-16 sm:py-24 bg-[var(--bg)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <div className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
            404
          </div>
          <span aria-hidden="true" className="w-10 h-px bg-[var(--detail)]" />
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-[var(--ink)] font-normal tracking-tight">
          Page not found
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-soft)] max-w-md leading-relaxed">
          The page you are looking for does not exist or may have moved. Return to the clinic home page to explore treatments, lab tests, or book an appointment.
        </p>
        <div className="pt-2 flex flex-wrap justify-center items-center gap-4">
          <AppLink
            to="/"
            className="px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] btn-sheen transition-colors border border-[var(--accent)] rounded-xl"
          >
            Back to Home
          </AppLink>
          <AppLink
            to="/book"
            className="px-6 py-3.5 text-xs font-medium tracking-wider text-[var(--ink)] border border-[var(--line-soft)] bg-[var(--field)] hover:bg-[var(--bg-alt)] transition-colors rounded-2xl"
          >
            Book Appointment
          </AppLink>
        </div>
      </div>
    </div>
  );
};
