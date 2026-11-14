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
    <div className="min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Header Title */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold mb-2">
            Appointments & Location
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1C1815] font-normal tracking-tight">
            Book an Appointment
          </h1>
          <p className="text-base text-[#585048] mt-4 leading-relaxed font-normal">
            Request an in-person consultation or lab test collection. We review requests promptly and confirm your appointment slot via WhatsApp and phone call.
          </p>
        </div>

        {/* Compact Experience Stats Row */}
        <div className="mb-12">
          <ExperienceSection variant="compact" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* ========================================================
              LEFT COLUMN: BOOKING FORM / CONFIRMATION
             ======================================================== */}
          <div className="lg:col-span-7">
            {submitted ? (
              /* Confirmation Screen */
              <div className="bg-white border border-[#4F5D3A]/40 p-8 sm:p-10 flex flex-col gap-6 rounded-xl shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F0F3EC] border border-[#4F5D3A]/30 flex items-center justify-center text-[#4F5D3A] font-bold">
                    ✓
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl text-[#1C1815]">
                      Request Prepared
                    </h2>
                    <span className="text-xs text-[#84796F]">
                      Appointment slot: {formData.date} at {formData.timeSlot}
                    </span>
                  </div>
                </div>

                {submissionFeedback && (
                  <p className="text-xs text-[#585048] bg-[#FAF8F5] p-3 border border-[#E2DBD0] leading-relaxed rounded-lg">
                    {submissionFeedback}
                  </p>
                )}

                {/* Recap */}
                <div className="border-t border-b border-[#E2DBD0] py-4 space-y-2 text-xs text-[#585048]">
                  <div className="flex justify-between">
                    <span className="text-[#84796F]">Patient name:</span>
                    <strong className="text-[#1C1815]">{formData.fullName}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#84796F]">Contact phone:</span>
                    <strong className="text-[#1C1815]">{formData.phone}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#84796F]">Concern:</span>
                    <strong className="text-[#1C1815]">{formData.concern}</strong>
                  </div>
                  {formData.selectedTests && (
                    <div className="flex justify-between">
                      <span className="text-[#84796F]">Selected tests:</span>
                      <strong className="text-[#1C1815] text-right max-w-xs">{formData.selectedTests}</strong>
                    </div>
                  )}
                  {formData.message && (
                    <div className="pt-2 border-t border-[#E2DBD0]/60">
                      <span className="text-[#84796F] block mb-1">Notes:</span>
                      <p className="italic text-[#1C1815]">{formData.message}</p>
                    </div>
                  )}
                </div>

                {/* WhatsApp Action button */}
                <div className="flex flex-col gap-3">
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#25D366] hover:bg-[#1EBE5D] transition-colors flex items-center justify-center gap-2 rounded-xl shadow-xs"
                  >
                    <span>Open WhatsApp to Confirm Now</span>
                    <span>→</span>
                  </a>

                  <p className="text-[11px] text-[#84796F] text-center">
                    If WhatsApp did not open automatically, click the button above to send your appointment details to the clinic.
                  </p>
                </div>

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="text-xs text-[#84796F] underline hover:text-[#1C1815]"
                  >
                    Submit another request
                  </button>
                </div>
              </div>
            ) : (
              /* Active Form */
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-[#E2DBD0] p-6 sm:p-10 space-y-6 rounded-xl shadow-xs"
              >
                <div className="border-b border-[#E2DBD0] pb-4">
                  <h2 className="font-serif text-2xl text-[#1C1815]">
                    Patient Information
                  </h2>
                  <p className="text-xs text-[#84796F] mt-1">
                    Fill in your contact and timing preferences below.
                  </p>
                </div>

                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-[#1C1815] mb-1.5">
                    Full Name <span className="text-[#4F5D3A]">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData({ ...formData, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="e.g. Aditi Sharma"
                    className={`w-full px-4 py-2.5 bg-white border text-sm text-[#1C1815] focus:outline-none transition-colors rounded-xl ${
                      errors.fullName ? 'border-red-600' : 'border-[#E2DBD0] focus:border-[#4F5D3A]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-[11px] text-red-600 mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-[#1C1815] mb-1.5">
                      Phone Number <span className="text-[#4F5D3A]">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="e.g. 9876543210"
                      className={`w-full px-4 py-2.5 bg-white border text-sm text-[#1C1815] focus:outline-none transition-colors rounded-xl ${
                        errors.phone ? 'border-red-600' : 'border-[#E2DBD0] focus:border-[#4F5D3A]'
                      }`}
                    />
                    {errors.phone ? (
                      <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>
                    ) : (
                      <span className="text-[10px] text-[#84796F] block mt-1">10-digit mobile number</span>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-[#1C1815] mb-1.5">
                      Email Address <span className="text-[#84796F] font-normal">(Optional)</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="e.g. aditi@example.com"
                      className={`w-full px-4 py-2.5 bg-white border text-sm text-[#1C1815] focus:outline-none transition-colors rounded-xl ${
                        errors.email ? 'border-red-600' : 'border-[#E2DBD0] focus:border-[#4F5D3A]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Date & Time Slot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Date Picker (empty by default, blocks past dates only) */}
                  <div>
                    <label htmlFor="date" className="block text-xs font-semibold text-[#1C1815] mb-1.5">
                      Preferred Date <span className="text-[#4F5D3A]">*</span>
                    </label>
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
                      className={`w-full px-4 py-2.5 bg-white border text-sm text-[#1C1815] focus:outline-none transition-colors rounded-xl ${
                        errors.date ? 'border-red-600' : 'border-[#E2DBD0] focus:border-[#4F5D3A]'
                      }`}
                    />
                    {errors.date ? (
                      <p className="text-[11px] text-red-600 mt-1">{errors.date}</p>
                    ) : (
                      <span className="text-[10px] text-[#84796F] block mt-1">
                        {CLINIC_HOURS_SUMMARY_LINES.join(' · ')}
                      </span>
                    )}
                  </div>

                  {/* Time Slot (not preselected by default) */}
                  <div>
                    <label htmlFor="timeSlot" className="block text-xs font-semibold text-[#1C1815] mb-1.5">
                      Time Slot <span className="text-[#4F5D3A]">*</span>
                    </label>
                    <select
                      id="timeSlot"
                      value={formData.timeSlot}
                      disabled={!formData.date || availableSlots.length === 0}
                      onChange={(e) => {
                        setFormData({ ...formData, timeSlot: e.target.value });
                        if (errors.timeSlot) setErrors({ ...errors, timeSlot: undefined });
                      }}
                      className={`w-full px-4 py-2.5 bg-white border text-sm text-[#1C1815] focus:outline-none transition-colors rounded-xl disabled:bg-[#FAF8F5] disabled:text-[#84796F] ${
                        errors.timeSlot ? 'border-red-600' : 'border-[#E2DBD0] focus:border-[#4F5D3A]'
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
                    {errors.timeSlot ? (
                      <p className="text-[11px] text-red-600 mt-1">{errors.timeSlot}</p>
                    ) : (
                      <span className="text-[10px] text-[#84796F] block mt-1">
                        {formData.date && availableSlots.length === 0
                          ? 'No remaining slots today. Please pick another date.'
                          : selectedDayHoursText}
                      </span>
                    )}
                  </div>
                </div>

                {/* Concern dropdown */}
                <div>
                  <label htmlFor="concern" className="block text-xs font-semibold text-[#1C1815] mb-1.5">
                    What you need help with <span className="text-[#4F5D3A]">*</span>
                  </label>
                  <select
                    id="concern"
                    value={formData.concern}
                    onChange={(e) => setFormData({ ...formData, concern: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-[#E2DBD0] text-sm text-[#1C1815] focus:outline-none focus:border-[#4F5D3A] transition-colors rounded-xl"
                  >
                    <option value="Skin">Skin Treatment (Acne, Melasma, Peels, Microblading, Laser)</option>
                    <option value="Hair">Hair Treatment (Hairfall, Dandruff, PRP, GFC, Alopecia)</option>
                    <option value="Diet consultation">Diet consultation</option>
                    <option value="Lab test">In-House Pathology Lab Test</option>
                    <option value="Not sure">Not sure / General Consultation</option>
                  </select>
                </div>

                {/* Selected Tests Note */}
                {formData.selectedTests && (
                  <div className="p-3 bg-[#F0F3EC] border border-[#4F5D3A]/20 text-xs rounded-xl">
                    <span className="font-semibold text-[#4F5D3A] block mb-0.5">
                      Selected Pathology Tests:
                    </span>
                    <span className="text-[#1C1815]">{formData.selectedTests}</span>
                  </div>
                )}

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-[#1C1815] mb-1.5">
                    Notes or Symptoms <span className="text-[#84796F] font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe how long you have had this concern, or any previous treatments..."
                    className="w-full px-4 py-2.5 bg-white border border-[#E2DBD0] text-sm text-[#1C1815] focus:outline-none focus:border-[#4F5D3A] transition-colors rounded-xl"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-6 text-xs font-semibold tracking-wider uppercase text-white bg-[#4F5D3A] hover:bg-[#3E492D] disabled:opacity-50 transition-colors border border-[#3E492D] flex items-center justify-center gap-2 rounded-xl shadow-xs"
                  >
                    {submitting ? (
                      <span>Processing...</span>
                    ) : (
                      <>
                        <span>Submit appointment request</span>
                        <span>→</span>
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-[#84796F] text-center mt-2.5 leading-relaxed">
                    Submitting forwards your request to the clinic and opens WhatsApp to confirm directly with our reception desk.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* ========================================================
              RIGHT COLUMN: CLEAN INFO & MAP (No nested card clutter)
             ======================================================== */}
          <div className="lg:col-span-5 space-y-10">
            {/* Direct Contact */}
            <div className="pb-8 border-b border-[#E2DBD0]">
              <h2 className="font-serif text-2xl text-[#1C1815] font-normal mb-2">
                Prefer to call or message?
              </h2>
              <p className="text-xs text-[#585048] leading-relaxed mb-6">
                Our clinic team is available to assist with timing inquiries, directions, or immediate appointment confirmations.
              </p>

              <div className="space-y-3">
                {/* Call button */}
                <a
                  href={`tel:${CLINIC_CONFIG.phoneTel}`}
                  className="w-full py-3 px-4 text-xs font-medium text-[#1C1815] border border-[#E2DBD0] bg-white hover:bg-[#FAF8F5] transition-colors flex items-center justify-between gap-3 rounded-xl shadow-xs"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <span className="font-semibold text-sm">Call {CLINIC_CONFIG.phoneDisplay}</span>
                    <span className="font-sans text-xs font-normal text-[#1C1815]">
                      {clinicStatus}
                    </span>
                  </div>
                  <span className="text-xs text-[#4F5D3A] shrink-0">Direct call →</span>
                </a>

                {/* WhatsApp button */}
                <a
                  href={`https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    "Hello Dr. Mayura, I would like to check today's appointment availability."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 text-xs font-medium text-[#1C1815] border border-[#E2DBD0] bg-white hover:bg-[#FAF8F5] transition-colors flex items-center justify-between rounded-xl shadow-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#25D366]"></span>
                    <span className="font-semibold text-sm text-[#1C1815]">Message on WhatsApp</span>
                  </div>
                  <span className="text-xs text-[#4F5D3A]">Chat →</span>
                </a>
              </div>
            </div>

            {/* Clinic Timings */}
            <div className="pb-8 border-b border-[#E2DBD0]">
              <h3 className="font-serif text-xl text-[#1C1815] font-normal mb-3">
                Clinic hours
              </h3>

              <div className="divide-y divide-[#E2DBD0] text-xs">
                {CLINIC_CONFIG.timingsSchedule.map((t) => (
                  <div key={t.day} className="py-2 flex items-center justify-between">
                    <span className="text-[#1C1815] font-medium">{t.day}</span>
                    <span className="text-[#585048]">
                      {t.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Maps Embed & Address */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-serif text-xl text-[#1C1815] font-normal">
                  Location and directions
                </h3>
                <a
                  href={CLINIC_CONFIG.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#4F5D3A] font-medium hover:underline inline-flex items-center gap-1"
                >
                  <span>Get directions</span>
                  <span>↗</span>
                </a>
              </div>

              <address className="not-italic text-xs text-[#585048] leading-relaxed mb-4">
                <strong>{CLINIC_CONFIG.address.shop}</strong>, {CLINIC_CONFIG.address.street}, {CLINIC_CONFIG.address.locality}, {CLINIC_CONFIG.address.city}, {CLINIC_CONFIG.address.state} {CLINIC_CONFIG.address.pincode}
              </address>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                {/* Storefront photo (max 320px wide on desktop, 4:5 aspect) */}
                <div className="sm:col-span-5 w-full max-w-[320px]">
                  <ClinicPhoto
                    src="/images/clinic-storefront.webp"
                    alt="Clinic entrance with signboards, Nirman Square"
                    width={1200}
                    height={1600}
                    aspect="4:5"
                    loading="lazy"
                    objectPosition="center"
                    className="w-full rounded-xl shadow-xs"
                    fallbackLabel="Clinic entrance"
                    fallbackSublabel="Signboards at Nirman Square"
                  />
                  <p className="mt-2 text-xs text-[#84796F] leading-snug">
                    Look for the blue lab board and the white clinic board above the entrance.
                  </p>
                </div>

                {/* Google Maps Embed */}
                <div className="sm:col-span-7 w-full h-full min-h-[220px]">
                  <div className="relative w-full h-56 sm:h-[260px] border border-[#E2DBD0] overflow-hidden bg-[#EFE9DE] rounded-xl shadow-xs">
                    <iframe
                      title="Google Maps Location of Mayura's Skin & Hair Clinic"
                      src={CLINIC_CONFIG.mapsEmbedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full grayscale-[25%] contrast-[105%]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            DOCTOR'S EDUCATIONAL BACKGROUND & MEDICAL TRAINING (Longer Version)
            Clean, minimal editorial layout that preserves the site aesthetics
           ======================================================== */}
        <section id="credentials" className="mt-20 pt-12 border-t border-[#E2DBD0]">
          <div className="max-w-2xl mb-10">
            <div className="text-xs uppercase tracking-widest text-[#4F5D3A] font-semibold mb-2">
              Credentials & Clinical Training
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1815] font-normal tracking-tight">
              Educational Background of Dr. Mayura
            </h2>
            <p className="text-sm text-[#585048] mt-3 leading-relaxed font-normal">
              Over two decades of clinical practice in Pune, combining foundational medical education with modern pharmacology, clinical nutrition, cosmetology, and trichology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DOCTOR_EDUCATION.map((item) => (
              <div
                key={item.degree + item.year}
                className="bg-white border border-[#E2DBD0] p-6 rounded-xl shadow-xs flex flex-col justify-between hover:border-[#4F5D3A]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs text-[#4F5D3A] font-semibold bg-[#F0F3EC] px-2.5 py-0.5 border border-[#4F5D3A]/20 rounded-md">
                      {item.year}
                    </span>
                    <span className="text-[11px] text-[#84796F]">
                      {item.city}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-medium text-[#1C1815] mb-1 leading-snug">
                    {item.degree}
                  </h3>

                  <div className="text-xs font-semibold text-[#4F5D3A] mb-2 leading-snug">
                    {item.institution}
                  </div>

                  <div className="text-xs font-medium text-[#1C1815]/80 mb-3">
                    {item.fullTitle}
                  </div>

                  <p className="text-xs text-[#585048] leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
