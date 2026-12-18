/**
 * Long-form content for each treatment page (/treatments/<id>).
 *
 * DRAFT CONTENT: written as general, cautious patient education. Every entry
 * starts with `reviewed: false`. Dr. Mayura should read and correct each one,
 * then set `reviewed: true`. While running locally (npm run dev), unreviewed
 * pages show a small "draft" notice; visitors to the live site never see it.
 *
 * Clinic-only facts (sessions, downtime, priceFrom) are intentionally left
 * empty. Fill them in when the clinic confirms them; empty ones stay hidden.
 */

export interface TreatmentFaq {
  q: string;
  a: string;
}

export interface TreatmentDetail {
  /** Two or three plain-language sentences. */
  overview: string;
  /** Who this may suit. */
  suitableFor: string[];
  /** What happens at the clinic, in order. */
  approach: string[];
  /** General aftercare points. */
  aftercare: string[];
  faqs: TreatmentFaq[];
  /** Ids of related treatments to suggest at the bottom of the page. */
  related: string[];
  /** e.g. "Usually 4 to 6 sessions, 3 to 4 weeks apart". Clinic to confirm. */
  sessions?: string;
  /** e.g. "Mild redness for a day". Clinic to confirm. */
  downtime?: string;
  /** e.g. "From ₹1,500 per session". Clinic to confirm. */
  priceFrom?: string;
  /** Set to true once Dr. Mayura has checked this entry. */
  reviewed: boolean;
}

const CONSULT_FIRST =
  'It starts with an in-person consultation, where Dr. Mayura examines the area and asks about your history, routine and any medicines you take.';

