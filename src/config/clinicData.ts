/**
 * Central Clinic Configuration for Mayura's Skin & Hair Clinic
 * All clinic contact details, timings, treatments, tests, and reviews
 * can be modified directly in this single configuration file.
 */

import {
  ClinicHoursMap,
  getClinicHoursSummaryLines,
  getWeeklyScheduleRows,
} from '../utils/clinicHours';

export const SITE_URL = "https://www.example.com";

export type ThemeName = 'mulberry' | 'bottleGreen' | 'tealBlush';

export const DEFAULT_THEME: ThemeName = 'mulberry';
export const SHOW_THEME_PREVIEW = true;

export interface ThemeTokens {
  label: string;
  bg: string;
  bgAlt: string;
  bgDeep: string;
  ink: string;
  inkSoft: string;
  accent: string;
  accentHover: string;
  accentInk: string;
  secondary: string;
  detail: string;
  onDeep: string;
  onDeepSoft: string;
  field: string;
}

export const THEMES: Record<ThemeName, ThemeTokens> = {
  mulberry: {
    label: 'Mulberry',
    bg: '#F5EFE8',
    bgAlt: '#EFE1D8',
    bgDeep: '#401A34',
    ink: '#292329',
    inkSoft: '#796D73',
    accent: '#401A34',
    accentHover: '#311227',
    accentInk: '#FFFCF9',
    secondary: '#89917B',
    detail: '#89917B',
    onDeep: '#F5EFE8',
    onDeepSoft: '#DCD0D4',
    field: '#FFFCF9',
  },
  bottleGreen: {
    label: 'Bottle Green',
    bg: '#F5EFE4',
    bgAlt: '#EBE2D1',
    bgDeep: '#1F3328',
    ink: '#1F1B16',
    inkSoft: '#4F4639',
    accent: '#2F4A3A',
    accentHover: '#2B4435',
    accentInk: '#F5EFE4',
    secondary: '#A4533B',
    detail: '#B49152',
    onDeep: '#F5EFE4',
    onDeepSoft: '#D3CDBE',
    field: '#FFFDFA',
  },
  tealBlush: {
    label: 'Teal Blush',
    bg: '#F7F1EC',
    bgAlt: '#F0DFD8',
    bgDeep: '#12302F',
    ink: '#1C2326',
    inkSoft: '#4A5558',
    accent: '#1F4D4F',
    accentHover: '#1C4748',
    accentInk: '#F7F1EC',
    secondary: '#A8643F',
    detail: '#B58A4C',
    onDeep: '#F7F1EC',
    onDeepSoft: '#CFD8D4',
    field: '#FFFDFA',
  },
};

export const PHONE_DISPLAY = "+91 84460 50804";
export const PHONE_TEL = "+918446050804";
export const WHATSAPP_NUMBER = "918446050804";

export const CLINIC_HOURS: ClinicHoursMap = {
  mon: ["17:00", "20:00"],
  tue: ["17:00", "20:00"],
  wed: ["17:00", "20:00"],
  thu: ["17:00", "20:00"],
  fri: ["17:00", "20:00"],
  sat: ["17:00", "20:00"],
  sun: ["12:00", "20:00"],
};
export const SLOT_MINUTES = 30;
export const LAB_COLLECTION_NOTE: string = "";

export const CLINIC_HOURS_SUMMARY_LINES = getClinicHoursSummaryLines(CLINIC_HOURS);
export const CLINIC_WEEKLY_SCHEDULE = getWeeklyScheduleRows(CLINIC_HOURS);

export const LAB_NAME = "Rudhira Pathology Lab";
export const CLINIC_BOARD_NAME = "Skin, Hair & General Health Clinic";

export const DOCTOR_TITLE: string = "Cosmetologist and Trichologist";
export const DOCTOR_QUALIFICATIONS: string = "BHMS, CCH, CGO, CCMP, Cosmetology (ICLHM), Clinical Nutrition (VLCC)";
export const DOCTOR_QUALIFICATIONS_SHORT: string = "BHMS (Nagpur, 2002) · CCH & CGO (2014) · CCMP (2025) · Cosmetology (2025) · Clinical Nutrition (2013)";
export const DOCTOR_PORTRAIT_POSITION: string = "50% 55%";

export interface DoctorEducationItem {
  year: string;
  degree: string;
  fullTitle: string;
  institution: string;
  city: string;
  description: string;
}

