/**
 * Diet Plans Configuration for Mayura's Skin & Hair Clinic
 * Simple diet guidance from the clinic for everyday health, losing weight and gaining weight.
 */

// Everyday balance and Obesity management are approved by Dr. Mayura.
// The Healthy weight gain text (and the obesity tagline) was drafted on 2026-12-21: set to true once the doctor approves it.
export const REVIEWED_BY_DOCTOR = false;

export type BodyZoneId =
  | 'scalp'
  | 'skin'
  | 'thyroid'
  | 'heart'
  | 'liver'
  | 'gut'
  | 'bones'
  | 'muscles'
  | 'blood';

export interface SampleDay {
  morning: string;
  lunch: string;
  evening: string;
  dinner: string;
}

export interface DietPlanItem {
  id: string;
  name: string;
  tagline: string;
  who: string;
  zones: BodyZoneId[];
  /** How the drawn figure changes when the plan is chosen */
  body: 'steady' | 'slims' | 'fills';
  include: string[];
  goEasy: string[];
  sampleDay: SampleDay;
  note: string;
  tests: string[];
}

export const ZONE_LABELS: Record<BodyZoneId, string> = {
  scalp: 'Scalp and hair roots',
  skin: 'Skin barrier and surface',
  thyroid: 'Thyroid rhythm',
  heart: 'Heart and circulation',
  liver: 'Liver metabolism',
  gut: 'Digestion and gut flora',
  bones: 'Bone density and joints',
  muscles: 'Muscle strength',
  blood: 'Blood and iron transport',
};

export const DIET_PLANS: DietPlanItem[] = [
  {
    id: 'everyday-balance',
    name: 'Everyday balance',
    tagline: 'A steady plate for energy, digestion and skin.',
    who: 'For people who feel tired often, eat at irregular times, or want a simple reset.',
    zones: ['gut', 'blood', 'skin', 'scalp'],
    body: 'steady',
    include: [
      'Dal, sprouts and other pulses',
      'Seasonal vegetables and leafy greens',
      'Jowar, bajra or ragi rotis',
      'Curd or buttermilk',
      'A handful of nuts and seeds',
      'Fruit in place of packaged sweets',
    ],
    goEasy: [
      'Deep fried snacks',
      'Sugary drinks and packaged juices',
      'Maida (white flour) items',
      'Skipping meals and eating late at night',
    ],
    sampleDay: {
      morning: 'Vegetable poha or besan chilla, with a glass of water first.',
      lunch: 'Roti, dal, one vegetable and a salad.',
      evening: 'A fruit or roasted chana with tea.',
      dinner: 'Something light, like vegetable khichdi, two to three hours before sleep.',
    },
    note: 'Small, regular meals work better than one big meal.',
    tests: [
      'Complete Blood Count (CBC)',
      'Vitamin D (25-OH)',
      'Vitamin B12',
      'Thyroid profile (TSH, T3, T4)',
    ],
  },
  {
    id: 'obesity-management',
    name: 'Obesity management',
    tagline: 'A steady, doctor-guided way to lose weight.',
    who: 'For adults whose weight is affecting their health, and who want a plan that is guided by a doctor.',
    zones: ['heart', 'liver', 'gut', 'bones', 'blood'],
    body: 'slims',
    include: [
      'Protein at every meal: dal, eggs, fish, paneer or curd',
      'Vegetables filling half the plate',
      'Whole grains in measured portions',
      'Water, buttermilk and plain tea or coffee as main drinks',
      'Regular meal times, with one or two small snacks',
      'A daily walk, as advised by the doctor',
    ],
    goEasy: [
      'Sugary drinks, sweets and packaged snacks',
      'Fried foods and bakery items',
      'Eating late at night',
      'Crash diets, detox drinks and fad plans, which often backfire',
    ],
    sampleDay: {
      morning: 'Vegetable oats or besan chilla with curd.',
      lunch: 'One roti or a small bowl of rice, dal, two vegetables and salad.',
      evening: 'A fruit or roasted chana.',
      dinner: 'Soup, a vegetable sabzi, and paneer, egg or grilled fish.',
    },
    note: 'Weight is best managed at a safe, steady pace decided with the doctor. Thyroid problems, PCOS and diabetes can affect weight, which is why tests come first.',
    tests: [
      'Thyroid profile (TSH, T3, T4)',
      'HbA1c',
      'Lipid Profile',
      'Liver Function Test',
      'Fasting Blood Sugar',
    ],
  },
  {
    id: 'healthy-weight-gain',
    name: 'Healthy weight gain',
    tagline: 'A steady, doctor-guided way to gain weight and strength.',
    who: 'For adults who are underweight, or who find it hard to gain weight.',
    zones: ['gut', 'muscles', 'bones', 'blood'],
    body: 'fills',
    include: [
      'Protein at every meal: dal, eggs, paneer, fish or chicken',
      'Milk and curd',
      'Nuts, peanuts and til (sesame)',
      'Banana and other fruit',
      'Roti, rice and potato in good portions',
      'Small meals more often through the day',
    ],
    goEasy: [
      'Skipping meals',
      'Filling up on tea or coffee before meals',
      'Gaining weight with fried food and sweets',
      "Weight gain powders without the doctor's advice",
    ],
    sampleDay: {
      morning: 'Vegetable paratha with curd, and a banana.',
      lunch: 'Roti, rice, dal, one vegetable, and paneer or egg.',
      evening: 'Peanut chikki or a banana milkshake.',
      dinner: 'Khichdi with a little ghee, and curd.',
    },
    note: 'If you are losing weight without trying, see a doctor first. The cause should be checked before starting a plan.',
    tests: [
      'Complete Blood Count (CBC)',
      'Thyroid profile (TSH, T3, T4)',
      'Fasting Blood Sugar',
      'Vitamin B12',
      'Vitamin D (25-OH)',
    ],
  },
];