export const TREATMENT_DETAILS: Record<string, TreatmentDetail> = {
  // ==========================================
  // SKIN
  // ==========================================
  'acne-face-back': {
    overview:
      'Acne can appear on the face, chest and back, from small bumps to deep, painful cysts. Treatment aims to calm active breakouts, reduce new ones and lower the chance of marks and scars.',
    suitableFor: [
      'Frequent or persistent breakouts on the face or back',
      'Painful, deep or cystic pimples',
      'Acne that has not settled with over-the-counter products',
      'Breakouts that seem linked to hormones, diet or stress',
    ],
    approach: [
      CONSULT_FIRST,
      'If an internal cause is suspected, such as hormonal imbalance, tests can be done in the in-house lab during the same visit.',
      'A plan is made that may combine medicated skincare, in-clinic procedures such as peels, and changes to your daily routine.',
      'Follow-up visits track progress and adjust the plan as your skin responds.',
    ],
    aftercare: [
      'Avoid picking or squeezing pimples, which can leave marks.',
      'Use a gentle cleanser and the products advised for your skin type.',
      'Apply sunscreen daily, especially while using active treatments.',
    ],
    faqs: [
      {
        q: 'How long before I see a difference?',
        a: 'It varies from person to person. Many treatments take several weeks to show a steady change, and Dr. Mayura will explain what to expect for your skin.',
      },
      {
        q: 'Do I need blood tests for acne?',
        a: 'Not always. Tests are suggested only when your history or examination points to an internal cause, such as a hormonal pattern.',
      },
    ],
    related: ['acne-spots', 'acne-scar', 'chemical-peeling'],
    reviewed: false,
  },

  'acne-spots': {
    overview:
      'After a pimple heals, it can leave a flat dark or red mark. These marks often fade slowly on their own, and treatment can help even out the tone sooner.',
    suitableFor: [
      'Brown or dark marks left behind after breakouts',
      'Red or pink marks where pimples have healed',
      'Uneven tone across the cheeks, jaw or forehead',
    ],
    approach: [
      CONSULT_FIRST,
      'Dr. Mayura checks whether the marks are flat pigment or early scarring, as the two are treated differently.',
      'Treatment may include targeted topical care and gentle in-clinic procedures such as peels.',
      'Any remaining active acne is treated at the same time, so new marks do not keep forming.',
    ],
    aftercare: [
      'Daily sunscreen is essential, as sun exposure can darken marks.',
      'Avoid scrubbing or harsh home remedies on the area.',
    ],
    faqs: [
      {
        q: 'Are acne spots the same as acne scars?',
        a: 'No. Spots are flat changes in colour, while scars change the texture of the skin. Dr. Mayura will tell you which you have, since the treatment differs.',
      },
      {
        q: 'Will the marks come back?',
        a: 'Healed marks do not usually return, but new breakouts can leave new ones. That is why active acne is treated alongside the marks.',
      },
    ],
    related: ['acne-face-back', 'chemical-peeling', 'skin-brightening'],
    reviewed: false,
  },

  'acne-scar': {
    overview:
      'Acne scars are changes in the skin’s texture, such as small pits, rolling dips or uneven areas, left after deeper breakouts. Treatments aim to smooth the surface and encourage the skin to rebuild collagen.',
    suitableFor: [
      'Indented, pitted or uneven scars from past acne',
      'Skin texture that looks rough or uneven in daylight',
      'People whose active acne is already under control',
    ],
    approach: [
      CONSULT_FIRST,
      'The type and depth of scarring is assessed, as this guides which procedure is likely to help.',
      'Options may include micro needling, MNRF or peels, sometimes combined over a planned course.',
      'Progress is reviewed between sessions and the plan adjusted as needed.',
    ],
    aftercare: [
      'Follow the specific aftercare given after each procedure.',
      'Protect treated skin from the sun and avoid makeup for the period advised.',
      'Keep active acne under control so new scars do not form.',
    ],
    faqs: [
      {
        q: 'Can acne scars be removed completely?',
        a: 'Treatment can often improve how scars look, but complete removal is not always possible. Dr. Mayura will give you an honest idea of what is realistic for your scars.',
      },
      {
        q: 'Should I treat my active acne first?',
        a: 'Usually, yes. Scar treatment works best once breakouts are controlled.',
      },
    ],
    related: ['micro-needling', 'laser-mnrf', 'acne-face-back'],
    reviewed: false,
  },

  'dry-and-oily-skin': {
    overview:
      'Skin that feels tight and flaky, or shiny and congested, often has a disturbed protective barrier. Care focuses on rebalancing oil and moisture with a routine suited to your skin and Pune’s climate.',
    suitableFor: [
      'Skin that feels tight, dry or flaky',
      'Shiny, oily skin with clogged pores',
      'Combination skin that is oily in some areas and dry in others',
      'Skin that reacts easily to new products',
    ],
    approach: [
      CONSULT_FIRST,
      'Your current products and habits are reviewed, as some may be making the problem worse.',
      'A simple routine is built around your skin type, and in-clinic hydrating or clarifying treatments may be suggested.',
    ],
    aftercare: [
      'Introduce new products one at a time.',
      'Avoid over-washing, which can strip the skin.',
      'Use sunscreen daily, whatever your skin type.',
    ],
    faqs: [
      {
        q: 'Can my skin type change?',
        a: 'Yes. Season, age, hormones and products can all shift how oily or dry your skin feels, so your routine may need adjusting over time.',
      },
    ],
    related: ['korean-glass', 'skin-brightening', 'chemical-peeling'],
    reviewed: false,
  },

  melasma: {
    overview:
      'Melasma shows up as brown or grey-brown patches, most often on the cheeks, forehead and upper lip. It can be linked to sun exposure and hormones, and it needs careful, patient management because it can return.',
    suitableFor: [
      'Symmetrical brown patches on the face',
      'Pigmentation that darkens after sun exposure',
      'Patches that appeared during pregnancy or with hormonal changes',
    ],
    approach: [
      CONSULT_FIRST,
      'Dr. Mayura confirms whether the pigmentation is melasma or another type, since the treatment differs.',
      'Treatment may combine pigment-regulating skincare, strict sun protection and carefully chosen in-clinic procedures.',
      'Regular follow-ups help keep the patches under control over the longer term.',
    ],
    aftercare: [
      'Use a broad-spectrum sunscreen every day, and reapply when outdoors.',
      'Avoid unsupervised bleaching or steroid creams, which can harm the skin.',
    ],
    faqs: [
      {
        q: 'Can melasma be cured?',
        a: 'Melasma can often be lightened and controlled, but it may return, especially with sun exposure. Ongoing care is usually part of the plan.',
      },
      {
        q: 'Why is sunscreen so important?',
        a: 'Even short sun exposure can darken melasma and undo progress, so daily protection is one of the most important steps.',
      },
    ],
    related: ['skin-brightening', 'laser-ipl', 'chemical-peeling'],
    reviewed: false,
  },

  'dark-circles': {
    overview:
      'Dark circles can come from pigmentation, visible blood vessels, thin skin or hollowness under the eyes. Finding the main cause helps decide which care is most likely to help.',
    suitableFor: [
      'Persistent darkness under the eyes',
      'A tired look that does not improve with rest',
      'Under-eye pigmentation that runs in the family',
    ],
    approach: [
      CONSULT_FIRST,
      'The under-eye area is examined to understand whether pigment, vessels or volume loss is the main cause.',
      'If needed, tests such as iron or vitamin levels can be done in the in-house lab.',
      'A plan may include targeted skincare and gentle in-clinic treatments suited to this delicate area.',
    ],
    aftercare: [
      'Be gentle around the eyes and avoid rubbing.',
      'Use sun protection and sunglasses outdoors.',
      'Sleep, hydration and screen breaks can all help.',
    ],
    faqs: [
      {
        q: 'Are dark circles always caused by lack of sleep?',
        a: 'No. Genetics, pigmentation, allergies, low iron and the structure of the face can all play a part.',
      },
    ],
    related: ['skin-brightening', 'wrinkles', 'vampire-facial'],
    reviewed: false,
  },

  wrinkles: {
    overview:
      'Fine lines and wrinkles form as skin gradually loses collagen and elasticity. Treatments aim to support firmer, smoother-looking skin while keeping results natural.',
    suitableFor: [
      'Fine lines around the eyes, forehead or mouth',
      'Skin that looks less firm than before',
      'People who want gentle, natural-looking improvement',
    ],
    approach: [
      CONSULT_FIRST,
      'Your skin, lines and goals are discussed so the plan matches what you want to change.',
      'Options may include collagen-supporting procedures such as micro needling, and a daily routine with sun protection.',
    ],
    aftercare: [
      'Daily sunscreen helps slow further sun-related ageing.',
      'Follow any procedure-specific aftercare you are given.',
    ],
    faqs: [
      {
        q: 'Will I look different or "done"?',
        a: 'The aim is a fresher, natural look rather than a dramatic change. Dr. Mayura will discuss realistic expectations with you.',
      },
    ],
    related: ['skin-tightening', 'micro-needling', 'hifu'],
    reviewed: false,
  },

  'skin-brightening': {
    overview:
      'Dull, uneven or tired-looking skin can often be refreshed with gentle exfoliation, antioxidant care and a consistent routine. The goal is healthy, even-toned skin rather than changing your natural complexion.',
    suitableFor: [
      'Dull or tired-looking skin',
      'Mild uneven tone or tanning',
      'Rough surface texture',
    ],
    approach: [
      CONSULT_FIRST,
      'The cause of dullness is considered, such as sun exposure, dryness or build-up of dead skin.',
      'Treatment may include in-clinic peels or infusions and a simple daily routine.',
    ],
    aftercare: [
      'Use sunscreen every day.',
      'Avoid harsh scrubs straight after in-clinic treatments.',
    ],
    faqs: [
      {
        q: 'Will this make my skin fairer?',
        a: 'The aim is brighter, healthier and more even skin, not changing your natural skin colour.',
      },
    ],
    related: ['chemical-peeling', 'korean-glass', 'laser-carbonpeel'],
    reviewed: false,
  },

  'skin-tightening': {
    overview:
      'With age, skin along the jaw, cheeks and neck can lose firmness. Skin tightening procedures aim to stimulate the skin’s own support structure for a firmer look.',
    suitableFor: [
      'Mild to moderate looseness along the jawline or cheeks',
      'Skin that has lost firmness',
      'People looking for a non-surgical option',
    ],
    approach: [
      CONSULT_FIRST,
      'The degree of laxity is assessed, as this guides which procedure, such as HIFU or MNRF, may be suitable.',
      'A course of treatment is planned, with results developing gradually over the following weeks.',
    ],
    aftercare: [
      'Follow the aftercare specific to the procedure you receive.',
      'Protect your skin from the sun.',
    ],
    faqs: [
      {
        q: 'Is this the same as a facelift?',
        a: 'No. These are non-surgical procedures with more modest results than surgery. Dr. Mayura will explain what is realistic for you.',
      },
    ],
    related: ['hifu', 'laser-mnrf', 'wrinkles'],
    reviewed: false,
  },

  'chemical-peeling': {
    overview:
      'A chemical peel uses a carefully chosen solution to remove the outer layer of dead skin. Depending on the peel, it can help with acne, marks, sun spots and dull texture.',
    suitableFor: [
      'Acne-prone or oily skin',
      'Post-acne marks and uneven tone',
      'Dull or rough texture',
    ],
    approach: [
      CONSULT_FIRST,
      'The peel type and strength are chosen for your skin type and concern.',
      'The peel is applied and timed under supervision, then neutralised or removed.',
      'Peels are usually done as a series, spaced as advised.',
    ],
    aftercare: [
      'Mild redness, dryness or light peeling can occur for a few days.',
      'Do not pick at peeling skin.',
      'Use sunscreen and the gentle products advised.',
    ],
    faqs: [
      {
        q: 'Will my face peel a lot?',
        a: 'Many clinic peels cause only light flaking. How much depends on the peel used, and you will be told what to expect beforehand.',
      },
      {
        q: 'Is a peel safe for Indian skin?',
        a: 'Peels are chosen carefully for skin type, which matters for darker skin tones to lower the risk of pigmentation.',
      },
    ],
    related: ['acne-spots', 'skin-brightening', 'microderma-abrasion'],
    reviewed: false,
  },

  'microderma-abrasion': {
    overview:
      'Microdermabrasion gently polishes the skin’s surface to remove dead cells. It is a quick, low-downtime way to freshen dull skin and soften rough texture.',
    suitableFor: [
      'Dull or rough skin',
      'Mild surface marks',
      'People wanting a gentle refresh with little downtime',
    ],
    approach: [
      CONSULT_FIRST,
      'The skin is cleansed and the surface is gently exfoliated with a microdermabrasion device.',
      'The session finishes with soothing and protective care.',
    ],
    aftercare: [
      'Skin may look slightly pink for a short time.',
      'Use sunscreen and avoid other exfoliants for a few days.',
    ],
    faqs: [
      {
        q: 'Does it hurt?',
        a: 'Most people find it comfortable, often describing a light scratching or suction feeling.',
      },
    ],
    related: ['chemical-peeling', 'skin-brightening', 'korean-glass'],
    reviewed: false,
  },

  'korean-glass': {
    overview:
      'Korean glass skin treatment is a multi-step hydrating facial that aims for smooth, plump and dewy-looking skin. It focuses on deep hydration and a refined surface.',
    suitableFor: [
      'Dehydrated or dull skin',
      'Visible pores and uneven surface',
      'Anyone preparing for an event who wants a fresh glow',
    ],
    approach: [
      CONSULT_FIRST,
      'The skin is cleansed and prepared, followed by gentle exfoliation.',
      'Hydrating serums are infused into the skin over several steps.',
    ],
    aftercare: [
      'Keep the skin moisturised and protected with sunscreen.',
      'A consistent home routine helps maintain the result.',
    ],
    faqs: [
      {
        q: 'How long does the glow last?',
        a: 'The fresh look is often most visible in the days after treatment. Regular sessions and good home care help maintain it.',
      },
    ],
    related: ['skin-brightening', 'dry-and-oily-skin', 'microderma-abrasion'],
    reviewed: false,
  },

  microblading: {
    overview:
      'Microblading is a cosmetic technique that adds fine, hair-like strokes of pigment to fill in and shape the eyebrows. The aim is fuller, natural-looking brows that suit your face.',
    suitableFor: [
      'Thin, sparse or uneven eyebrows',
      'Gaps in the brows from over-plucking',
      'People who want to spend less time filling in their brows',
    ],
    approach: [
      CONSULT_FIRST,
      'Brow shape and colour are planned and drawn on with you before any pigment is applied.',
      'Fine strokes of pigment are placed in the skin, usually after a numbing cream.',
      'A touch-up visit is often planned once the brows have healed.',
    ],
    aftercare: [
      'Keep the brows dry and avoid makeup on them for the period advised.',
      'Do not pick at any flaking as the area heals.',
      'Avoid sun, swimming and heavy sweating while healing.',
    ],
    faqs: [
      {
        q: 'Is microblading permanent?',
        a: 'It is semi-permanent and fades gradually over time, so touch-ups are usually needed.',
      },
    ],
    related: ['unwanted-facial-hair', 'skin-brightening'],
    reviewed: false,
  },

  'micro-needling': {
    overview:
      'Micro needling uses very fine needles to create tiny, controlled channels in the skin. This prompts the skin’s natural repair process and can help with scars, texture and fine lines.',
    suitableFor: [
      'Acne scars and uneven texture',
      'Enlarged pores',
      'Fine lines and early signs of ageing',
    ],
    approach: [
      CONSULT_FIRST,
      'A numbing cream is usually applied first for comfort.',
      'The device is passed over the treatment area, sometimes with a serum.',
      'Treatments are usually done as a course, spaced several weeks apart.',
    ],
    aftercare: [
      'Redness, like mild sunburn, is common for a short time.',
      'Avoid makeup, sun and heavy sweating for the period advised.',
    ],
    faqs: [
      {
        q: 'Is micro needling painful?',
        a: 'With numbing cream, most people feel only mild discomfort.',
      },
    ],
    related: ['acne-scar', 'vampire-facial', 'laser-mnrf'],
    reviewed: false,
  },

  'vampire-facial': {
    overview:
      'A vampire facial combines micro needling with platelet-rich plasma (PRP) prepared from a small sample of your own blood. The aim is to support natural skin renewal, texture and glow.',
    suitableFor: [
      'Dull or tired-looking skin',
      'Mild acne scarring and uneven texture',
      'People who prefer treatments using their own blood components',
    ],
    approach: [
      CONSULT_FIRST,
      'A small blood sample is taken and processed at the clinic to prepare the plasma.',
      'The skin is numbed, then micro needled while the plasma is applied.',
    ],
    aftercare: [
      'Expect redness for a day or so.',
      'Avoid makeup, sun and heavy exercise for the period advised.',
    ],
    faqs: [
      {
        q: 'Is it safe to use my own blood?',
        a: 'The plasma comes from your own blood and is prepared under clean conditions at the clinic. Dr. Mayura will check that it is suitable for you first.',
      },
    ],
    related: ['micro-needling', 'acne-scar', 'prp'],
    reviewed: false,
  },

  hifu: {
    overview:
      'HIFU (High-Intensity Focused Ultrasound) directs ultrasound energy into the deeper layers beneath the skin. It is a non-surgical option that aims to lift and tighten over time, without cuts.',
    suitableFor: [
      'Mild to moderate sagging along the jaw, cheeks or neck',
      'People who want a non-surgical lifting option',
    ],
    approach: [
      CONSULT_FIRST,
      'The areas to treat are marked and a gel is applied.',
      'The HIFU device delivers focused energy along planned lines.',
      'Results tend to develop gradually over the following weeks to months.',
    ],
    aftercare: [
      'Mild redness or tenderness may occur briefly.',
      'Most people return to normal activities soon after.',
    ],
    faqs: [
      {
        q: 'When will I see results?',
        a: 'Changes usually build up gradually over several weeks as the skin responds. Dr. Mayura will explain what to expect.',
      },
    ],
    related: ['skin-tightening', 'wrinkles', 'laser-mnrf'],
    reviewed: false,
  },

  'unwanted-facial-hair': {
    overview:
      'Unwanted hair on the upper lip, chin or face is common and can sometimes be linked to hormones. Treatment aims to reduce the hair safely, with care chosen for Indian skin tones.',
    suitableFor: [
      'Hair on the upper lip, chin, jaw or sides of the face',
      'People tired of frequent threading or waxing',
      'Coarse hair that may be linked to hormonal changes',
    ],
    approach: [
      CONSULT_FIRST,
      'If a hormonal cause such as PCOS is suspected, tests can be done in the in-house lab.',
      'A course of hair reduction sessions is planned for your skin and hair type.',
    ],
    aftercare: [
      'Avoid sun exposure on treated areas.',
      'Avoid waxing or plucking between sessions unless advised.',
    ],
    faqs: [
      {
        q: 'Is hair reduction permanent?',
        a: 'It can greatly reduce hair growth, but some maintenance sessions may be needed over time.',
      },
    ],
    related: ['laser-ipl', 'microblading'],
    reviewed: false,
  },

  'laser-ipl': {
    overview:
      'IPL (Intense Pulsed Light) uses broad-spectrum light to target colour in the skin. It can help with redness, uneven tone and sun spots, and is also used for hair reduction.',
    suitableFor: [
      'Sun spots and uneven tone',
      'Facial redness',
      'Unwanted hair reduction',
    ],
    approach: [
      CONSULT_FIRST,
      'Settings are chosen for your skin type and concern, and eyes are protected.',
      'Light pulses are delivered across the area, usually over a course of sessions.',
    ],
    aftercare: [
      'Some redness or temporary darkening of spots can occur before they fade.',
      'Strict sun protection is important between sessions.',
    ],
    faqs: [
      {
        q: 'Is IPL suitable for every skin tone?',
        a: 'Not always. Suitability depends on your skin tone and concern, which Dr. Mayura will check before any session.',
      },
    ],
    related: ['melasma', 'unwanted-facial-hair', 'laser-carbonpeel'],
    reviewed: false,
  },

  'laser-carbonpeel': {
    overview:
      'A carbon peel applies a thin layer of carbon to the skin, which is then treated with a laser. It aims to clear pores, reduce oiliness and give a brighter look.',
    suitableFor: [
      'Oily skin and enlarged pores',
      'Dull or tired-looking skin',
      'Mild acne-prone skin',
    ],
    approach: [
      CONSULT_FIRST,
      'A thin carbon layer is applied and allowed to settle.',
      'The laser is passed over the skin, lifting the carbon away.',
    ],
    aftercare: [
      'Mild redness may last a short time.',
      'Use sunscreen and a gentle routine afterwards.',
    ],
    faqs: [
      {
        q: 'Is there downtime?',
        a: 'Most people have little to no downtime, though skin may look slightly pink for a short while.',
      },
    ],
    related: ['skin-brightening', 'acne-face-back', 'laser-ipl'],
    reviewed: false,
  },

  'laser-mnrf': {
    overview:
      'MNRF (Microneedling Radiofrequency) combines fine needles with radiofrequency energy delivered deeper into the skin. It is used for acne scars, texture and skin tightening.',
    suitableFor: [
      'Moderate to deeper acne scars',
      'Uneven texture and enlarged pores',
      'Mild skin laxity',
    ],
    approach: [
      CONSULT_FIRST,
      'Numbing cream is applied before treatment.',
      'The device delivers needles and energy in a controlled pattern across the area.',
      'A course of sessions is usually planned, spaced several weeks apart.',
    ],
    aftercare: [
      'Redness and mild swelling can last a few days.',
      'Avoid sun, makeup and heavy exercise for the period advised.',
    ],
    faqs: [
      {
        q: 'How is MNRF different from regular micro needling?',
        a: 'MNRF adds radiofrequency energy, which works deeper in the skin. Dr. Mayura will advise which suits your concern.',
      },
    ],
    related: ['acne-scar', 'micro-needling', 'skin-tightening'],
    reviewed: false,
  },

  'laser-tattoo-removal': {
    overview:
      'Laser tattoo removal uses short pulses of laser energy to break tattoo ink into tiny particles, which the body then clears gradually. Fading usually takes several sessions.',
    suitableFor: [
      'Tattoos you want to fade or remove',
      'Lightening a tattoo before a cover-up',
    ],
    approach: [
      CONSULT_FIRST,
      'The tattoo’s size, colours and age are assessed to plan the sessions.',
      'Laser pulses are applied over the tattoo, with sessions spaced weeks apart to let the skin heal.',
    ],
    aftercare: [
      'Keep the area clean and protected while it heals.',
      'Avoid sun on the treated area.',
    ],
    faqs: [
      {
        q: 'Can every tattoo be fully removed?',
        a: 'Results depend on ink colour, depth and age. Some tattoos fade fully, others only partly. Dr. Mayura will give an honest assessment.',
      },
    ],
    related: ['laser-ipl', 'laser-mnrf'],
    reviewed: false,
  },

  // ==========================================
  // HAIR
  // ==========================================
  hairfall: {
    overview:
      'Losing some hair daily is normal, but heavy or sudden shedding often has a cause inside the body, such as low iron, thyroid changes, vitamin deficiencies, stress or hormones. Finding that cause comes first.',
    suitableFor: [
      'More hair than usual on your pillow, comb or in the shower',
      'A wider parting or thinner ponytail',
      'Shedding after illness, stress, pregnancy or weight loss',
    ],
    approach: [
      CONSULT_FIRST,
      'The scalp and hair are examined closely to understand the type of hair loss.',
      'Blood tests such as ferritin, thyroid and vitamin levels can be collected in the in-house lab during the same visit.',
      'A plan may include treating any deficiency, scalp care and procedures such as PRP or GFC.',
    ],
    aftercare: [
      'Be gentle with your hair: avoid tight hairstyles and excess heat.',
      'Eat a balanced diet with enough protein and iron.',
      'Hair growth is slow, so give the plan time before judging results.',
    ],
    faqs: [
      {
        q: 'Why do I need blood tests for hair fall?',
        a: 'Many cases of hair fall are linked to internal causes like low iron or thyroid changes. Testing helps treat the cause rather than just the symptom.',
      },
      {
        q: 'How soon will my hair fall reduce?',
        a: 'Hair responds slowly, often over a few months. Dr. Mayura will explain a realistic timeline once the cause is known.',
      },
    ],
    related: ['prp', 'gfc', 'meso-hair-therapy'],
    reviewed: false,
  },

  dandruff: {
    overview:
      'Dandruff causes white or yellow flakes and an itchy scalp. It is very common and usually manageable with the right medicated care and routine.',
    suitableFor: [
      'Flakes on the scalp, hair or shoulders',
      'Itching or redness on the scalp',
      'Dandruff that keeps coming back',
    ],
    approach: [
      CONSULT_FIRST,
      'The scalp is examined to tell dandruff apart from other scalp conditions.',
      'A plan may include medicated shampoos, a scalp routine and in-clinic scalp treatments where needed.',
    ],
    aftercare: [
      'Use medicated products exactly as advised.',
      'Wash your hair regularly and avoid heavy oiling unless suggested.',
    ],
    faqs: [
      {
        q: 'Can dandruff cause hair fall?',
        a: 'Severe scratching and scalp inflammation can contribute to hair shedding, so treating dandruff can help scalp health overall.',
      },
    ],
    related: ['hairfall', 'meso-hair-therapy'],
    reviewed: false,
  },

  'alopecia-areata': {
    overview:
      'Alopecia areata causes round or oval bald patches, often appearing suddenly. It happens when the immune system affects hair roots. Treatment aims to calm the process and support regrowth.',
    suitableFor: [
      'Smooth, round bald patches on the scalp, beard or eyebrows',
      'Patches that appeared suddenly',
    ],
    approach: [
      CONSULT_FIRST,
      'The patches are examined, and blood tests may be suggested to check related conditions.',
      'A plan may include localised treatment to the patches and regular monitoring.',
    ],
    aftercare: [
      'Attend follow-ups so the response can be checked.',
      'Avoid harsh treatments on the patches.',
    ],
    faqs: [
      {
        q: 'Will my hair grow back?',
        a: 'Many people see regrowth, but the condition can behave unpredictably and patches may recur. Dr. Mayura will guide you through the options.',
      },
    ],
    related: ['hairfall', 'prp', 'gfc'],
    reviewed: false,
  },

  prp: {
    overview:
      'PRP (Platelet-Rich Plasma) for hair uses plasma prepared from a small sample of your own blood. It is applied to the scalp to support thinning hair and weak roots.',
    suitableFor: [
      'Thinning hair or a widening parting',
      'Early-stage pattern hair loss',
      'People who want to support existing hair',
    ],
    approach: [
      CONSULT_FIRST,
      'Blood tests may be done first to rule out causes such as low iron or thyroid changes.',
      'A small blood sample is taken and processed at the clinic to prepare the plasma.',
      'The plasma is applied to the thinning areas of the scalp, usually over a planned course.',
    ],
    aftercare: [
      'Avoid washing your hair for the time advised after a session.',
      'Mild scalp tenderness can occur for a short time.',
    ],
    faqs: [
      {
        q: 'How many PRP sessions will I need?',
        a: 'This depends on your hair loss and how your scalp responds. Dr. Mayura will suggest a plan after examining you.',
      },
      {
        q: 'What is the difference between PRP and GFC?',
        a: 'Both use components from your own blood. GFC uses a more concentrated preparation of growth factors. Dr. Mayura will explain which may suit you.',
      },
    ],
    related: ['gfc', 'hairfall', 'meso-hair-therapy'],
    reviewed: false,
  },

  gfc: {
    overview:
      'GFC (Growth Factor Concentrate) is prepared from your own blood to concentrate growth factors, which are then applied to the scalp. It is used to support thinning hair and hair density.',
    suitableFor: [
      'Thinning hair and reduced density',
      'Pattern hair loss in its earlier stages',
      'People who have considered PRP and want to compare options',
    ],
    approach: [
      CONSULT_FIRST,
      'Underlying causes are checked first, with tests in the in-house lab if needed.',
      'A blood sample is processed at the clinic to prepare the concentrate.',
      'The concentrate is applied to the scalp over a planned course of sessions.',
    ],
    aftercare: [
      'Follow the hair-washing advice you are given.',
      'Mild tenderness can occur briefly.',
    ],
    faqs: [
      {
        q: 'Is GFC better than PRP?',
        a: 'Neither is right for everyone. The choice depends on your hair loss, scalp and preferences, which Dr. Mayura will discuss with you.',
      },
    ],
    related: ['prp', 'hairfall', 'meso-hair-therapy'],
    reviewed: false,
  },

  'meso-hair-therapy': {
    overview:
      'Meso hair therapy delivers a blend of vitamins, minerals and other nutrients into the scalp through tiny micro-injections. It aims to nourish the scalp and support hair roots.',
    suitableFor: [
      'Thinning or weak hair',
      'Dull, brittle hair',
      'People combining scalp care with other hair treatments',
    ],
    approach: [
      CONSULT_FIRST,
      'Hair and scalp health are assessed, with tests if a deficiency is suspected.',
      'The nutrient blend is delivered into the scalp in small amounts over a course of sessions.',
    ],
    aftercare: [
      'Avoid washing your hair or using styling products for the time advised.',
      'Mild redness or tenderness may occur briefly.',
    ],
    faqs: [
      {
        q: 'Can meso therapy be combined with other treatments?',
        a: 'Often, yes. It may be used alongside other hair care if Dr. Mayura feels it suits your plan.',
      },
    ],
    related: ['prp', 'gfc', 'hairfall'],
    reviewed: false,
  },

  'consulting-hair-transplant': {
    overview:
      'If you are thinking about a hair transplant, an honest consultation first helps you understand whether it suits you. This visit looks at your hair loss, donor hair and expectations. The surgery itself is not performed at this clinic.',
    suitableFor: [
      'People considering a hair transplant',
      'Anyone unsure whether surgery or non-surgical care suits them',
      'People wanting an independent, no-pressure opinion',
    ],
    approach: [
      CONSULT_FIRST,
      'Your hairline, pattern of loss and donor area are examined.',
      'Underlying causes of hair loss are checked, with tests if needed.',
      'Options are explained honestly, including non-surgical treatments that may help first.',
    ],
    aftercare: [
      'Take time to consider the options discussed before deciding.',
    ],
    faqs: [
      {
        q: 'Am I a good candidate for a transplant?',
        a: 'It depends on your donor hair, pattern of loss and whether the hair loss is still active. The consultation is designed to answer exactly this.',
      },
    ],
    related: ['hairfall', 'prp', 'gfc'],
    reviewed: false,
  },
};