export const DOCTOR_EDUCATION: DoctorEducationItem[] = [
  {
    year: "2002",
    degree: "BHMS",
    fullTitle: "Bachelor of Homeopathic Medicine and Surgery",
    institution: "Nagpur University",
    city: "Nagpur (Feb 2002)",
    description: "Foundational clinical medical degree completed in February 2002, establishing over two decades of in-person patient care and diagnostic practice."
  },
  {
    year: "2013",
    degree: "Clinical Nutrition Diploma",
    fullTitle: "Diploma in Health and Nutrition & Clinical Nutrition",
    institution: "VLCC Institute of Beauty & Nutrition",
    city: "Pune (2013)",
    description: "Specialized clinical nutrition training connecting dietary science directly with dermatological health, scalp nourishment, and metabolic balance."
  },
  {
    year: "2014",
    degree: "CCH & CGO",
    fullTitle: "Certificate in Child Health & Certificate in Gynecology and Obstetrics",
    institution: "Post-Graduate Medical Certification",
    city: "Pune (2014)",
    description: "Certifications in maternal wellness, gynecology, and hormonal health, guiding clinical care for hormonal breakouts, melasma, and hair shedding."
  },
  {
    year: "2025",
    degree: "CCMP",
    fullTitle: "Certificate Course in Modern Pharmacology",
    institution: "B.J. Government Medical College",
    city: "Pune (2025)",
    description: "Advanced pharmacology qualification from one of Pune's premier government medical colleges, reinforcing evidence-based therapeutic protocols."
  },
  {
    year: "2025",
    degree: "Cosmetology",
    fullTitle: "Certification in Clinical Cosmetology & Aesthetic Procedures",
    institution: "ICLHM (Institute of Cosmetology & Laser Health Management)",
    city: "Pune (2025)",
    description: "Comprehensive aesthetic training in clinical procedures including medical peels, laser therapies, microneedling, skin tightening, and trichology."
  }
];

export const PRACTICE_START_YEAR = 2002;
export const PATIENTS_SEEN = 10000;
export const PATIENTS_SEEN_IS_MINIMUM = true;

export interface ExperienceStatement {
  number: string;
  text: string;
}

export interface ExperienceConfig {
  practiceStartYear: number;
  patientsSeen: number | string;
  patientsSeenIsMinimum: boolean;
  rating: number;
  reviewCount: number;
  statements: ExperienceStatement[];
  pullQuote: {
    quote: string;
    author: string;
  };
  contactPhone: {
    display: string;
    tel: string;
  };
}

export const EXPERIENCE_CONFIG: ExperienceConfig = {
  practiceStartYear: PRACTICE_START_YEAR,
  patientsSeen: PATIENTS_SEEN,
  patientsSeenIsMinimum: PATIENTS_SEEN_IS_MINIMUM,
  rating: 4.9,
  reviewCount: 16,
  statements: [
    {
      number: "01",
      text: "We look for the cause first, with tests in the same clinic if needed."
    },
    {
      number: "02",
      text: "We explain the plan before you begin."
    },
    {
      number: "03",
      text: "Every visit is an in-person consultation."
    }
  ],
  pullQuote: {
    quote: "Very kind, patient, and supportive.",
    author: "Yogesh D."
  },
  contactPhone: {
    display: `Call ${PHONE_DISPLAY}`,
    tel: PHONE_TEL,
  }
};

export interface TreatmentItem {
  id: string;
  name: string;
  category: 'skin' | 'hair';
  layer: 'epidermis' | 'dermis' | 'hypodermis' | 'follicle';
  layerLabel: string;
  summary: string;
  clinicalNote?: string;
  image?: string;
  imageAlt?: string;
}

export interface LabTestItem {
  id: string;
  name: string;
  category: 'hair' | 'hormonal' | 'metabolic' | 'allergy' | 'infection' | 'general';
  categoryLabel: string;
  checks: string;
  fastingRequired: boolean;
  sampleType: 'Blood' | 'Skin Scraping' | 'Tissue Biopsy' | 'Urine';
  partnerLabNote?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  comment: string;
  rating: number;
  highlight?: string;
}

export interface ClinicTiming {
  day: string;
  hours: string;
  isOpen: boolean;
}

