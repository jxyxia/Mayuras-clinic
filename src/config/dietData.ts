/**
 * Diet Plans Configuration for Mayura's Skin & Hair Clinic
 * Simple diet guidance from the clinic for skin, hair, sugar, heart, iron levels and weight.
 */

// All text approved by Dr. Mayura. Set back to false if it is reworded without the doctor's review.
export const REVIEWED_BY_DOCTOR = true;

export type BodyZoneId =
  | 'scalp'
  | 'skin'
  | 'thyroid'
  | 'heart'
  | 'liver'
  | 'gut'
  | 'bones'
  | 'blood';

export interface SampleDay {
  morning: string;
  lunch: string;
  evening: string;
  dinner: string;
}

export interface DietPlanItem {
  id: string;
  number: string;
  name: string;
  tagline: string;
  who: string;
  zones: BodyZoneId[];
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
  blood: 'Blood and iron transport',
};

export const DIET_PLANS: DietPlanItem[] = [
  {
    id: 'everyday-balance',
    number: '01',
    name: 'Everyday balance',
    tagline: 'A steady plate for energy, digestion and skin.',
    who: 'For people who feel tired often, eat at irregular times, or want a simple reset.',
    zones: ['gut', 'blood', 'skin', 'scalp'],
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
    id: 'sugar-and-heart',
    number: '02',
    name: 'Sugar and heart care',
    tagline: 'Meals that help keep sugar and cholesterol steadier.',
    who: 'For people with high blood sugar, prediabetes, high cholesterol, or a family history of either.',
    zones: ['liver', 'heart', 'gut', 'blood'],
    include: [
      'Jowar, bajra, oats and other whole grains in measured portions',
      'Dal, sprouts or rajma with every meal',
      'Plenty of non-starchy vegetables',
      'Methi and other bitter greens',
      'A small handful of walnuts or almonds',
      'Fish, eggs or paneer for protein',
    ],
    goEasy: [
      'Sweets, jaggery and extra sugar in tea',
      'Large portions of white rice and maida',
      'Fried and bakery foods',
      'Fruit juice (the whole fruit is a better choice)',
      'Too much salt and pickle',
    ],
    sampleDay: {
      morning: 'Vegetable upma or moong dal chilla.',
      lunch: 'Jowar roti, dal, sabzi and salad.',
      evening: 'Roasted chana or a small bowl of sprouts.',
      dinner: 'Vegetable soup with one roti and paneer or egg bhurji.',
    },
    note: 'Do not stop or change your sugar or blood pressure medicines on your own. Speak to the doctor first.',
    tests: [
      'Fasting Blood Sugar',
      'HbA1c',
      'Lipid Profile',
      'Liver Function Test',
    ],
  },
  {
    id: 'iron-protein-bones',
    number: '03',
    name: 'Iron, protein and bone strength',
    tagline: 'For tiredness, hair fall and weak nails.',
    who: 'For people whose reports show low iron, vitamin D or B12, or who eat very little protein.',
    zones: ['blood', 'bones', 'scalp', 'skin'],
    include: [
      'Palak, methi and other leafy greens with a squeeze of lemon',
      'Dal, rajma, chana and sprouts',
      'Eggs, fish, chicken or paneer',
      'Til (sesame), ragi and almonds for calcium',
      'Amla, guava or lemon along with meals',
      'Milk and curd',
    ],
    goEasy: [
      'Tea or coffee right with meals, as they reduce iron absorption',
      'Meals that are only rice and pickle',
      'Crash diets',
      'Soft drinks',
    ],
    sampleDay: {
      morning: 'Besan chilla with mint chutney and a glass of milk.',
      lunch: 'Roti, palak dal, one vegetable and lemon.',
      evening: 'Roasted peanuts or a sprouts chaat with lemon.',
      dinner: 'Roti or rice with fish curry or paneer sabzi, and a vegetable.',
    },
    note: "Do not start iron or vitamin supplements without a blood test and the doctor's advice. Food alone is often not enough for vitamin D.",
    tests: [
      'Hemoglobin',
      'Ferritin',
      'Serum Iron',
      'Vitamin B12',
      'Vitamin D (25-OH)',
    ],
  },
  {
    id: 'obesity-management',
    number: '04',
    name: 'Obesity management',
    tagline: 'A steady, doctor-guided way to manage weight.',
    who: 'For adults whose weight is affecting their health, and who want a plan that is guided by a doctor.',
    zones: ['heart', 'liver', 'gut', 'bones', 'blood'],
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
];
