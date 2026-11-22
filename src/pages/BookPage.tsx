import React, { useState, useEffect, useMemo } from 'react';
import {
  CLINIC_CONFIG,
  CLINIC_HOURS,
  SLOT_MINUTES,
  CLINIC_HOURS_SUMMARY_LINES,
  DOCTOR_EDUCATION,
  LAB_TESTS_DATA,
} from '../config/clinicData';
import {
  getAvailableSlotsForDate,
  getKolkataNowParts,
  getDayKeyFromDateStr,
  getDayLabelFromDateStr,
  formatTimeRange,
} from '../utils/clinicHours';
import { useClinicStatus } from '../utils/useClinicStatus';
import { useRouter } from '../utils/router';
import { ClinicPhoto } from '../components/ClinicPhoto';
import { ExperienceSection } from '../components/ExperienceSection';
import { Reveal } from '../components/Reveal';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  timeSlot: string;
  concern: string;
  message: string;
  selectedTests: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  date?: string;
  timeSlot?: string;
  concern?: string;
}

export const BookPage: React.FC = () => {
  const { search } = useRouter();
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNowMs(Date.now());
    }, 60000);
    return () => window.clearInterval(intervalId);
  }, []);

  const clinicStatus = useClinicStatus();
  const kolkataNow = useMemo(() => getKolkataNowParts(new Date(nowMs)), [nowMs]);
  const todayStr = kolkataNow.dateStr;

  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    date: '', // Left empty by default as requested
    timeSlot: '', // Do not preselect a time slot as requested
    concern: 'Skin',
    message: '',
    selectedTests: '',
  });

  const availableSlots = useMemo(
    () => getAvailableSlotsForDate(formData.date, CLINIC_HOURS, SLOT_MINUTES, new Date(nowMs)),
    [formData.date, nowMs]
  );

  const selectedDayHoursText = useMemo(() => {
    if (!formData.date) {
      return CLINIC_HOURS_SUMMARY_LINES.join(' · ');
    }
    const dayKey = getDayKeyFromDateStr(formData.date);
    const dayLabel = getDayLabelFromDateStr(formData.date);
    const tuple = dayKey ? CLINIC_HOURS[dayKey] : null;
    if (!tuple || !dayLabel) {
      return CLINIC_HOURS_SUMMARY_LINES.join(' · ');
    }
    return `${dayLabel} hours: ${formatTimeRange(tuple)}`;
  }, [formData.date]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionFeedback, setSubmissionFeedback] = useState<string | null>(null);
  const [whatsAppUrl, setWhatsAppUrl] = useState<string>('');

  // Read URL query parameters on load and route updates to prefill form
  useEffect(() => {
    if (!search) return;
    const params = new URLSearchParams(search);

    const treatment = params.get('treatment');
    const category = params.get('category');
    const concern = params.get('concern');
    const service = params.get('service');
    const tests = params.get('tests');

    if (!treatment && !category && !concern && !service && !tests) {
      return;
    }

    const resolveTestLabels = (rawTests: string): string => {
      return rawTests
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean)
        .map((token) => {
          const lower = token.toLowerCase();
          const exact = LAB_TESTS_DATA.find(
            (item) => item.id.toLowerCase() === lower || item.name.toLowerCase() === lower
          );
          if (exact) return exact.name;
          const partialMatches = LAB_TESTS_DATA.filter((item) =>
            item.id.toLowerCase().includes(lower)
          );
          if (partialMatches.length === 1) return partialMatches[0].name;
          return token;
        })
        .join(', ');
    };

    setFormData((prev) => {
      let updatedConcern = prev.concern;
      let updatedMessage = prev.message;
      let updatedTests = prev.selectedTests;

      if (concern) {
        updatedConcern = concern;
      } else if (service === 'lab-test' || service === 'lab') {
        updatedConcern = 'Lab test';
      } else if (service === 'diet' || service === 'diet-consultation') {
        updatedConcern = 'Diet consultation';
      } else if (service === 'skin' || category === 'skin') {
        updatedConcern = 'Skin';
      } else if (service === 'hair' || category === 'hair') {
        updatedConcern = 'Hair';
      } else if (category === 'cosmetology') {
        updatedConcern = 'Cosmetology';
      }

      if (treatment) {
        updatedMessage = `Inquiring about: ${treatment}.`;
      }

      if (tests) {
        const formattedTests = resolveTestLabels(tests);
        updatedTests = formattedTests;
        updatedConcern = 'Lab test';
        updatedMessage = `Requested lab tests: ${formattedTests}.`;
      }

      return {
        ...prev,
        concern: updatedConcern,
        message: updatedMessage,
        selectedTests: updatedTests,
      };
    });
  }, [search]);

  // Reset timeSlot if selected date changes or current time moves past the slot
  useEffect(() => {
    if (formData.timeSlot && !availableSlots.includes(formData.timeSlot)) {
      setFormData((prev) => ({ ...prev, timeSlot: '' }));
    }
  }, [availableSlots, formData.timeSlot]);

  // Validate form fields
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }

    // Clean phone number (strip whitespace, hyphens, and leading +91 or 0)
    const rawDigits = formData.phone.replace(/[\s\-\+]/g, '');
    const cleanPhone =
      rawDigits.startsWith('91') && rawDigits.length === 12
        ? rawDigits.slice(2)
        : rawDigits.startsWith('0') && rawDigits.length === 11
        ? rawDigits.slice(1)
        : rawDigits;

    // Indian 10-digit mobile check: starts with 6, 7, 8, or 9
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!cleanPhone) {
      newErrors.phone = 'Please provide a contact phone number.';
    } else if (!phoneRegex.test(cleanPhone)) {
      newErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address or leave blank.';
      }
    }

    // Date validation: must be filled and not in past (Asia/Kolkata)
    if (!formData.date) {
      newErrors.date = 'Please pick a preferred date.';
    } else if (formData.date < todayStr) {
      newErrors.date = 'Please pick a date starting from today.';
    }

    // Time slot validation: must not be empty and must be valid for selected date
    if (!formData.timeSlot || !availableSlots.includes(formData.timeSlot)) {
      newErrors.timeSlot =
        formData.date && availableSlots.length === 0
          ? 'No remaining slots for this date. Please pick another date.'
          : 'Please select a time slot.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Build WhatsApp URL
  const buildWhatsAppUrl = (data: FormState) => {
    const lines = [
      `Hello Dr. Mayura, I would like to book an appointment at Mayura's Skin & Hair Clinic.`,
      `*Name:* ${data.fullName.trim()}`,
      `*Phone:* ${data.phone.trim()}`,
      data.email.trim() ? `*Email:* ${data.email.trim()}` : null,
      `*Date:* ${data.date}`,
      `*Time Slot:* ${data.timeSlot}`,
      `*Concern:* ${data.concern}`,
      data.selectedTests ? `*Requested Tests:* ${data.selectedTests}` : null,
      data.message.trim() ? `*Message:* ${data.message.trim()}` : null,
    ].filter(Boolean);

    const messageText = lines.join('\n');
    return `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    setSubmissionFeedback(null);

    const waLink = buildWhatsAppUrl(formData);
    setWhatsAppUrl(waLink);

    // Web3Forms submission logic
    try {
      if (
        CLINIC_CONFIG.web3FormsAccessKey &&
        CLINIC_CONFIG.web3FormsAccessKey !== 'YOUR_KEY_HERE'
      ) {
        const payload = {
          access_key: CLINIC_CONFIG.web3FormsAccessKey,
          subject: `New appointment request: ${formData.fullName}`,
          from_name: formData.fullName,
          email: formData.email.trim() || 'no-email-provided@patient.clinic',
          phone: formData.phone,
          preferred_date: formData.date,
          preferred_time: formData.timeSlot,
          concern: formData.concern,
          selected_lab_tests: formData.selectedTests || 'None',
          message: formData.message || 'No additional notes provided.',
        };

        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        const result = await response.json();
        if (result.success) {
          setSubmissionFeedback('Your request has been logged and sent to the clinic.');
        } else {
          setSubmissionFeedback(
            'We are connecting your request directly on WhatsApp to confirm your slot.'
          );
        }
      } else {
        setSubmissionFeedback(
          'Connecting your appointment details directly to Dr. Mayura on WhatsApp.'
        );
      }
    } catch (err) {
      console.warn('Web3Forms dispatch error:', err);
      setSubmissionFeedback(
        'Connecting your appointment details directly to Dr. Mayura on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
      setSubmitted(true);

      try {
        window.open(waLink, '_blank');
      } catch (e) {
        // Handled by explicit on-screen button
      }
    }
  };

  const handleResetForm = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      date: '',
      timeSlot: '',
      concern: 'Skin',
      message: '',
      selectedTests: '',
    });
    setErrors({});
  };

  return (
    <div className="min-h-screen py-12 sm:py-16 bg-[var(--bg)]">
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Header Title */}
        <Reveal variant="up" immediate className="max-w-2xl mb-12">
          <div className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold mb-2">
            Appointments & Location
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[var(--ink)] font-normal tracking-tight">
            Book an Appointment
          </h1>
          <p className="text-base text-[var(--ink-soft)] mt-4 leading-relaxed font-normal">
            Request an in-person consultation or lab test collection. We review requests promptly and confirm your appointment slot via WhatsApp and phone call.
          </p>
        </Reveal>

        {/* Compact Experience Stats Row */}
        <div className="mb-12">
          <ExperienceSection variant="compact" className="rounded-xl" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* ========================================================
              LEFT COLUMN: BOOKING FORM / CONFIRMATION (--bg-alt)
             ======================================================== */}
          <div className="lg:col-span-7">
            {submitted ? (
              /* Confirmation Screen */
              <Reveal variant="up" immediate>
                <div className="bg-[var(--bg-alt)] border border-[var(--line)] p-8 sm:p-10 flex flex-col gap-6 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--accent-tint)] border border-[var(--accent)]/30 flex items-center justify-center text-[var(--accent)]">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M5 13l4 4L19 7"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="motion-confirm-check"
                        />
                      </svg>
                    </div>
                    <div>
                      <h2 className="font-serif text-2xl text-[var(--ink)]">
                        Request Prepared
                      </h2>
                      <span className="text-xs text-[var(--ink-soft)]">
                        Appointment slot: {formData.date} at {formData.timeSlot}
                      </span>
                    </div>
                  </div>

                {submissionFeedback && (
                  <p className="text-xs text-[var(--ink-soft)] bg-[var(--field)] p-3 border border-[var(--line)] leading-relaxed rounded-lg">
                    {submissionFeedback}
                  </p>
                )}

                {/* Recap */}
                <div className="border-t border-b border-[var(--line)] py-4 space-y-2 text-xs text-[var(--ink-soft)]">
                  <div className="flex justify-between">
                    <span className="text-[var(--ink-soft)]">Patient name:</span>
                    <strong className="text-[var(--ink)]">{formData.fullName}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--ink-soft)]">Contact phone:</span>
                    <strong className="text-[var(--ink)]">{formData.phone}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--ink-soft)]">Concern:</span>
                    <strong className="text-[var(--ink)]">{formData.concern}</strong>
                  </div>
                  {formData.selectedTests && (
                    <div className="flex justify-between">
                      <span className="text-[var(--ink-soft)]">Selected tests:</span>
                      <strong className="text-[var(--ink)] text-right max-w-xs">{formData.selectedTests}</strong>
                    </div>
                  )}
                  {formData.message && (
                    <div className="pt-2 border-t border-[var(--line)]">
                      <span className="text-[var(--ink-soft)] block mb-1">Notes:</span>
                      <p className="italic text-[var(--ink)]">{formData.message}</p>
                    </div>
                  )}
                </div>

                {/* WhatsApp Action button */}
                <div className="flex flex-col gap-3">
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="motion-btn w-full text-center px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] border border-[var(--accent)] transition-colors flex items-center justify-center gap-2 rounded-xl"
                  >
                    <span>Open WhatsApp to Confirm Now</span>
                    <span className="btn-arrow">→</span>
                  </a>

                  <p className="text-[11px] text-[var(--ink-soft)] text-center">
                    If WhatsApp did not open automatically, click the button above to send your appointment details to the clinic.
                  </p>
                </div>

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="motion-link text-xs text-[var(--accent)] underline decoration-[var(--accent)] decoration-1 underline-offset-4 hover:text-[var(--accent-hover)] cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
                </div>
              </Reveal>
            ) : (
              /* Active Form */
              <Reveal variant="up">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-[var(--bg-alt)] border border-[var(--line)] p-6 sm:p-10 space-y-6 rounded-xl"
                >
                  <div className="border-b border-[var(--line)] pb-4">
                    <h2 className="font-serif text-2xl text-[var(--ink)]">
                      Patient Information
                    </h2>
                    <p className="text-xs text-[var(--ink-soft)] mt-1">
                      Fill in your contact and timing preferences below.
                    </p>
                  </div>

                  {/* Full Name */}
                  <Reveal variant="up" staggerIndex={0} staggerStep={60}>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                      Full Name <span className="text-[var(--accent)]">*</span>
                    </label>
                    <div className="motion-field-wrap">
                      <input
                        type="text"
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="e.g. Aditi Sharma"
                        className={`w-full px-4 py-2.5 bg-[var(--field)] border text-sm text-[var(--ink)] focus:outline-none transition-colors rounded-xl ${
                          errors.fullName ? 'border-[var(--danger)]' : 'border-[var(--line)] focus:border-[var(--accent)]'
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="motion-error-enter text-[11px] text-[var(--danger)] mt-1">{errors.fullName}</p>
                    )}
                  </Reveal>

                  {/* Phone & Email */}
                  <Reveal variant="up" staggerIndex={1} staggerStep={60} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                        Phone Number <span className="text-[var(--accent)]">*</span>
                      </label>
                      <div className="motion-field-wrap">
                        <input
                          type="tel"
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => {
                            setFormData({ ...formData, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder="e.g. 9876543210"
                          className={`w-full px-4 py-2.5 bg-[var(--field)] border text-sm text-[var(--ink)] focus:outline-none transition-colors rounded-xl ${
                            errors.phone ? 'border-[var(--danger)]' : 'border-[var(--line)] focus:border-[var(--accent)]'
                          }`}
                        />
                      </div>
                      {errors.phone ? (
                        <p className="motion-error-enter text-[11px] text-[var(--danger)] mt-1">{errors.phone}</p>
                      ) : (
                        <span className="text-[10px] text-[var(--ink-soft)] block mt-1">10-digit mobile number</span>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                        Email Address <span className="text-[var(--ink-soft)] font-normal">(Optional)</span>
                      </label>
                      <div className="motion-field-wrap">
                        <input
                          type="email"
                          id="email"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="e.g. aditi@example.com"
                          className={`w-full px-4 py-2.5 bg-[var(--field)] border text-sm text-[var(--ink)] focus:outline-none transition-colors rounded-xl ${
                            errors.email ? 'border-[var(--danger)]' : 'border-[var(--line)] focus:border-[var(--accent)]'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="motion-error-enter text-[11px] text-[var(--danger)] mt-1">{errors.email}</p>
                      )}
                    </div>
                  </Reveal>

                  {/* Date & Time Slot */}
                  <Reveal variant="up" staggerIndex={2} staggerStep={60} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Date Picker */}
                    <div>
                      <label htmlFor="date" className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                        Preferred Date <span className="text-[var(--accent)]">*</span>
                      </label>
                      <div className="motion-field-wrap">
                        <input
                          type="date"
                          id="date"
                          min={todayStr}
                          value={formData.date}
                          onChange={(e) => {
                            const nextDate = e.target.value;
                            const nextSlots = getAvailableSlotsForDate(
                              nextDate,
                              CLINIC_HOURS,
                              SLOT_MINUTES,
                              new Date(nowMs)
                            );
                            setFormData((prev) => ({
                              ...prev,
                              date: nextDate,
                              timeSlot: nextSlots.includes(prev.timeSlot) ? prev.timeSlot : '',
                            }));
                            if (errors.date || errors.timeSlot) {
                              setErrors((prev) => ({ ...prev, date: undefined, timeSlot: undefined }));
                            }
                          }}
                          className={`w-full px-4 py-2.5 bg-[var(--field)] border text-sm text-[var(--ink)] focus:outline-none transition-colors rounded-xl ${
                            errors.date ? 'border-[var(--danger)]' : 'border-[var(--line)] focus:border-[var(--accent)]'
                          }`}
                        />
                      </div>
                      {errors.date ? (
                        <p className="motion-error-enter text-[11px] text-[var(--danger)] mt-1">{errors.date}</p>
                      ) : (
                        <span className="text-[10px] text-[var(--ink-soft)] block mt-1">
                          {CLINIC_HOURS_SUMMARY_LINES.join(' · ')}
                        </span>
                      )}
                    </div>

                    {/* Time Slot */}
                    <div>
                      <label htmlFor="timeSlot" className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                        Time Slot <span className="text-[var(--accent)]">*</span>
                      </label>
                      <div className="motion-field-wrap">
                        <select
                          id="timeSlot"
                          value={formData.timeSlot}
                          disabled={!formData.date || availableSlots.length === 0}
                          onChange={(e) => {
                            setFormData({ ...formData, timeSlot: e.target.value });
                            if (errors.timeSlot) setErrors({ ...errors, timeSlot: undefined });
                          }}
                          className={`w-full px-4 py-2.5 bg-[var(--field)] border text-sm text-[var(--ink)] focus:outline-none transition-colors rounded-xl disabled:bg-[var(--bg)] disabled:text-[var(--ink-soft)] ${
                            errors.timeSlot ? 'border-[var(--danger)]' : 'border-[var(--line)] focus:border-[var(--accent)]'
                          }`}
                        >
                          <option value="" disabled>
                            {!formData.date
                              ? 'Select a date first'
                              : availableSlots.length === 0
                              ? 'No remaining slots today'
                              : 'Select a time slot'}
                          </option>
                          {availableSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                      {errors.timeSlot ? (
                        <p className="motion-error-enter text-[11px] text-[var(--danger)] mt-1">{errors.timeSlot}</p>
                      ) : (
                        <span className="text-[10px] text-[var(--ink-soft)] block mt-1">
                          {formData.date && availableSlots.length === 0
                            ? 'No remaining slots today. Please pick another date.'
                            : selectedDayHoursText}
                        </span>
                      )}
                    </div>
                  </Reveal>

                  {/* Concern dropdown */}
                  <Reveal variant="up" staggerIndex={3} staggerStep={60}>
                    <label htmlFor="concern" className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                      What you need help with <span className="text-[var(--accent)]">*</span>
                    </label>
                    <div className="motion-field-wrap">
                      <select
                        id="concern"
                        value={formData.concern}
                        onChange={(e) => setFormData({ ...formData, concern: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[var(--field)] border border-[var(--line)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)] transition-colors rounded-xl"
                      >
                        <option value="Skin">Skin Treatment (Acne, Melasma, Peels, Microblading, Laser)</option>
                        <option value="Hair">Hair Treatment (Hairfall, Dandruff, PRP, GFC, Alopecia)</option>
                        <option value="Diet consultation">Diet consultation</option>
                        <option value="Lab test">In-House Pathology Lab Test</option>
                        <option value="Not sure">Not sure / General Consultation</option>
                      </select>
                    </div>
                  </Reveal>

                  {/* Selected Tests Note */}
                  {formData.selectedTests && (
                    <div className="motion-panel-slide p-3 bg-[var(--field)] border border-[var(--accent)]/30 text-xs rounded-xl">
                      <span className="font-semibold text-[var(--accent)] block mb-0.5">
                        Selected Pathology Tests:
                      </span>
                      <span className="text-[var(--ink)]">{formData.selectedTests}</span>
                    </div>
                  )}

                  {/* Message */}
                  <Reveal variant="up" staggerIndex={4} staggerStep={60}>
                    <label htmlFor="message" className="block text-xs font-semibold text-[var(--ink)] mb-1.5">
                      Notes or Symptoms <span className="text-[var(--ink-soft)] font-normal">(Optional)</span>
                    </label>
                    <div className="motion-field-wrap">
                      <textarea
                        id="message"
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe how long you have had this concern, or any previous treatments..."
                        className="w-full px-4 py-2.5 bg-[var(--field)] border border-[var(--line)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)] transition-colors rounded-xl"
                      />
                    </div>
                  </Reveal>

                  {/* Submit Action */}
                  <Reveal variant="up" staggerIndex={5} staggerStep={60} className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="motion-btn w-full py-3.5 px-6 text-xs font-semibold tracking-wider uppercase text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-70 transition-colors border border-[var(--accent)] flex items-center justify-center gap-2 rounded-xl cursor-pointer"
                    >
                      {submitting ? (
                        <span className="motion-loading-calm">Processing...</span>
                      ) : (
                        <>
                          <span>Submit appointment request</span>
                          <span className="btn-arrow">→</span>
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-[var(--ink-soft)] text-center mt-2.5 leading-relaxed">
                      Submitting forwards your request to the clinic and opens WhatsApp to confirm directly with our reception desk.
                    </p>
                  </Reveal>
                </form>
              </Reveal>
            )}
          </div>

          {/* ========================================================
              RIGHT COLUMN: CLEAN INFO & MAP
             ======================================================== */}
          <div className="lg:col-span-5 space-y-10">
            {/* Direct Contact */}
            <Reveal variant="up" className="pb-8 border-b border-[var(--line)]">
              <h2 className="font-serif text-2xl text-[var(--ink)] font-normal mb-2">
                Prefer to call or message?
              </h2>
              <p className="text-xs text-[var(--ink-soft)] leading-relaxed mb-6">
                Our clinic team is available to assist with timing inquiries, directions, or immediate appointment confirmations.
              </p>

              <div className="space-y-3">
                {/* Call button */}
                <a
                  href={`tel:${CLINIC_CONFIG.phoneTel}`}
                  className="motion-btn w-full py-3 px-4 text-xs font-medium text-[var(--ink)] border border-[var(--line)] bg-[var(--field)] hover:bg-[var(--bg-alt)] transition-colors flex items-center justify-between gap-3 rounded-xl"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <span className="font-semibold text-sm">Call {CLINIC_CONFIG.phoneDisplay}</span>
                    <span className="font-sans text-xs font-normal text-[var(--ink)]">
                      {clinicStatus}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--accent)] shrink-0 inline-flex items-center gap-1">
                    <span>Direct call</span>
                    <span className="btn-arrow">→</span>
                  </span>
                </a>

                {/* WhatsApp button */}
                <a
                  href={`https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    "Hello Dr. Mayura, I would like to check today's appointment availability."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="motion-btn w-full py-3 px-4 text-xs font-medium text-[var(--ink)] border border-[var(--line)] bg-[var(--field)] hover:bg-[var(--bg-alt)] transition-colors flex items-center justify-between rounded-xl"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)]"></span>
                    <span className="font-semibold text-sm text-[var(--ink)]">Message on WhatsApp</span>
                  </div>
                  <span className="text-xs text-[var(--accent)] inline-flex items-center gap-1">
                    <span>Chat</span>
                    <span className="btn-arrow">→</span>
                  </span>
                </a>
              </div>
            </Reveal>

            {/* Clinic Timings */}
            <Reveal variant="up" delay={70} className="pb-8 border-b border-[var(--line)]">
              <h3 className="font-serif text-xl text-[var(--ink)] font-normal mb-3">
                Clinic hours
              </h3>

              <div className="divide-y divide-[var(--line)] text-xs">
                {CLINIC_CONFIG.timingsSchedule.map((t) => (
                  <div key={t.day} className="py-2 flex items-center justify-between">
                    <span className="text-[var(--ink)] font-medium">{t.day}</span>
                    <span className="text-[var(--ink-soft)]">
                      {t.hours}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Google Maps Embed & Address */}
            <div>
              <Reveal variant="up">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-serif text-xl text-[var(--ink)] font-normal">
                    Location and directions
                  </h3>
                  <a
                    href={CLINIC_CONFIG.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="motion-link text-xs text-[var(--accent)] font-medium underline decoration-[var(--accent)] decoration-1 underline-offset-4 hover:text-[var(--accent-hover)] inline-flex items-center gap-1"
                  >
                    <span>Get directions</span>
                    <span>↗</span>
                  </a>
                </div>

                <address className="not-italic text-xs text-[var(--ink-soft)] leading-relaxed mb-4">
                  <strong className="text-[var(--ink)]">{CLINIC_CONFIG.address.shop}</strong>, {CLINIC_CONFIG.address.street}, {CLINIC_CONFIG.address.locality}, {CLINIC_CONFIG.address.city}, {CLINIC_CONFIG.address.state} {CLINIC_CONFIG.address.pincode}
                </address>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                {/* Storefront photo */}
                <div className="sm:col-span-5 w-full max-w-[320px]">
                  <Reveal variant="image">
                    <ClinicPhoto
                      src="/images/clinic-storefront.webp"
                      alt="Clinic entrance with signboards, Nirman Square"
                      width={1200}
                      height={1600}
                      aspect="4:5"
                      loading="lazy"
                      objectPosition="center"
                      className="w-full rounded-xl"
                      fallbackLabel="Clinic entrance"
                      fallbackSublabel="Signboards at Nirman Square"
                    />
                  </Reveal>
                  <p className="mt-2 text-xs text-[var(--ink-soft)] leading-snug">
                    Look for the blue lab board and the white clinic board above the entrance.
                  </p>
                </div>

                {/* Google Maps Embed — fades in on scroll, keeps loading="lazy" */}
                <Reveal variant="fade" className="sm:col-span-7 w-full h-full min-h-[220px]">
                  <div className="relative w-full h-56 sm:h-[260px] border border-[var(--line)] overflow-hidden bg-[var(--bg-alt)] rounded-xl">
                    <iframe
                      title="Google Maps Location of Mayura's Skin & Hair Clinic"
                      src={CLINIC_CONFIG.mapsEmbedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            DOCTOR'S EDUCATIONAL BACKGROUND & MEDICAL TRAINING
           ======================================================== */}
        <section id="credentials" className="mt-20 pt-12 border-t border-[var(--line)]">
          <Reveal variant="up" className="max-w-2xl mb-10">
            <div className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold mb-2">
              Credentials & Clinical Training
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--ink)] font-normal tracking-tight">
              Educational Background of Dr. Mayura
            </h2>
            <p className="text-sm text-[var(--ink-soft)] mt-3 leading-relaxed font-normal">
              Over two decades of clinical practice in Pune, combining foundational medical education with modern pharmacology, clinical nutrition, cosmetology, and trichology.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DOCTOR_EDUCATION.map((item, idx) => (
              <Reveal
                key={item.degree + item.year}
                variant="up"
                staggerIndex={idx}
                className="bg-[var(--field)] border border-[var(--line)] p-6 rounded-xl flex flex-col justify-between hover:border-[var(--accent)] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs text-[var(--accent)] font-semibold bg-[var(--accent-tint)] px-2.5 py-0.5 border border-[var(--accent)]/25 rounded-md">
                      {item.year}
                    </span>
                    <span className="text-[11px] text-[var(--ink-soft)]">
                      {item.city}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-medium text-[var(--ink)] mb-1 leading-snug">
                    {item.degree}
                  </h3>

                  <div className="text-xs font-semibold text-[var(--accent)] mb-2 leading-snug">
                    {item.institution}
                  </div>

                  <div className="text-xs font-medium text-[var(--ink)] mb-3">
                    {item.fullTitle}
                  </div>

                  <p className="text-xs text-[var(--ink-soft)] leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