export const CLINIC_CONFIG = {
  // Brand identity
  name: "Mayura's Skin & Hair Clinic",
  nameRegional: "मयूरा'स स्किन & हेयर क्लिनिक",
  tagline: "Cosmetology, trichology, and in-house laboratory testing",
  labName: LAB_NAME,
  clinicBoardName: CLINIC_BOARD_NAME,
  
  // Practitioner
  doctorName: "Dr. Mayura",
  doctorTitle: DOCTOR_TITLE,
  doctorQualifications: DOCTOR_QUALIFICATIONS,
  doctorPortraitPosition: DOCTOR_PORTRAIT_POSITION,
  doctorPhoto: "/images/dr-mayura.webp",
  doctorIntroParagraphs: [
    "Dr. Mayura provides thoughtful, attentive care for skin concerns, hair therapies, and cosmetology. Every consultation begins with a close in-person examination to understand what is happening beneath the surface, rather than relying on quick assumptions.",
    `Skin health and hair growth are deeply connected to internal factors such as sleep, stress, nutrition, and hormonal rhythm. The lab at our clinic (${LAB_NAME}) ensures necessary blood tests, vitamin panels, or skin scrapings are collected directly during your appointment, saving you separate trips to outside diagnostic labs.`,
    "Her approach is calm, honest, and unhurried. She takes time to walk you through each step of your care, explaining how treatments work and setting realistic, honest expectations with no high-pressure packages.",
    "Whether you are addressing long-standing acne, pigmentation, scalp thinning, or simply looking to build a clean, sustainable daily routine suited to Pune's climate, treatments are tailored to your personal health profile."
  ],

  // Contact & Location
  phoneDisplay: PHONE_DISPLAY,
  phoneRaw: PHONE_TEL,
  phoneTel: PHONE_TEL,
  whatsappNumber: WHATSAPP_NUMBER,
  email: "[CLIENT_EMAIL: appointments@mayuraclinic.com]", // Editable clinic email
  address: {
    shop: "Shop no 3, Nirman Square",
    street: "Kamthe Nagar, Yewalewadi Rd, Yewalewadi",
    locality: "Kondhwa Budruk",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411048",
    full: "Shop no 3, Nirman Square, Kamthe Nagar, Yewalewadi Rd, Yewalewadi, Kondhwa Budruk, Pune, Maharashtra 411048"
  },
  
  // Google Maps Integration
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.6063510505193!2d73.89451157497175!3d18.448559082631502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2eb9950a41d01%3A0xe9f54668ba5b00c3!2sNirman%20Square!5e0!3m2!1sen!2sin!4v1713000000000!5m2!1sen!2sin",
  mapsDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=Nirman+Square+Yewalewadi+Rd+Kondhwa+Budruk+Pune+411048",

  // Ratings & Social proof
  rating: 4.9,
  reviewCount: 16,
  ratingSource: "Google Reviews",

  // Working Hours (Derived from CLINIC_HOURS)
  timingsNotice: CLINIC_HOURS_SUMMARY_LINES.join(" · "),
  timingsFormatted: CLINIC_HOURS_SUMMARY_LINES.join(" · "),
  timingsSchedule: CLINIC_WEEKLY_SCHEDULE as ClinicTiming[],

  // Web3Forms service key for serverless email dispatch
  web3FormsAccessKey: "YOUR_KEY_HERE"
};

/**
 * Treatments Data
 * Directly derived from the clinic brochure (Skin Treatment, Hair Treatment, General Health Care)
 */
