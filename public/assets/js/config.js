/* ============================================================
   SONAR REKHA WEDDING STUDIO — owner configuration
   Studio contact, currency, budget and guest bands, event types,
   inquiry rules and storage keys. Every page reads window.CONFIG;
   edit values here only.
   ============================================================ */
window.CONFIG = {
  brandName: 'Sonar Rekha Wedding Studio',
  shortName: 'Sonar Rekha',
  tagline: 'A day, remembered.',
  refPrefix: 'WP',

  /* WhatsApp: international format, digits only (no +, spaces or dashes) */
  whatsappNumber: '8801712000004',
  whatsappHello: 'Assalamu alaikum, we are planning our wedding and would like to talk to a planner.',

  phone: '01712-000004',
  phoneHref: '+8801712000004',
  email: 'hello@sonarrekha.example',
  address: 'House 27, Road 11, Block F, Banani, Dhaka 1213',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Road+11+Banani+Dhaka',

  hours: {
    studio: 'Sat–Thu · 11:00–19:00',
    friday: 'Friday · by appointment',
    reply: 'A planner replies on WhatsApp within one working day.'
  },

  social: {
    facebook: '#',
    instagram: '#',
    pinterest: '#',
    youtube: '#'
  },

  currency: '৳',
  numberLocale: 'en-IN',
  priceNote: 'Sample starting prices in taka. Every vendor confirms its own package, price and date directly.',

  /* Budget bands: the couple's total wedding budget across all events.
     A vendor's budgetBand in data.js is the lowest band it usually fits. */
  budgetBands: [
    { id: 'intimate', label: 'Intimate', range: 'Under ৳6 lakh', glyph: '৳', rank: 1 },
    { id: 'considered', label: 'Considered', range: '৳6–15 lakh', glyph: '৳৳', rank: 2 },
    { id: 'celebrated', label: 'Celebrated', range: '৳15–30 lakh', glyph: '৳৳৳', rank: 3 },
    { id: 'grand', label: 'Grand', range: '৳30 lakh and above', glyph: '৳৳৳৳', rank: 4 }
  ],

  guestBands: [
    { id: 'g100', label: 'Up to 100' },
    { id: 'g250', label: '100–250' },
    { id: 'g500', label: '250–500' },
    { id: 'g1000', label: '500–1,000' },
    { id: 'g1000plus', label: '1,000+' }
  ],

  eventTypes: [
    { id: 'paan-chini', label: 'Paan-chini / engagement' },
    { id: 'mehendi', label: 'Mehendi night' },
    { id: 'holud', label: 'Gaye Holud' },
    { id: 'akd', label: 'Akd / Nikah' },
    { id: 'biye', label: 'Wedding (Biye)' },
    { id: 'reception', label: 'Reception / Bou-bhat' }
  ],

  flexibleWindows: [
    { id: 'winter-26', label: 'Winter 2026–27 (Dec–Feb)' },
    { id: 'spring-27', label: 'Spring 2027 (Mar–Apr)' },
    { id: 'after-eid-27', label: 'After Eid 2027' },
    { id: 'autumn-27', label: 'Autumn 2027 (Oct–Nov)' },
    { id: 'winter-27', label: 'Winter 2027–28 (Dec–Feb)' },
    { id: 'undecided', label: 'Not decided yet' }
  ],

  inquiry: {
    minDaysAhead: 14,     /* earliest wedding date we can plan for */
    maxYearsAhead: 3,
    maxShortlist: 12,
    notesMax: 500,        /* characters allowed in the form */
    notesInMessage: 220   /* characters kept in the WhatsApp message */
  },

  storageKeys: {
    theme: 'wp.theme.v1',
    shortlist: 'wp.shortlist.v1',
    draft: 'wp.draft.v1',
    inquiries: 'wp.inquiries.v1'
  }
};
