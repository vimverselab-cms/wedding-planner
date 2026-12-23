# AGENT PROMPT: Wedding Vendor Discovery and Planning Studio

## Step 0: Work inside this folder
This `AGENT_PROMPT.md` is already inside `wedding-planner/`. Build every project file inside this same folder. Do not create a nested project folder.

```
wedding-planner/
├── AGENT_PROMPT.md
├── README.md
├── index.html          # planning studio, services, featured vendors
├── vendors.html        # searchable vendor directory
├── vendor.html         # vendor profile (reads ?id=...)
├── inquiry.html        # couple brief, shortlist and WhatsApp handoff
├── policy.html
└── assets/
    ├── CREDITS.md
    ├── css/style.css
    ├── img/             # local fallback SVGs, logo and favicon
    └── js/
        ├── config.js    # studio contact, budget bands, storage keys
        ├── data.js      # vendors, services, packages and FAQs
        ├── app.js       # homepage sections and vendor shortlist
        ├── vendors.js   # directory search and filters
        ├── vendor.js    # profile and inquiry prefill
        └── inquiry.js   # couple brief, shortlist and WhatsApp message
```

## Goal
Build a refined **wedding planning and vendor discovery** site for couples planning celebrations in Bangladesh. Visitors can explore planners and vendors (venues, photography, decor, catering, attire, makeup and music), filter by category/location/budget band, shortlist options and send one organized inquiry. This is not an event-ticketing or live vendor-booking system: availability, package prices and vendor participation are examples that must be confirmed manually.

## Quality bar and tech rules
- Create an elegant, ownable premium identity, not a generic wedding landing page.
- Pure HTML/CSS/vanilla JS, Tailwind CDN and pinned Lucide CDN. No framework, build step or backend.
- Use centralized CSS-variable/Tailwind design tokens, fluid typography, accessible interactions and responsive layouts.
- Provide balanced light and dark themes, theme toggle persisted locally, system default, no-flash initialization, theme-color metadata and light print styles.
- Mobile-first at 360px, 44px controls, keyboard-operable menus/dialogs, WCAG AA contrast and reduced-motion support.
- Write realistic Bangladesh-context copy and taka prices. No fake availability, confirmed reservations, reviews or vendor endorsements.
- Use relevant copyright-free image CDN assets (Unsplash/Pexels/Pixabay); optimized URLs, meaningful alt text, lazy-loading, local SVG fallback and complete `assets/CREDITS.md`.
- Unique title/description, Open Graph, SVG favicon and appropriate JSON-LD for each page. Include form validation, empty/error states and safe DOM rendering.

## Design direction: "A Day, Remembered"
- Mood: romantic but contemporary, editorial and culturally grounded. Ivory `#F7F2EA`, plum `#55384B`, antique gold `#B18A55`, rose `#D8A69C`, dark ink `#272326`.
- Use fine typography, restrained floral-line motifs, paper-like panels, subtle gold rules and candid documentary photography; avoid excessive pink, glitter and ornate decoration.
- Hero signature: a full-bleed celebration image with an offset editorial text panel and a compact "start your brief" control.
- Vendor cards prioritize category, area served, starting budget band, style tags and honest sample portfolio imagery.

## Pages and functionality
### `index.html`
1. Header: Find vendors, Planning, Services, Stories, Contact, theme toggle and "Build your brief".
2. Hero with concise planning promise and inquiry CTA.
3. Planning services and milestone overview.
4. Vendor category discovery: venues, photo/video, decor, catering, attire, makeup, music.
5. Featured vendors with clear sample-data labeling.
6. Package overview with inclusions and exclusions; no hidden guarantee.
7. Planning timeline, editorial inspiration, FAQs and substantial footer.

### `vendors.html`
- Search and filter by vendor category, service area, style and indicative budget band.
- Removable filter chips, result count, reset and considered empty state.
- Save/remove vendors to a shortlist in localStorage; shortlist count updates and persists.
- Do not use fabricated ratings, reviews, calendars or real-time availability.

### `vendor.html?id=...`
- Designed not-found state for invalid IDs.
- Profile contains category, service area, style, sample work gallery, package/budget band, what is included and questions to ask.
- Mark sample profile data clearly. Provide keyboard-accessible gallery/lightbox and "Add to shortlist".
- "Ask about this vendor" carries profile ID into `inquiry.html`.

### `inquiry.html`
- Couple names/contact, wedding date or flexible date, city/area, event types, guest-count band, budget band, style/notes and shortlist.
- Allow removing shortlist items and show a useful empty state.
- Validate inputs, preserve draft locally and create a reference number.
- Explicitly label the result as an inquiry only. Open encoded WhatsApp after user action; no reservation or payment.

### `policy.html` and `README.md`
- Provide privacy, inquiry/referral, vendor-profile disclaimer and cancellation/communication sections, linkable by hash.
- README documents brand/tokens, vendors/categories, budget bands, shortlist storage, WhatsApp config, image credits and static deployment.

## Data and config
Suggested records:
```js
vendors: [{ id, name, category, areas: [], style: [], budgetBand, packageSummary,
            includes: [], questions: [], images: [], sample: true }]
services: [{ id, name, description, stages: [] }]
```
Keep contact, currency, budget bands, storage keys and inquiry reference prefix in `config.js`. Ensure sample status is visible in the UI.

## WhatsApp message shape
```text
💍 WEDDING PLANNING INQUIRY — Ref: WP-...
👫 Couple: ... · 📞 ...
📍 City/area: ... · 🗓️ Date: ...
🎉 Events: ... · 👥 Guests: ...
💰 Budget band: ... · ✨ Style: ...
🤝 Shortlist: Vendor name (category), ...
📝 Notes: ...
```
Use `https://wa.me/<number>?text=<encoded message>` after explicit submit. Skip blank fields and keep the message concise.

## Quality checklist
- [ ] All pages work from local files and remain inside `wedding-planner/`.
- [ ] Search, filters, shortlist persistence, inquiry validation and prefilled WhatsApp work.
- [ ] Sample vendors, prices and imagery are not presented as verified/live endorsements.
- [ ] No fake availability, reviews, bookings or payments.
- [ ] Light/dark, mobile, keyboard, reduced motion and empty/error states are considered.
- [ ] Image credits, fallback assets, metadata, README and policies are complete.

## Output
Build `index.html`, `vendors.html`, `vendor.html`, `inquiry.html`, `policy.html` and `README.md` in that order. Write complete files with no TODOs. Finish with a concise guide to editing vendor data, budget bands, brand details and WhatsApp.
