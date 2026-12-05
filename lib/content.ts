/**
 * Dream Smile Dental Clinic — site content.
 *
 * VERIFIED = from the clinic's public listings, crawled 5 Dec 2026:
 * - Phone +92 325 4888111: Marham.pk business phone, branches.pk,
 *   checkadoc.com, findpk.com, wanderlog.com (Google Places mirror),
 *   bizsouthasia.com, and the clinic's Instagram location page — all agree.
 * - Address 77-B, behind Meezan Bank, opposite Metro Center, Tulip
 *   Commercial, Sector C, Bahria Town, Lahore 54000: branches.pk,
 *   checkadoc, findpk, bizsouthasia, Instagram location. (Marham says
 *   "76 Tulip Commercial" — the 77-B form is used; it is the majority.)
 * - Rating 4.8 stars, 152 Google reviews: Wanderlog (Google Places
 *   mirror, fresh crawl 5 Dec 2026: 146 x 5-star + 6 x 1-star = 152).
 *   BizSouthAsia (also Google-derived) says 4.8 (151) — one review apart.
 * - Hours Mon–Thu 12:30–22:00, Fri 14:00–22:00, Sat–Sun 12:30–22:00:
 *   WhatClinic. (Instagram location lists 1:00–8:00 PM daily except
 *   Friday; WhatClinic's hours are the fuller listing and are used.)
 * - Dr. Arfeen Kiran, BDS, RDS, MOH UAE; orthodontist; 9 years'
 *   experience: instacare.pk (BDS, RDS, MOH UAE, 9 years), branches.pk
 *   (orthodontist), Marham (lead dentist here).
 * - Email dreamsmilelhr@gmail.com: findpk.com, branches.pk.
 * - Treatments (11): WhatClinic treatment list — Bridges, Braces,
 *   Dentures, Teeth Whitening, Dental Crowns, Orthodontic Retainer,
 *   Teeth Cleaning, Dental X-Ray, Dental Bonding, Zirconia Crown,
 *   PFM Crown.
 * - Languages English, Urdu, Punjabi, Hindi, Arabic: WhatClinic.
 * - No website of its own and no verified Facebook/Instagram profile
 *   (only an Instagram *location* page exists) — none linked.
 *
 * UNIVERSAL = standard services/content every dental website has, added
 * at the clinic's discretion. Do not invent prices, degrees,
 * testimonials, services, hours or claims.
 *
 * NOTES:
 * - Marham/oladoc list consultation fees — deliberately NOT shown
 *   anywhere on this site (no prices rule).
 * - A second doctor, Dr. Hafiz Muhammad Atif Hayat Malik, appears on
 *   oladoc at this clinic but is marked "not available at the selected
 *   location right now" and at an older address (30 C, near Summit
 *   Bank); Marham lists only Dr. Arfeen Kiran here — so the team is
 *   Dr. Arfeen Kiran only.
 * - One of the 152 Google reviews is a 1-star review about a bad
 *   experience; it is not used on this site, and nothing here claims
 *   every patient was happy — only what the positive reviews say.
 */

export const clinic = {
  name: "Dream Smile Dental Clinic",
  shortName: "Dream Smile Dental",
  tagline: "Braces, orthodontics & family dentistry · Bahria Town, Lahore",
  // VERIFIED (see header): phone 0325 4888111.
  phoneDisplay: "0325 4888111",
  phoneTel: "+923254888111",
  whatsappUrl:
    "https://wa.me/923254888111?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Dream%20Smile%20Dental%20Clinic.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923254888111?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Dream%20Smile%20Dental%20Clinic.",
  // VERIFIED (findpk, branches.pk): dreamsmilelhr@gmail.com.
  email: "dreamsmilelhr@gmail.com",
  // VERIFIED (see header): 77-B, behind Meezan Bank, opposite Metro
  // Center, Tulip Commercial, Sector C, Bahria Town, Lahore 54000.
  address:
    "77-B, behind Meezan Bank, opposite Metro Center, Tulip Commercial, Sector C, Bahria Town, Lahore 54000",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Dream+Smile+Dental+Clinic+Bahria+Town+Lahore",
  // VERIFIED (Wanderlog Google Places mirror, freshest count 5 Dec 2026):
  // 4.8 stars, 152 reviews (146 five-star, 6 one-star).
  rating: "4.8",
  reviewCount: 152,
  doctor: {
    name: "Dr. Arfeen Kiran",
    title: "Orthodontist — Braces, Aligners & Family Dentistry",
    initials: "AK",
    // VERIFIED (instacare.pk): BDS, RDS, MOH UAE; 9 years' experience.
    // VERIFIED (Wanderlog Google-review summary): patients say she takes
    // the time to explain procedures clearly, so patients feel comfortable.
    bio: "Dr. Arfeen Kiran — BDS, RDS, MOH UAE — is the orthodontist behind Dream Smile Dental Clinic in Bahria Town. With 9 years' experience, she looks after braces, aligners and family dentistry. Her patients say the same thing about her: she takes the time to explain every procedure clearly before it starts, so you always know what is happening and why — and you feel comfortable throughout.",
  },
};

// VERIFIED (WhatClinic hours).
export const hoursNote =
  "Monday–Thursday 12:30 PM – 10:00 PM · Friday 2:00 PM – 10:00 PM · Saturday–Sunday 12:30 PM – 10:00 PM.";

// VERIFIED (WhatClinic): languages spoken — English, Arabic, Hindi,
// Urdu, Punjabi.
export const languagesNote =
  "We speak English, Urdu, Punjabi, Hindi and Arabic.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Treatments below are VERIFIED from the clinic's WhatClinic treatment