export const TREATMENTS_DATA: TreatmentItem[] = [
  // ==========================================
  // 1. SKIN TREATMENTS (From Clinic Brochure)
  // ==========================================
  {
    id: "acne-face-back",
    name: "Acne (Face & Back)",
    category: "skin",
    layer: "dermis",
    layerLabel: "Deeper skin layer",
    summary: "Targeted medical care for active breakouts and cysts on both face and back.",
    image: "/images/treatments/acne-face-back.webp",
    imageAlt: "Clinical care for facial and back acne breakouts"
  },
  {
    id: "acne-spots",
    name: "Acne Spots",
    category: "skin",
    layer: "epidermis",
    layerLabel: "Outer skin layer",
    summary: "Gentle topical and clinic care to fade post-breakout dark marks and redness.",
    image: "/images/treatments/acne.webp",
    imageAlt: "Topical care for acne spots and post-inflammatory marks"
  },
  {
    id: "acne-scar",
    name: "Acne Scar",
    category: "skin",
    layer: "dermis",
    layerLabel: "Deeper skin layer",
    summary: "Resurfacing and collagen stimulation for indented or uneven acne scars.",
    image: "/images/treatments/acne-scars.webp",
    imageAlt: "Skin resurfacing and scar remodeling care"
  },
  {
    id: "dry-and-oily-skin",
    name: "Dry And Oily Skin",
    category: "skin",
    layer: "epidermis",
    layerLabel: "Outer skin layer",
    summary: "Barrier balancing care to regulate excess sebum or restore moisture to dry skin.",
    image: "/images/treatments/dry-oily-skin.webp",
    imageAlt: "Barrier balancing and hydration for dry and oily skin"
  },
  {
    id: "melasma",
    name: "Melasma",
    category: "skin",
    layer: "epidermis",
    layerLabel: "Outer skin layer",
    summary: "Careful medical evaluation and pigment regulation for stubborn facial patches.",
    image: "/images/treatments/melasma.webp",
    imageAlt: "Evaluation and pigment regulation for facial melasma"
  },
  {
    id: "dark-circles",
    name: "Dark Circles",
    category: "skin",
    layer: "dermis",
    layerLabel: "Deeper skin layer",
    summary: "Targeted care to improve under-eye tone, microcirculation, and tired skin.",
    image: "/images/treatments/dark-circles.webp",
    imageAlt: "Under-eye tone care for dark circles and puffiness"
  },
  {
    id: "wrinkles",
    name: "Wrinkles",
    category: "skin",
    layer: "dermis",
    layerLabel: "Deeper skin layer",
    summary: "Gentle skin therapies that support firmness and soften visible fine lines.",
    image: "/images/treatments/wrinkles.webp",
    imageAlt: "Therapies to soften fine lines and facial wrinkles"
  },
  {
    id: "skin-brightening",
    name: "Skin Brightening",
    category: "skin",
    layer: "epidermis",
    layerLabel: "Outer skin layer",
    summary: "Antioxidant serums and gentle exfoliation to restore radiance to dull skin.",
    image: "/images/treatments/skin-brightening.webp",
    imageAlt: "Antioxidant serum infusion for skin brightening and tone"
  },
  {
    id: "skin-tightening",
    name: "Skin Tightening",
    category: "skin",
    layer: "dermis",
    layerLabel: "Deeper skin layer",
    summary: "Procedures to firm loose skin and improve elasticity along facial contours.",
    image: "/images/treatments/skin-tightening.webp",
    imageAlt: "Radiofrequency therapy for skin tightening and elasticity"
  },
  {
    id: "chemical-peeling",
    name: "Chemical Peeling",
    category: "skin",
    layer: "epidermis",
    layerLabel: "Outer skin layer",
    summary: "Doctor-supervised gentle peels for acne control, sun spots, and fresh texture.",
    image: "/images/treatments/chemical-peeling.webp",
    imageAlt: "Doctor-supervised gentle chemical peeling application"
  },
  {
    id: "microderma-abrasion",
    name: "Microderma Abrasion",
    category: "skin",
    layer: "epidermis",
    layerLabel: "Outer skin layer",
    summary: "Physical micro-exfoliation to remove dead surface cells and polish the skin.",
    image: "/images/treatments/microdermabrasion.webp",
    imageAlt: "Diamond tip microdermabrasion physical exfoliation"
  },
  {
    id: "korean-glass",
    name: "Korean Glass Skin",
    category: "skin",
    layer: "epidermis",
    layerLabel: "Outer skin layer",
    summary: "Multi-step hydrating infusion for a smooth, pore-refined, and translucent finish.",
    image: "/images/treatments/korean-glass.webp",
    imageAlt: "Multi-step hydrating infusion for Korean glass skin"
  },
  {
    id: "microbleeding",
    name: "Microbleeding",
    category: "skin",
    layer: "epidermis",
    layerLabel: "Outer skin layer",
    summary: "Fine cosmetic micro-pigmentation and delicate dermal definition care.",
    image: "/images/treatments/microblading.webp",
    imageAlt: "Cosmetic microblading and precision definition"
  },
  {
    id: "micro-needling",
    name: "Micro Needling",
    category: "skin",
    layer: "dermis",
    layerLabel: "Deeper skin layer",
    summary: "Controlled micro-punctures to trigger natural collagen formation and smooth texture.",
    image: "/images/treatments/microneedling.webp",
    imageAlt: "Dermapen micro-needling collagen stimulation therapy"
  },
  {
    id: "vampire-facial",
    name: "Vampire Facial",
    category: "skin",
    layer: "dermis",
    layerLabel: "Deeper skin layer",
    summary: "Platelet-rich plasma combined with microneedling for natural skin renewal.",
    image: "/images/treatments/vampire-facial.webp",
    imageAlt: "Platelet-rich plasma vampire facial skin rejuvenation"
  },
  {
    id: "hifu",
    name: "HIFU",
    category: "skin",
    layer: "hypodermis",
    layerLabel: "Lower tissue",
    summary: "High-Intensity Focused Ultrasound for non-invasive deep tissue lifting and tightening.",
    image: "/images/treatments/hifu.webp",
    imageAlt: "High-intensity focused ultrasound (HIFU) facial lifting"
  },
  {
    id: "unwanted-facial-hair",
    name: "Unwanted Facial Hair",
    category: "skin",
    layer: "follicle",
    layerLabel: "Hair root",
    summary: "Safe reduction of upper lip, chin, and facial hair tailored to Indian skin tones.",
    image: "/images/treatments/unwanted-facial-hair.webp",
    imageAlt: "Laser reduction session for unwanted facial hair"
  },
  {
    id: "laser-ipl",
    name: "Laser Treatment: IPL",
    category: "skin",
    layer: "epidermis",
    layerLabel: "Outer skin layer",
    summary: "Intense Pulsed Light sessions to reduce facial redness, uneven tone, and sun spots.",
    image: "/images/treatments/laser-ipl.webp",
    imageAlt: "Intense pulsed light (IPL) facial therapy"
  },
  {
    id: "laser-carbonpeel",
    name: "Laser Treatment: Carbonpeel",
    category: "skin",
    layer: "epidermis",
    layerLabel: "Outer skin layer",
    summary: "Laser carbon facial that purifies pores, reduces oiliness, and brightens tone.",
    image: "/images/treatments/carbon-peel.webp",
    imageAlt: "Laser carbon peel facial purifying treatment"
  },
  {
    id: "laser-mnrf",
    name: "Laser Treatment: MNRF",
    category: "skin",
    layer: "dermis",
    layerLabel: "Deeper skin layer",
    summary: "Microneedling radiofrequency to remodel deeper acne scars and tighten skin.",
    image: "/images/treatments/mnrf.webp",
    imageAlt: "Microneedling radiofrequency (MNRF) scar remodeling"
  },
  {
    id: "laser-tattoo-removal",
    name: "Laser Treatment: Tattoo Removal",
    category: "skin",
    layer: "dermis",
    layerLabel: "Deeper skin layer",
    summary: "Precision laser sessions to safely break down and fade tattoo ink pigments.",
    image: "/images/treatments/laser-tattoo-removal.webp",
    imageAlt: "Laser tattoo removal ink fading procedure"
  },

  // ==========================================
  // 2. HAIR TREATMENTS (From Clinic Brochure)
  // ==========================================
  {
    id: "hairfall",
    name: "Hairfall",
    category: "hair",
    layer: "follicle",
    layerLabel: "Hair root",
    summary: "Thorough root evaluation with blood tests to uncover causes of excess shedding.",
    image: "/images/treatments/hairfall.webp",
    imageAlt: "Clinical scalp examination for hair fall and hairline thinning"
  },
  {
    id: "dandruff",
    name: "Dandruff",
    category: "hair",
    layer: "follicle",
    layerLabel: "Hair root",
    summary: "Medicated scalp routines and soothing washes to clear flakes and calm itching.",
    image: "/images/treatments/dandruff.webp",
    imageAlt: "Scalp evaluation for flaky dandruff and irritation"
  },
  {
    id: "alopecia-areata",
    name: "Alopecia Areata",
    category: "hair",
    layer: "follicle",
    layerLabel: "Hair root",
    summary: "Supportive localized treatment to calm inflammation and encourage hair regrowth in bald patches.",
    image: "/images/treatments/alopecia-areata.webp",
    imageAlt: "Localized evaluation for alopecia areata hair thinning patch"
  },
  {
    id: "prp",
    name: "PRP",
    category: "hair",
    layer: "follicle",
    layerLabel: "Hair root",
    summary: "Platelet-Rich Plasma prepared in our clinic to deliver natural healing growth factors to roots.",
    image: "/images/treatments/prp-hair.webp",
    imageAlt: "Platelet-rich plasma (PRP) scalp therapy injection for hair roots"
  },
  {
    id: "gfc",
    name: "GFC (Growth Factor Concentrate)",
    category: "hair",
    layer: "follicle",
    layerLabel: "Hair root",
    summary: "Advanced concentrated growth factors extracted from blood to boost hair density and strength.",
    image: "/images/treatments/gfc.webp",
    imageAlt: "Growth factor concentrate (GFC) targeted scalp treatment"
  },
  {
    id: "meso-hair-therapy",
    name: "Meso Hair Therapy",
    category: "hair",
    layer: "follicle",
    layerLabel: "Hair root",
    summary: "Micro-infusion of essential vitamins, minerals, and peptides directly into the scalp.",
    image: "/images/treatments/meso-hair.webp",
    imageAlt: "Meso hair micro-infusion therapy for scalp nourishment"
  },
  {
    id: "consulting-hair-transplant",
    name: "Consulting About Hair Transplant",
    category: "hair",
    layer: "follicle",
    layerLabel: "Hair root",
    summary: "Honest in-person consultation to evaluate your donor hair, hairline, and surgical suitability.",
    image: "/images/treatments/hair-transplant.webp",
    imageAlt: "Doctor consultation and donor area examination for hair transplant"
  }
];

