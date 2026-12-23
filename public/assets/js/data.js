/* ============================================================
   SONAR REKHA WEDDING STUDIO — content data
   Vendor categories, service areas, styles, sample vendor profiles,
   planning services, packages, timeline, stories and FAQs.
   Every vendor here is SAMPLE data (sample: true): names, prices
   and photos illustrate the theme and are not real endorsements.
   Images are Unsplash photo ids; Studio.photo(id, width) sizes them.
   ============================================================ */
window.DATA = {
  categories: [
    { id: 'venue', label: 'Venues', single: 'Venue', icon: 'landmark', blurb: 'Halls, gardens, rooftops and heritage houses for every event of the week.', image: { id: 'photo-1779308936221-89739e035a53', alt: 'Wedding reception hall with a floral archway and white decor' } },
    { id: 'photo', label: 'Photo & video', single: 'Photo & video', icon: 'camera', blurb: 'Documentary photographers and cinematographers who know a holud from a walima.', image: { id: 'photo-1611550287705-7ff8b459c8eb', alt: 'Photographer in a black suit holding a camera' } },
    { id: 'decor', label: 'Decor', single: 'Decor', icon: 'flower-2', blurb: 'Stages, marigold canopies, table flowers and lighting, designed and installed.', image: { id: 'photo-1744805624954-a6686543c3ff', alt: 'Decorated ceremony stage with flowers' } },
    { id: 'catering', label: 'Catering', single: 'Catering', icon: 'utensils-crossed', blurb: 'Kacchi, rezala and borhani, or a modern grazing table for a smaller night.', image: { id: 'photo-1555244162-803834f70033', alt: 'Buffet table with silver chafing dishes of prepared food' } },
    { id: 'attire', label: 'Attire', single: 'Attire', icon: 'shirt', blurb: 'Benarasi, Jamdani and Katan for the bride; sherwani and panjabi for the groom.', image: { id: 'photo-1760080838961-4208536db385', alt: 'White embroidered sherwani with a red turban and scarf' } },
    { id: 'makeup', label: 'Makeup & mehendi', single: 'Makeup & mehendi', icon: 'sparkles', blurb: 'Bridal makeup, hair, draping and mehendi artists who travel to you.', image: { id: 'photo-1774814304885-bb5cc796a6c3', alt: 'Bride having makeup applied before the ceremony' } },
    { id: 'music', label: 'Music', single: 'Music', icon: 'music-4', blurb: 'Folk ensembles for the holud, live bands and DJs for the reception.', image: { id: 'photo-1646177184147-06d8976a2656', alt: 'Musician playing guitar in front of a seated group' } }
  ],

  areas: [
    { id: 'dhaka-north', label: 'Dhaka North', detail: 'Gulshan, Banani, Baridhara, Bashundhara' },
    { id: 'dhaka-south', label: 'Dhaka South', detail: 'Dhanmondi, Old Dhaka, Motijheel' },
    { id: 'uttara-purbachal', label: 'Uttara & Purbachal', detail: 'Uttara, Purbachal, Airport Road' },
    { id: 'gazipur-savar', label: 'Gazipur & Savar', detail: 'Resorts and garden venues outside the city' },
    { id: 'chattogram', label: 'Chattogram', detail: 'Chattogram city and Foy\'s Lake' },
    { id: 'sylhet', label: 'Sylhet', detail: 'Sylhet city and tea-estate resorts' },
    { id: 'coxs-bazar', label: 'Cox\'s Bazar', detail: 'Beach resorts on Marine Drive' }
  ],

  styles: [
    { id: 'traditional', label: 'Traditional' },
    { id: 'modern', label: 'Modern & minimal' },
    { id: 'garden', label: 'Garden & outdoor' },
    { id: 'heritage', label: 'Heritage' },
    { id: 'intimate', label: 'Intimate' },
    { id: 'grand', label: 'Grand ballroom' },
    { id: 'documentary', label: 'Documentary' },
    { id: 'colourful', label: 'Colourful holud' }
  ],

  vendors: [
    {
      id: 'nilgiri-garden', name: 'Nilgiri Garden Pavilion', category: 'venue', sample: true, featured: true,
      areas: ['gazipur-savar', 'uttara-purbachal'], style: ['garden', 'intimate', 'modern'], budgetBand: 'considered', from: 180000, unit: 'per evening, venue only',
      intro: 'A lawn and glass pavilion forty minutes from Uttara, with mango trees around the edge and a covered terrace for rain.',
      packageSummary: 'Evening hire of the lawn and pavilion for up to 350 guests, with a covered fallback and a green room.',
      capacity: '80–350 guests', leadTime: 'Winter Fridays are asked about 6–9 months ahead',
      includes: ['Lawn, pavilion and terrace from 15:00 to 23:30', 'Standby generator for the whole site', 'Bride and groom green rooms with washrooms', 'Parking for about 120 cars with guards', 'Round tables and chairs for 300 guests'],
      excludes: ['Catering (approved caterers list)', 'Decor and stage', 'Rain marquee over the lawn'],
      questions: ['What is the fallback plan if it rains on the day?', 'Which caterers are allowed and is there a kitchen fee?', 'What time must music and lights end?', 'Is the generator included or charged per hour?'],
      images: [
        { id: 'photo-1769812344081-92b3e2ac39c0', alt: 'Outdoor ceremony set up with floral arrangements and rows of chairs' },
        { id: 'photo-1757589227072-0dd17af42433', alt: 'Floral archway with chairs arranged for a ceremony' },
        { id: 'photo-1772404245518-b88fac824c78', alt: 'Outdoor ceremony with floral decorations on a lawn' },
        { id: 'photo-1769812343462-84c46af1e156', alt: 'Long dinner table laid with floral arrangements' }
      ]
    },
    {
      id: 'lantern-hall', name: 'The Lantern Hall', category: 'venue', sample: true, featured: false,
      areas: ['dhaka-north'], style: ['grand', 'traditional'], budgetBand: 'celebrated', from: 450000, unit: 'per evening, hall with standard set-up',
      intro: 'A pillar-free banquet hall in Banani with crystal chandeliers, a separate ladies\' lounge and valet parking.',
      packageSummary: 'Hall hire for 400–900 guests with stage platform, lighting rig and in-house security.',
      capacity: '400–900 guests', leadTime: 'Reception dates in December are asked about a year ahead',
      includes: ['Banquet hall with chandeliers and stage platform', 'Separate ladies\' dining lounge', 'Valet parking team and security', 'Air-conditioning and standby power', 'Bridal suite with lift access'],
      excludes: ['Catering (in-house menu priced per head)', 'Stage decor', 'Sound system for live bands'],
      questions: ['Is the in-house catering compulsory?', 'How many hours are included before overtime?', 'Can we bring our own decorator?', 'What is the deposit and when is it refundable?'],
      images: [
        { id: 'photo-1761110787206-2cc164e4913c', alt: 'Dining hall with round tables and chandeliers' },
        { id: 'photo-1783314867628-220ab03cac99', alt: 'Ballroom set with many tables for a formal event' },
        { id: 'photo-1765947384834-3bdcffcaffff', alt: 'Reception hall with guests seated at tables' },
        { id: 'photo-1763553113332-800519753e40', alt: 'Reception tables with floral centrepieces' }
      ]
    },
    {
      id: 'shapla-rooms', name: 'Shapla Terrace Rooms', category: 'venue', sample: true, featured: false,
      areas: ['dhaka-south'], style: ['intimate', 'modern', 'heritage'], budgetBand: 'intimate', from: 65000, unit: 'per evening, room hire',
      intro: 'Two warm event rooms above a restored Dhanmondi house, sized for an Akd, a paan-chini or a family dinner.',
      packageSummary: 'Room hire for 40–120 guests with tables, linen, candles and a small lounge for the couple.',
      capacity: '40–120 guests', leadTime: 'Weekday evenings are often free at short notice',
      includes: ['Room hire for five hours', 'Tables, chairs, linen and candles', 'Couple\'s lounge and prayer space', 'Basic sound system for speeches', 'House coordinator on the night'],
      excludes: ['Food (partner kitchens or your own caterer)', 'Flowers beyond table candles', 'Parking (street and nearby lot)'],
      questions: ['How many guests is comfortable for a seated dinner?', 'Can elderly guests reach the rooms without stairs?', 'Is outside food allowed and is there a fee?'],
      images: [
        { id: 'photo-1783314863884-be035ed5ed5c', alt: 'Event room with floral centrepieces and warm orange lighting' },
        { id: 'photo-1780337092331-6580fd9ccb47', alt: 'Rustic dining room with set tables and flowers' },
        { id: 'photo-1767050302752-e46f3da297ed', alt: 'Table setting with a name card and a floral arrangement' },
        { id: 'photo-1758705477576-8783430d55b6', alt: 'Table setting with a lit candle and flowers' }
      ]
    },
    {
      id: 'kaajol-frames', name: 'Kaajol Frames', category: 'photo', sample: true, featured: true,
      areas: ['dhaka-north', 'dhaka-south', 'uttara-purbachal', 'gazipur-savar', 'chattogram'], style: ['documentary', 'traditional'], budgetBand: 'considered', from: 85000, unit: 'per event day, two photographers',
      intro: 'A husband-and-wife team who photograph the in-between: the aunt fixing a dupatta, the brother hiding in the stairwell.',
      packageSummary: 'Two photographers for up to eight hours, edited gallery and a printed preview album.',
      capacity: 'Up to 2 events a day', leadTime: 'Usually asked about 4–6 months ahead',
      includes: ['Two photographers for up to 8 hours', '500–700 edited photos in an online gallery', 'Sneak peek of 30 photos within a week', 'Printed 20-page preview album', 'Travel inside Dhaka'],
      excludes: ['Video', 'Drone', 'Outstation travel and stay'],
      questions: ['Who exactly will photograph our day?', 'How long until we receive the full gallery?', 'Can we see one complete wedding, not only highlights?', 'Do you keep a backup of our photos, and for how long?'],
      images: [
        { id: 'photo-1743684821666-05b9c5046937', alt: 'Newlyweds posing together at their wedding' },
        { id: 'photo-1735052712425-f44a4d4b6cd7', alt: 'Couple in wedding attire standing side by side' },
        { id: 'photo-1669257977812-6f361f9b02ca', alt: 'Bride and groom in traditional dress' },
        { id: 'photo-1738849760236-541fcdd3931d', alt: 'Close-up of two hands holding flowers' }
      ]
    },
    {
      id: 'golpo-cinema', name: 'Golpo Cinema Co.', category: 'photo', sample: true, featured: false,
      areas: ['dhaka-north', 'dhaka-south', 'sylhet', 'coxs-bazar', 'chattogram'], style: ['documentary', 'modern', 'garden'], budgetBand: 'celebrated', from: 140000, unit: 'per event day, film crew of three',
      intro: 'Wedding films cut like short documentaries, with the family\'s own voices instead of stock music speeches.',
      packageSummary: 'Three-person crew, a 5-minute film, a 30-minute documentary edit and raw ceremony footage.',
      capacity: '1 event a day', leadTime: 'Usually asked about 6 months ahead',
      includes: ['Director, camera operator and audio recordist', '5-minute highlight film', '30-minute documentary edit', 'Full ceremony footage, lightly edited', 'Licensed music for the films'],
      excludes: ['Drone (venue permission needed)', 'Same-day edit for the reception screen', 'Outstation stay'],
      questions: ['How many rounds of changes are included in the edit?', 'Do you record speeches with separate microphones?', 'Can you share a full-length film you have made?'],
      images: [
        { id: 'photo-1629756048377-09540f52caa1', alt: 'Camera operator holding a DSLR camera' },
        { id: 'photo-1758810409996-583f3bad7d51', alt: 'Couple dancing at a lively outdoor party' },
        { id: 'photo-1630526720753-aa4e71acf67d', alt: 'Couple in traditional wedding attire standing on a rock by a river' },
        { id: 'photo-1735052712489-f45220126a0c', alt: 'Bride and groom walking down a path' }
      ]
    },
    {
      id: 'alo-chhaya', name: 'Alo-Chhaya Portrait Studio', category: 'photo', sample: true, featured: false,
      areas: ['dhaka-south', 'dhaka-north'], style: ['traditional', 'heritage'], budgetBand: 'intimate', from: 35000, unit: 'per session, one photographer',
      intro: 'Classic bridal portraits with soft studio light, plus a half-day option for small family events.',
      packageSummary: 'Studio or on-location bridal portrait session with retouched portraits and family groups.',
      capacity: 'Sessions of 2–4 hours', leadTime: 'Portrait sessions are often free within a month',
      includes: ['One photographer for up to 4 hours', '40 retouched portraits', 'Family group list handled for you', 'Studio session or your venue in Dhaka'],
      excludes: ['Full-day event coverage', 'Album printing', 'Hair and makeup'],
      questions: ['Is retouching natural or heavy, and can we choose?', 'Can we do portraits on the day of the Akd?', 'How are family group photos organised?'],
      images: [
        { id: 'photo-1742371401328-3fe2e440fd9c', alt: 'Bengali bride in traditional attire' },
        { id: 'photo-1669257966198-5243002b0ca8', alt: 'Bride in a red and gold dress and headdress' },
        { id: 'photo-1575921900760-9063dc794e0c', alt: 'Woman in a red and grey wedding sari' },
        { id: 'photo-1686294590717-28e63f2fbdfe', alt: 'Bride in red and gold holding a bouquet of flowers' }
      ]
    },
    {
      id: 'genda-phool', name: 'Genda Phool Decor', category: 'decor', sample: true, featured: true,
      areas: ['dhaka-north', 'dhaka-south', 'uttara-purbachal', 'gazipur-savar'], style: ['colourful', 'traditional', 'garden'], budgetBand: 'intimate', from: 55000, unit: 'holud stage and seating, from',
      intro: 'Marigold, rajanigandha and banana-leaf decor for holud and mehendi nights, built by a family workshop in Savar.',
      packageSummary: 'Holud stage with marigold backdrop, floor seating, entrance garlands and fairy lights.',
      capacity: 'Homes, rooftops and halls', leadTime: 'Holud weeks in winter fill about 3 months ahead',
      includes: ['Marigold and jasmine stage backdrop', 'Low floor seating with bolsters for the couple', 'Entrance gate garlands', 'Fairy lights and lanterns', 'Set-up and take-down crew'],
      excludes: ['Fresh flowers out of season (priced at the market rate)', 'Generator', 'Photo booth props'],
      questions: ['Are the flowers fresh or artificial, and which ones?', 'How long does set-up take on a rooftop?', 'Who removes the decor and when?'],
      images: [
        { id: 'photo-1789971649652-ae5dfeeaa7b4', alt: 'Hanging garlands of orange marigolds and white jasmine' },
        { id: 'photo-1765087910207-c3942f93714a', alt: 'Close-up of bright orange marigold flowers' },
        { id: 'photo-1788357928572-adbdfa7f8613', alt: 'Pile of yellow marigolds and deep red rose petals' },
        { id: 'photo-1681717075175-19feb7a6f664', alt: 'Woman in a yellow sari holding a flower garland' }
      ]
    },
    {
      id: 'ivory-thread', name: 'Ivory Thread Stage Design', category: 'decor', sample: true, featured: false,
      areas: ['dhaka-north', 'dhaka-south', 'chattogram'], style: ['grand', 'modern', 'traditional'], budgetBand: 'celebrated', from: 320000, unit: 'reception stage and hall, from',
      intro: 'Architectural stages and hanging floral ceilings for receptions, drawn in 3D before anything is built.',
      packageSummary: 'Designed reception stage, aisle, hanging installation, table centrepieces and lighting plan.',
      capacity: 'Halls up to 1,000 guests', leadTime: 'Design starts about 4 months before the date',
      includes: ['3D design with two revisions', 'Stage, couple seating and aisle', 'Hanging floral installation', 'Centrepieces for up to 60 tables', 'Lighting design and operator'],
      excludes: ['Venue fees for early access', 'Imported flowers (quoted separately)', 'LED screen hire'],
      questions: ['What will the stage look like from the back of the hall?', 'Which items are rented and which are bought for us?', 'How early do you need access to the venue?'],
      images: [
        { id: 'photo-1744805624954-a6686543c3ff', alt: 'Decorated ceremony stage with flowers' },
        { id: 'photo-1708601421001-fbce55077b95', alt: 'Room with bunches of flowers hanging from the ceiling' },
        { id: 'photo-1744805624952-dab790f6b3bd', alt: 'Decorated table and chairs before guests arrive' },
        { id: 'photo-1779308936221-89739e035a53', alt: 'Reception hall with a floral archway and white decor' }
      ]
    },
    {
      id: 'kash-phool', name: 'Kash Phool Studio', category: 'decor', sample: true, featured: false,
      areas: ['dhaka-north', 'gazipur-savar', 'sylhet'], style: ['modern', 'garden', 'intimate'], budgetBand: 'considered', from: 120000, unit: 'garden ceremony set, from',
      intro: 'Soft whites, reeds and glass for garden Akds and small receptions, with local flowers chosen by season.',
      packageSummary: 'Ceremony arch, aisle flowers, guest seating dressing and table flowers in a restrained palette.',
      capacity: 'Up to 300 guests', leadTime: 'Usually asked about 3 months ahead',
      includes: ['Ceremony arch with seasonal flowers', 'Aisle and chair flowers', 'Table flowers and glass votives', 'Welcome sign and seating board', 'On-site florist for touch-ups'],
      excludes: ['Stage for 500+ guests', 'Fabric draping of halls', 'Lighting rig'],
      questions: ['Which local flowers are in season for our date?', 'Can arrangements move from ceremony to dinner?', 'What happens to the flowers after the event?'],
      images: [
        { id: 'photo-1769812343890-4e406a33cfbe', alt: 'Outdoor arch with flowers beside an altar table' },
        { id: 'photo-1522058171200-e61f77c7353d', alt: 'White flowers in a jar hanging from a chair' },
        { id: 'photo-1613067532743-33c628bc7e1d', alt: 'Clear glass jars arranged on a table' },
        { id: 'photo-1510076857177-7470076d4098', alt: 'Tables laid with white tablecloths' }
      ]
    },
    {
      id: 'bawarchi-house', name: 'Bawarchi House Catering', category: 'catering', sample: true, featured: true,
      areas: ['dhaka-north', 'dhaka-south', 'uttara-purbachal', 'gazipur-savar'], style: ['traditional', 'grand'], budgetBand: 'considered', from: 1150, unit: 'per guest, 350 guests minimum',
      intro: 'Third-generation bawarchis from Old Dhaka: kacchi on wood fire, rezala, jali kabab and a proper borhani.',
      packageSummary: 'Mutton kacchi menu with roast, kabab, salad, borhani, firni and paan, served by a uniformed team.',
      capacity: '350–1,500 guests', leadTime: 'Peak Fridays are asked about 4 months ahead',
      includes: ['Mutton kacchi biryani with aloo', 'Chicken roast and jali kabab', 'Borhani, firni and mineral water', 'Paan station', 'Service staff at one per 15 guests'],
      excludes: ['Venue kitchen fee', 'Crockery upgrade to bone china', 'VAT and service charge'],
      questions: ['Can we have a tasting, and is it charged?', 'Is the mutton weight per plate written in the quote?', 'How do you handle guests who arrive late?', 'Who cleans the kitchen area afterwards?'],
      images: [
        { id: 'photo-1555244162-803834f70033', alt: 'Buffet table with silver chafing dishes of prepared food' },
        { id: 'photo-1768508663341-ed48fd1e69d8', alt: 'Guests mingling around a buffet table at an event' },
        { id: 'photo-1616734755909-bb016ce64930', alt: 'Chef in a white uniform cooking' },
        { id: 'photo-1740047602722-b4993b79e4b7', alt: 'Wooden table covered with many dishes of food' }
      ]
    },
    {
      id: 'shorshe-saffron', name: 'Shorshe & Saffron Kitchen', category: 'catering', sample: true, featured: false,
      areas: ['dhaka-north', 'dhaka-south'], style: ['modern', 'intimate'], budgetBand: 'intimate', from: 1450, unit: 'per guest, 60 guests minimum',
      intro: 'Smaller, seasonal menus: shorshe ilish, bhapa pitha in winter, and a grazing table for mehendi nights.',
      packageSummary: 'Plated or family-style dinner for small events, with live pitha or fuchka counters on request.',
      capacity: '60–250 guests', leadTime: 'Usually asked about 6–8 weeks ahead',
      includes: ['Five-course family-style menu', 'Welcome drinks and dessert', 'Serving staff and crockery', 'Menu cards'],
      excludes: ['Live counters (priced per counter)', 'Delivery outside Dhaka', 'VAT'],
      questions: ['Which dishes change with the season?', 'Can you cater for diabetic and vegetarian guests separately?', 'Do you bring your own cooking equipment to a home?'],
      images: [
        { id: 'photo-1768508663657-d11bf0c3b7d0', alt: 'Two trays of appetisers on a table' },
        { id: 'photo-1783949397986-87d4fbf2fbea', alt: 'Buffet table with fresh fruit, appetisers and salad' },
        { id: 'photo-1576842546422-60562b9242ae', alt: 'Variety of food displayed on a table' },
        { id: 'photo-1651964060295-ef9e1ee08667', alt: 'Table laid with plates of food' }
      ]
    },
    {
      id: 'tant-benarasi', name: 'Tant & Benarasi Atelier', category: 'attire', sample: true, featured: true,
      areas: ['dhaka-south', 'dhaka-north'], style: ['traditional', 'heritage'], budgetBand: 'considered', from: 48000, unit: 'bridal Benarasi, from',
      intro: 'Handloom Benarasi, Katan and Jamdani sourced from Mirpur and Narayanganj weavers, with blouse tailoring in house.',
      packageSummary: 'Bridal saree consultation, two fittings for the blouse and a draping rehearsal.',
      capacity: 'Appointments of 90 minutes', leadTime: 'Order 8–10 weeks before for custom weaving',
      includes: ['Private consultation with swatches', 'Blouse stitching with two fittings', 'Fall, pico and finishing', 'Draping rehearsal with your makeup artist'],
      excludes: ['Jewellery', 'Express weaving under 6 weeks', 'Delivery outside Dhaka'],
      questions: ['Is this saree handloom or powerloom, and how can we tell?', 'What is the lead time for a custom colour?', 'Can the groom\'s outfit be matched to the saree?'],
      images: [
        { id: 'photo-1610047614301-13c63f00c032', alt: 'Woman in a red and gold sari' },
        { id: 'photo-1686294591241-6284f69dc9d9', alt: 'Bride in a red and gold outfit' },
        { id: 'photo-1732381914274-07e58b4f6dce', alt: 'Woman in a blue and pink sari' },
        { id: 'photo-1583878544826-8f8c418033ed', alt: 'Red and gold floral woven textile' }
      ]
    },
    {
      id: 'nawab-sherwani', name: 'Nawab Sherwani Room', category: 'attire', sample: true, featured: false,
      areas: ['dhaka-north', 'chattogram'], style: ['traditional', 'grand', 'modern'], budgetBand: 'intimate', from: 28000, unit: 'tailored sherwani, from',
      intro: 'Made-to-measure sherwani, achkan and panjabi for grooms, fathers and the whole groomsmen line.',
      packageSummary: 'Groom\'s sherwani with churidar, stole and nagra, measured in the studio or at home.',
      capacity: 'Groom and family orders', leadTime: 'Order about 6 weeks before the first event',
      includes: ['Measurements and one trial fitting', 'Sherwani, churidar and stole', 'Pagri styling on the day', 'Free alterations until the event'],
      excludes: ['Embroidery upgrades', 'Nagra (sold separately)', 'Rush orders under 3 weeks'],
      questions: ['How many fittings are included?', 'Can you match fabric for brothers and fathers?', 'Is pagri tying included on the day?'],
      images: [
        { id: 'photo-1760080838961-4208536db385', alt: 'White embroidered sherwani with a red turban and scarf' },
        { id: 'photo-1783188223239-d27dbdd0b95a', alt: 'Cream sherwani hanging before a golden door with flowers' },
        { id: 'photo-1783188223691-8a233ee51cd8', alt: 'White embroidered sherwani with a green necklace' },
        { id: 'photo-1744804298516-991bf12847c8', alt: 'Groom posing in his wedding outfit' }
      ]
    },
    {
      id: 'kajol-lata', name: 'Kajol Lata Bridal Studio', category: 'makeup', sample: true, featured: true,
      areas: ['dhaka-north', 'dhaka-south', 'uttara-purbachal', 'gazipur-savar'], style: ['traditional', 'modern'], budgetBand: 'considered', from: 32000, unit: 'bridal makeup and hair, per event',
      intro: 'Skin-first bridal makeup that still looks like you at the end of a six-hour reception, under hall lights.',
      packageSummary: 'Bridal makeup, hair, saree draping and touch-up kit, at the studio or your home.',
      capacity: 'One bride per morning', leadTime: 'Winter Fridays are asked about 3–4 months ahead',
      includes: ['Trial session two weeks before', 'Bridal makeup and hair', 'Saree or lehenga draping', 'Touch-up kit for the evening', 'Travel inside Dhaka'],
      excludes: ['Makeup for family members (priced per person)', 'Lashes and lenses', 'Outstation travel'],
      questions: ['Which products do you use for sensitive skin?', 'Is the trial charged and does it count towards the fee?', 'How long before the event do you need us ready?'],
      images: [
        { id: 'photo-1774814304885-bb5cc796a6c3', alt: 'Bride having makeup applied before the ceremony' },
        { id: 'photo-1773688189414-7637b9b138e1', alt: 'Makeup artist applying blush to a woman\'s face' },
        { id: 'photo-1764269719546-afc8567db7c6', alt: 'Makeup artist\'s kit spread across a wooden vanity table' },
        { id: 'photo-1600685890506-593fdf55949b', alt: 'Bride in red attire with gold jewellery and a veil' }
      ]
    },
    {
      id: 'mehendi-mahal', name: 'Mehendi Mahal Artists', category: 'makeup', sample: true, featured: false,
      areas: ['dhaka-north', 'dhaka-south', 'uttara-purbachal', 'chattogram', 'sylhet'], style: ['traditional', 'colourful', 'intimate'], budgetBand: 'intimate', from: 9500, unit: 'bridal mehendi, both hands and feet',
      intro: 'Fine-line bridal mehendi with hidden initials, and a team of three for guests on the mehendi night.',
      packageSummary: 'Bridal mehendi with custom motifs, plus guest artists by the hour for the mehendi night.',
      capacity: 'Up to 60 guests in an evening', leadTime: 'Usually asked about 4–6 weeks ahead',
      includes: ['Bridal design consultation', 'Natural henna paste made fresh', 'Both hands to elbows and feet', 'Aftercare instructions and lemon-sugar sealant'],
      excludes: ['Guest artists (priced per artist per hour)', 'Glitter or stone work', 'Travel outside Dhaka city'],
      questions: ['Is the henna natural, with no black dye?', 'How long does bridal mehendi take?', 'How many guests can one artist cover per hour?'],
      images: [
        { id: 'photo-1764640848891-9b23d3632ccf', alt: 'Intricate floral henna design on a hand' },
        { id: 'photo-1780247584989-80ed067e98fe', alt: 'Henna design with a lotus motif on a hand' },
        { id: 'photo-1771992226177-759e116e72f4', alt: 'Hands decorated with henna and marigold garlands' },
        { id: 'photo-1505932794465-147d1f1b2c97', alt: 'Group of hands decorated with henna patterns' }
      ]
    },
    {
      id: 'baul-bari', name: 'Baul Bari Ensemble', category: 'music', sample: true, featured: true,
      areas: ['dhaka-north', 'dhaka-south', 'gazipur-savar', 'sylhet'], style: ['traditional', 'colourful', 'intimate'], budgetBand: 'intimate', from: 45000, unit: 'two sets on a holud night',
      intro: 'Dotara, dhol, flute and harmonium: Lalon, Hason Raja and the holud songs everyone\'s nani knows.',
      packageSummary: 'Five musicians for two 45-minute sets, with a dhol entrance for the couple.',
      capacity: 'Homes, rooftops and gardens', leadTime: 'Usually asked about 6–8 weeks ahead',
      includes: ['Five musicians, two 45-minute sets', 'Dhol entrance for the couple', 'Song requests sent in advance', 'Basic sound for up to 200 guests'],
      excludes: ['Larger sound system', 'Travel outside Dhaka and stay', 'Performances after 23:00'],
      questions: ['Can you learn one family song for the night?', 'How much space do the musicians need?', 'Do you bring your own sound, and how loud is it?'],
      images: [
        { id: 'photo-1646177184147-06d8976a2656', alt: 'Musician playing guitar in front of a seated group' },
        { id: 'photo-1567361672830-f7aa558ec4e3', alt: 'Group of people playing instruments in a room' },
        { id: 'photo-1708569177111-40b155d78801', alt: 'Couple dancing together' },
        { id: 'photo-1541002610386-cbea235ba989', alt: 'Band performing on stage' }
      ]
    },
    {
      id: 'raat-jaga', name: 'Raat Jaga Sound & Live', category: 'music', sample: true, featured: false,
      areas: ['dhaka-north', 'dhaka-south', 'uttara-purbachal', 'chattogram', 'coxs-bazar'], style: ['modern', 'grand'], budgetBand: 'celebrated', from: 160000, unit: 'live band and DJ, reception night',
      intro: 'A six-piece band for the reception with a DJ set after, plus full sound and lighting for large halls.',
      packageSummary: 'Live band for 90 minutes, DJ for two hours, line-array sound and dance-floor lighting.',
      capacity: 'Halls up to 1,200 guests', leadTime: 'Usually asked about 3–5 months ahead',
      includes: ['Six-piece live band, 90 minutes', 'DJ set, two hours', 'Sound engineer and line-array system', 'Dance-floor lighting', 'Wireless microphones for speeches'],
      excludes: ['Stage construction', 'Generator', 'Extra hours after 23:30'],
      questions: ['Can we choose the first song and the do-not-play list?', 'What power supply do you need from the venue?', 'Who handles the microphones during speeches?'],
      images: [
        { id: 'photo-1775126964224-99c03c0e439c', alt: 'Man in a tuxedo playing guitar on stage' },
        { id: 'photo-1606405112653-809073e30efe', alt: 'Drummer playing a drum kit' },
        { id: 'photo-1512404871764-1cf03a297841', alt: 'Musician playing an electric bass guitar' },
        { id: 'photo-1758810409996-583f3bad7d51', alt: 'Couple dancing at a lively outdoor party' }
      ]
    }
  ],

  /* Planning services: how the studio works with a couple. */
  services: [
    {
      id: 'match', name: 'Vendor match', icon: 'git-merge', price: 'Free consultation',
      description: 'Tell us your date, area, guests and budget band. We suggest three vendors per category who fit, and explain why.',
      stages: ['Brief call or WhatsApp chat', 'Three suggestions per category', 'Questions to ask each one']
    },
    {
      id: 'partial', name: 'Partial planning', icon: 'list-checks', price: 'From ৳75,000',
      description: 'You have the venue and a few vendors. We fill the gaps, build the run-of-show and coordinate the last eight weeks.',
      stages: ['Gap review of booked vendors', 'Budget sheet and payment schedule', 'Run-of-show for every event', 'Coordination in the final 8 weeks']
    },
    {
      id: 'full', name: 'Full planning', icon: 'map', price: 'From ৳1,80,000',
      description: 'From the first family meeting to the bou-bhat. One planner leads, with a coordinator for each event day.',
      stages: ['Family meeting and guest strategy', 'Venue scouting and vendor shortlists', 'Design board and budget tracking', 'Every event managed on the day']
    },
    {
      id: 'dayof', name: 'Event-day coordination', icon: 'clock-4', price: 'From ৳35,000',
      description: 'Your plan, run calmly. We confirm every vendor a week ahead and manage the timeline so the family can be guests.',
      stages: ['Handover meeting 3 weeks before', 'Vendor confirmations', 'On-site lead for up to 10 hours']
    }
  ],

  /* Packages: what each paid planning package includes and what it does not. */
  packages: [
    {
      id: 'dayof', name: 'Event day', price: 35000, unit: 'per event day', note: 'For couples who planned it themselves',
      includes: ['Handover meeting three weeks before', 'Vendor confirmation calls in the final week', 'Printed run-of-show for family and vendors', 'One lead coordinator for up to 10 hours', 'Emergency kit: safety pins, sewing kit, first aid'],
      excludes: ['Vendor sourcing or negotiation', 'Design and decor choices', 'Second event on the same day']
    },
    {
      id: 'partial', name: 'Partial planning', price: 75000, unit: 'for up to 2 events', note: 'Most couples start here', highlight: true,
      includes: ['Everything in Event day', 'Gap review of what you have booked', 'Up to three vendor suggestions per open category', 'Budget sheet with payment due dates', 'Coordination for the final eight weeks'],
      excludes: ['Venue scouting visits', 'Design board', 'Guest RSVP management']
    },
    {
      id: 'full', name: 'Full planning', price: 180000, unit: 'for up to 4 events', note: 'From first meeting to bou-bhat',
      includes: ['Everything in Partial planning', 'Venue scouting with up to four visits', 'Design board and decor direction', 'Guest list and RSVP tracking', 'A coordinator for every event day'],
      excludes: ['Vendor fees, which you pay vendors directly', 'Travel and stay outside Dhaka', 'More than four events (priced per event)']
    }
  ],
  packageNote: 'Planning fees are separate from vendor fees and exclude VAT. We do not guarantee any vendor, date or price: each vendor confirms its own terms with you.',

  /* Planning timeline (home page). */
  timeline: [
    { when: '12–9 months', title: 'Families agree the shape', text: 'Number of events, rough guest count and total budget band. Pick two or three possible dates.' },
    { when: '9–6 months', title: 'Venue and the big three', text: 'Book the reception venue, then photographer and caterer, who fill up first in winter.' },
    { when: '6–4 months', title: 'Decor, attire and makeup', text: 'Start Benarasi or custom weaving, fix the makeup artist and brief the decorator.' },
    { when: '4–2 months', title: 'Invitations and music', text: 'Print or send cards, confirm the holud ensemble or band, and plan guest transport.' },
    { when: '8–4 weeks', title: 'Run-of-show and fittings', text: 'Timeline for each event, blouse and sherwani fittings, a catering tasting.' },
    { when: 'Final week', title: 'Confirm everyone', text: 'Every vendor gets the final timeline, contact list and venue access notes.' },
    { when: 'The days', title: 'Be guests at your wedding', text: 'Coordinators carry the timeline, the payments envelope and the safety pins.' }
  ],

  /* Editorial inspiration (sample stories written for this theme). */
  stories: [
    {
      id: 'rooftop-holud', tag: 'Gaye Holud', title: 'A marigold holud on a Dhanmondi rooftop', read: '4 min read',
      text: 'Low seating, two hundred marigold strings and a dhol entrance: how a family fitted 120 guests onto one roof without a single extension cable on the floor.',
      image: { id: 'photo-1681717166573-f71589207785', alt: 'Woman laughing while covered in turmeric paste at a holud' }
    },
    {
      id: 'home-akd', tag: 'Akd at home', title: 'Planning a calm Akd for 80 guests at home', read: '5 min read',
      text: 'Where the kazi sits, how long the signing really takes, and why the tea should be ready before anyone arrives.',
      image: { id: 'photo-1769038949283-34fb6bccb333', alt: 'Couple signing marriage documents at a table' }
    },
    {
      id: 'reception-light', tag: 'Reception', title: 'Briefing your photographer for hall lighting', read: '3 min read',
      text: 'Chandeliers, LED walls and stage spots change skin tones. A short brief that helps your photos look like the evening felt.',
      image: { id: 'photo-1761114905078-163aa92141c8', alt: 'Reception dinner with guests seated at tables' }
    }
  ],

  faqs: [
    { q: 'Are the vendors on this site booked through you?', a: 'No. The vendor profiles here are sample data for this theme. With a real studio, we introduce you to vendors and you agree price, date and payment with each vendor directly.' },
    { q: 'Do the prices include everything?', a: 'Prices are sample starting points to help you compare. Each vendor\'s final quote depends on date, guest count, venue and season, and most exclude VAT.' },
    { q: 'Can you tell us if a vendor is free on our date?', a: 'Not from this website. We ask the vendor after you send an inquiry and reply with what they tell us. Nothing is held until the vendor confirms in writing.' },
    { q: 'Do you plan weddings outside Dhaka?', a: 'Yes, in Chattogram, Sylhet and Cox\'s Bazar. Travel and stay for the planning team are added to the planning fee.' },
    { q: 'Do you receive a fee from vendors?', a: 'Some vendors pay a referral fee when a couple books them through us. We tell you which ones before you decide, and it never changes the price you pay.' },
    { q: 'Our families want different things. Can you help?', a: 'That is most of our work. We usually start with one meeting with both families to agree the number of events, the guest strategy and the budget band.' },
    { q: 'What happens after we send the WhatsApp inquiry?', a: 'A planner replies within one working day, asks a few questions and suggests a call. Sending an inquiry does not book anything or commit you to a fee.' },
    { q: 'How far ahead should we start?', a: 'For a winter Friday in Dhaka, nine to twelve months is comfortable. Smaller events or weekday dates can come together in two to three months.' }
  ]
};