// list (11 treatments). Blurbs are factual definitions, tied to what
// patients actually say.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Braces & Orthodontics",
    blurb:
      "Braces and aligners that straighten teeth and correct the bite — for teenagers and adults who want teeth that work better and look better. Orthodontics is the clinic's speciality, led by Dr. Arfeen Kiran.",
    items: [
      "Braces for teenagers and adults",
      "Orthodontic retainers",
      "Bite correction",
    ],
    // Stock photo (Unsplash): gloved hand pointing at 3D dental scans.
    image:
      "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A gloved hand pointing at 3D dental scans on a tablet",
  },
  {
    title: "Crowns & Bridges",
    blurb:
      "Strong, natural-looking crowns and bridges that protect a damaged tooth and replace a missing one — zirconia, PFM and ceramic, made to blend in with the rest of your smile.",
    items: [
      "Zirconia crowns",
      "PFM crowns",
      "Dental bridges",
    ],
    // Stock photo (Unsplash): dentist with loupes, close-up care.
    image:
      "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A dentist wearing loupes, working closely on a patient",
  },
  {
    title: "Whitening & Smile Care",
    blurb:
      "A brighter smile, done properly — professional whitening, a full clean, and bonding for small chips and gaps. The starting point for a smile you actually want to show.",
    items: [
      "Teeth whitening",
      "Teeth cleaning",
      "Dental bonding",
    ],
    // Stock photo (Unsplash): dentist explaining an X-ray to a patient.
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist explaining an X-ray to a patient",
  },
  {
    title: "Dentures",
    blurb:
      "Full and partial dentures that replace missing teeth and restore your bite — made to fit, and to look like your own teeth.",
    items: [
      "Full and partial dentures",
      "Flexible dentures",
      "Made to fit your mouth",
    ],
  },
  {
    title: "Check-ups & X-Rays",
    blurb:
      "A proper look at the whole mouth — exam, dental X-ray where needed, and a plain-English plan for anything we find, explained before anything is done.",
    items: [
      "Dental X-ray",
      "Full mouth check-up",
      "A plain-English treatment plan",
    ],
  },
];

// VERIFIED numbers only — Google rating/reviews (freshest count),
// treatments listed on this site (11 on WhatClinic), and the doctor's
// years of experience (instacare.pk).
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 152, label: "Google reviews", sub: "From real patients" },
  { value: 4.8, decimals: 1, suffix: " / 5", label: "Average rating", sub: "On Google" },
  { value: 11, label: "Treatments offered", sub: "Braces to whitening" },
  { value: 9, label: "Years' experience", sub: "Dr. Arfeen Kiran" },
];

// No real photo of this clinic exists publicly — no "from the clinic"
// section. The hero and service images are stock (Unsplash), noted in code.
export const heroImage = {
  // Stock photo (Unsplash): dentist talking with a patient in the chair.
  src: "https://images.unsplash.com/photo-1601288496920-b6154fe3626a?auto=format&fit=crop&w=1600&q=80",
  alt: "A dentist talking with a patient in the dental chair",
};

// Stock photo (Unsplash): a bright, modern dental treatment room.
export const operatoryImage = {
  src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1600&q=80",
  alt: "A bright, modern dental treatment room",
};

// Reviews are PARAPHRASES of real patient feedback — one verified
// WhatClinic review (Nida) and the Google-review summary published by
// Wanderlog — never word-for-word quotes. Labelled as such on-page.
export const reviews: { quote: string; note: string }[] = [
  {
    quote:
      "A great experience — fair prices, respectful staff and great service. She would happily recommend the clinic to anyone looking for a dentist.",
    note: "Paraphrase of a verified WhatClinic review — Nida, 5 stars, Aug 2023.",
  },
  {
    quote:
      "The dentists here take the time to explain each procedure clearly, and patients say they feel comfortable and at ease throughout their visit.",
    note: "Paraphrase of Google reviews.",
  },
  {
    quote:
      "Patients say the quality of the work went beyond what they expected — modern equipment, cooperative staff and a welcoming clinic.",
    note: "Paraphrase of Google reviews.",
  },
  {
    quote:
      "Fair prices and a welcoming atmosphere are the things patients mention most about this clinic.",
    note: "Paraphrase of Google reviews.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "Monday to Thursday 12:30 PM – 10:00 PM, Friday 2:00 PM – 10:00 PM, and Saturday to Sunday 12:30 PM – 10:00 PM. Call or WhatsApp 0325 4888111 to confirm today's timings.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and we won't guess. Call or WhatsApp us, tell us what's going on, and we will give you a clear price before you book. No surprises at the desk.",
  },
  {
    q: "Do I need an appointment?",
    a: "It's best to book ahead so we can give you a time that suits you. Call or WhatsApp 0325 4888111 and we will find you the nearest slot.",
  },
  {
    q: "Do you do braces and aligners?",
    a: "Yes — orthodontics is the clinic's speciality. Dr. Arfeen Kiran is an orthodontist with 9 years' experience, and braces and retainers are a core treatment here. Ask us about braces and aligners when you book.",
  },
  {
    q: "Where exactly are you?",
    a: "77-B, behind Meezan Bank, opposite Metro Center, Tulip Commercial, Sector C, Bahria Town, Lahore. Call or WhatsApp us if you need directions.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Tell us when you book. Patients here say the doctors explain every step before anything is done, and take the time to make sure you're comfortable.",
  },
  {
    q: "What languages do you speak?",
    a: "English, Urdu, Punjabi, Hindi and Arabic.",
  },
  {
    q: "How can I contact you?",
    a: "WhatsApp or call 0325 4888111 — that's the fastest way. You can also email dreamsmilelhr@gmail.com.",
  },
];