/**
 * In-House Pathology Lab Tests
 * Grouped into diagnostic panels
 */
export const LAB_TESTS_DATA: LabTestItem[] = [
  // Hair Fall Panel
  {
    id: "cbc",
    name: "Complete Blood Count (CBC)",
    category: "hair",
    categoryLabel: "Hair Fall Panel",
    checks: "Measures red cells, white cells, and platelets to check general health.",
    fastingRequired: false,
    sampleType: "Blood"
  },
  {
    id: "hemoglobin",
    name: "Hemoglobin",
    category: "hair",
    categoryLabel: "Hair Fall Panel",
    checks: "Checks oxygen levels in your blood to rule out anemia, a common cause of hair shedding.",
    fastingRequired: false,
    sampleType: "Blood"
  },
  {
    id: "ferritin",
    name: "Serum Ferritin",
    category: "hair",
    categoryLabel: "Hair Fall Panel",
    checks: "Measures iron stores that hair roots rely on for healthy growth.",
    fastingRequired: false,
    sampleType: "Blood"
  },
  {
    id: "serum-iron",
    name: "Serum Iron Profile",
    category: "hair",
    categoryLabel: "Hair Fall Panel",
    checks: "Measures iron circulating in your blood.",
    fastingRequired: true,
    sampleType: "Blood"
  },
  {
    id: "vitamin-d",
    name: "Vitamin D (25-OH)",
    category: "hair",
    categoryLabel: "Hair Fall Panel",
    checks: "Checks vitamin D levels needed for healthy hair roots and immunity.",
    fastingRequired: false,
    sampleType: "Blood"
  },
  {
    id: "vitamin-b12",
    name: "Vitamin B12",
    category: "hair",
    categoryLabel: "Hair Fall Panel",
    checks: "Measures vitamin B12 levels essential for healthy blood cells and nerves.",
    fastingRequired: true,
    sampleType: "Blood"
  },
  {
    id: "thyroid-profile",
    name: "Thyroid Profile (TSH, T3, T4)",
    category: "hair",
    categoryLabel: "Hair Fall Panel",
    checks: "Checks if an underactive or overactive thyroid is causing hair shedding or dry skin.",
    fastingRequired: true,
    sampleType: "Blood"
  },
  {
    id: "serum-zinc",
    name: "Serum Zinc",
    category: "hair",
    categoryLabel: "Hair Fall Panel",
    checks: "Checks zinc levels that support scalp and skin healing.",
    fastingRequired: true,
    sampleType: "Blood"
  },

  // Hormonal Panel (PCOS, hair and acne related)
  {
    id: "total-testosterone",
    name: "Total Testosterone",
    category: "hormonal",
    categoryLabel: "Hormonal Panel",
    checks: "Checks androgen levels that can trigger jawline acne and hair thinning.",
    fastingRequired: true,
    sampleType: "Blood"
  },
  {
    id: "dhea-s",
    name: "DHEA-S",
    category: "hormonal",
    categoryLabel: "Hormonal Panel",
    checks: "Evaluates adrenal hormones related to persistent acne or excess facial hair.",
    fastingRequired: false,
    sampleType: "Blood"
  },
  {
    id: "prolactin",
    name: "Serum Prolactin",
    category: "hormonal",
    categoryLabel: "Hormonal Panel",
    checks: "Checks prolactin levels linked with irregular cycles and stubborn breakouts.",
    fastingRequired: true,
    sampleType: "Blood"
  },
  {
    id: "lh-fsh",
    name: "LH and FSH",
    category: "hormonal",
    categoryLabel: "Hormonal Panel",
    checks: "Checks hormone balance commonly reviewed when assessing PCOS.",
    fastingRequired: true,
    sampleType: "Blood"
  },

  // Diabetes & Metabolic
  {
    id: "fasting-blood-sugar",
    name: "Fasting Blood Sugar (FBS)",
    category: "metabolic",
    categoryLabel: "Diabetes and Metabolic",
    checks: "Morning blood sugar reading to check how your body handles glucose.",
    fastingRequired: true,
    sampleType: "Blood"
  },
  {
    id: "post-meal-blood-sugar",
    name: "Post-Meal Blood Sugar (PPBS)",
    category: "metabolic",
    categoryLabel: "Diabetes and Metabolic",
    checks: "Blood sugar reading 2 hours after a meal.",
    fastingRequired: false,
    sampleType: "Blood"
  },
  {
    id: "hba1c",
    name: "HbA1c",
    category: "metabolic",
    categoryLabel: "Diabetes and Metabolic",
    checks: "Shows your average blood sugar over the last 3 months.",
    fastingRequired: false,
    sampleType: "Blood"
  },
  {
    id: "lipid-profile",
    name: "Lipid Profile",
    category: "metabolic",
    categoryLabel: "Diabetes and Metabolic",
    checks: "Checks cholesterol and triglycerides before starting certain skin medicines.",
    fastingRequired: true,
    sampleType: "Blood"
  },

  // Allergy & Immunity
  {
    id: "total-ige",
    name: "Total Serum IgE",
    category: "allergy",
    categoryLabel: "Allergy and Immunity",
    checks: "Measures overall allergy markers for chronic hives and eczema.",
    fastingRequired: false,
    sampleType: "Blood"
  },
  {
    id: "ana",
    name: "Antinuclear Antibodies (ANA)",
    category: "allergy",
    categoryLabel: "Allergy and Immunity",
    checks: "Screening test to check for autoimmune tendencies that affect skin or hair.",
    fastingRequired: false,
    sampleType: "Blood"
  },
  {
    id: "aec",
    name: "Absolute Eosinophil Count (AEC)",
    category: "allergy",
    categoryLabel: "Allergy and Immunity",
    checks: "Counts allergy-related white blood cells in your system.",
    fastingRequired: false,
    sampleType: "Blood"
  },

  // Infection & Skin Tests
  {
    id: "koh-scraping",
    name: "KOH Skin Scraping for Fungus",
    category: "infection",
    categoryLabel: "Infection and Skin Tests",
    checks: `Gentle microscopic scrapings inspected in the lab at our clinic (${LAB_NAME}) to identify fungal infections.`,
    fastingRequired: false,
    sampleType: "Skin Scraping"
  },
  {
    id: "skin-biopsy",
    name: "Skin Biopsy and Histopathology",
    category: "infection",
    categoryLabel: "Infection and Skin Tests",
    checks: "Small sample collected in our clinic to clarify unusual rashes or lesions.",
    fastingRequired: false,
    sampleType: "Tissue Biopsy",
    partnerLabNote: "Sample collected in our clinic; tested with an accredited partner lab."
  },
  {
    id: "urine-routine",
    name: "Urine Routine",
    category: "infection",
    categoryLabel: "Infection and Skin Tests",
    checks: "Screens for signs of internal infection or metabolic imbalance.",
    fastingRequired: false,
    sampleType: "Urine"
  },

  // General Health
  {
    id: "lft",
    name: "Liver Function Test (LFT)",
    category: "general",
    categoryLabel: "General Health Panel",
    checks: "Checks liver health to ensure medicines can be taken safely.",
    fastingRequired: true,
    sampleType: "Blood"
  },
  {
    id: "kft",
    name: "Kidney Function Test (KFT)",
    category: "general",
    categoryLabel: "General Health Panel",
    checks: "Checks kidney health and electrolyte balance.",
    fastingRequired: false,
    sampleType: "Blood"
  },
  {
    id: "esr",
    name: "Erythrocyte Sedimentation Rate (ESR)",
    category: "general",
    categoryLabel: "General Health Panel",
    checks: "General measure of inflammation inside the body.",
    fastingRequired: false,
    sampleType: "Blood"
  },
  {
    id: "crp",
    name: "C-Reactive Protein (CRP)",
    category: "general",
    categoryLabel: "General Health Panel",
    checks: "Checks for active inflammation.",
    fastingRequired: false,
    sampleType: "Blood"
  }
];

export const LAB_FAQS = [
  {
    q: "How soon are lab reports ready?",
    a: "Routine blood counts, sugar, and rapid tests are usually ready within 24 hours. Hormone tests or biopsy samples take 2 to 4 working days."
  },
  {
    q: "Do I need a prescription to get tested?",
    a: "You can request basic tests directly. We usually suggest speaking with Dr. Mayura first so you only take tests that are relevant to your concern."
  },
  {
    q: "Can I get lab tests done without a consultation?",
    a: "Yes. You can walk in during collection hours. If you would like Dr. Mayura to review your results and suggest next steps, you can book a consultation."
  },
  {
    q: "How will my reports be delivered?",
    a: "Reports are sent directly to your WhatsApp number and email as a PDF. You can also collect a printed copy from the clinic."
  }
];

/**
 * Real Patient Reviews from Google
 */
export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Yogesh D.",
    rating: 5,
    highlight: "Understands the problem properly",
    comment: "One of the best doctors I have consulted. Very kind, patient, and supportive. The doctor understands the problem properly and gives the best advice and treatment."
  },
  {
    id: "rev-2",
    author: "Tanzila S.",
    rating: 5,
    highlight: "Approachable and experienced",
    comment: "Very happy with my experience at Dr. Mayura's Skin and Hair Clinic. The doctor is approachable and experienced, and the clinic maintains excellent hygiene standards. The entire team is courteous and attentive."
  },
  {
    id: "rev-3",
    author: "Rupa S.",
    rating: 5,
    highlight: "Healthier than before",
    comment: "One of the best experiences. I am very happy with my hair and skin. My hair became so much softer, smoother, and healthier than before."
  },
  {
    id: "rev-4",
    author: "Sandeep B.",
    rating: 5,
    highlight: "Fast recovery",
    comment: "Well diagnosed by the doctor, fast recovery."
  },
  {
    id: "rev-5",
    author: "Vineet A.",
    rating: 5,
    highlight: "Perfect diagnosis",
    comment: "Perfect diagnosis. Totally satisfied."
  },
  {
    id: "rev-6",
    author: "Deepak H.",
    rating: 5,
    highlight: "Doctor is very good",
    comment: "Doctor is very good. Her treatment is excellent."
  },
  {
    id: "rev-7",
    author: "Rudhira Path Lab",
    rating: 5,
    highlight: "Professional care and warm staff",
    comment: "Excellent service and professional care. The doctor and staff were very friendly, and I felt comfortable throughout my treatment."
  }
];

export const HOW_A_VISIT_WORKS = [
  {
    step: "01",
    title: "Book",
    description: "Choose an appointment slot online or message our clinic on WhatsApp. We confirm your appointment time promptly."
  },
  {
    step: "02",
    title: "Consultation",
    description: "Dr. Mayura listens to your concerns, examines your skin or hair up close, and explains what she finds."
  },
  {
    step: "03",
    title: "Tests if needed",
    description: `If blood work is helpful, we collect samples right here in the lab at our clinic (${LAB_NAME}) during the same visit.`
  },
  {
    step: "04",
    title: "Care plan",
    description: "You receive a clear, simple regimen with step-by-step guidance and regular follow-ups."
  }
];

export interface PatientConcernItem {
  id: string;
  number: string;
  title: string;
  description: string;
  bookingParam: string;
  category: 'Skin' | 'Hair' | 'Cosmetology';
}

/**
 * What most patients come to us for
 * The 6 core concerns featured on the home page editorial list.
 */
export const COMMON_PATIENT_CONCERNS: PatientConcernItem[] = [
  {
    id: "acne-and-acne-scars",
    number: "01",
    title: "Acne and acne scars",
    description: "Treatment for active breakouts, and care for the marks they leave behind.",
    bookingParam: "Acne and acne scars",
    category: "Skin"
  },
  {
    id: "pigmentation-and-melasma",
    number: "02",
    title: "Pigmentation and melasma",
    description: "Help for dark patches and uneven skin tone, planned around your skin type.",
    bookingParam: "Pigmentation and melasma",
    category: "Skin"
  },
  {
    id: "hair-fall-and-thinning",
    number: "03",
    title: "Hair fall and thinning",
    description: "We look for the reason behind the shedding before suggesting a plan.",
    bookingParam: "Hair fall and thinning",
    category: "Hair"
  },
  {
    id: "patchy-hair-loss",
    number: "04",
    title: "Patchy hair loss",
    description: "Assessment and treatment for alopecia and scalp conditions.",
    bookingParam: "Patchy hair loss",
    category: "Hair"
  },
  {
    id: "chemical-peels-and-skin-brightening",
    number: "05",
    title: "Chemical peels and skin brightening",
    description: "Gentle, supervised treatments for dull or textured skin.",
    bookingParam: "Chemical peels and skin brightening",
    category: "Skin"
  },
  {
    id: "prp-and-hair-growth-therapies",
    number: "06",
    title: "PRP and hair growth therapies",
    description: "Options for people who want to support hair regrowth, discussed after a consultation.",
    bookingParam: "PRP and hair growth therapies",
    category: "Hair"
  }
];

export * from './dietData';
