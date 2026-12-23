# Sonar Rekha Wedding Studio

A wedding planning and vendor discovery theme for Bangladesh in an editorial "A Day, Remembered" look: a full-bleed celebration hero with an offset paper panel and a "start your brief" control, planning services and packages with written inclusions and exclusions, a vendor directory with category, area, style and budget-band filters, sample vendor profiles with a keyboard lightbox, and a couple brief that sends the shortlist as one WhatsApp inquiry without ever claiming a booking.

**Live preview:** https://vimverselab-cms.github.io/wedding-planner/

An [Astro](https://astro.build) theme for the Vimverse Lab CMS. Pages: `/`, `/inquiry`, `/policy`, `/vendor`, `/vendors`.

## What this theme does

A wedding planning and vendor discovery site for couples in Bangladesh in an editorial "A Day, Remembered" look: ivory paper panels, plum ink, antique-gold hairlines, a restrained floral sprig motif and Cormorant Garamond headlines over Jost body text. Couples explore planners and vendors (venues, photo & video, decor, catering, attire, makeup & mehendi, music), filter them by category, area served, style and budget band, save a shortlist and send **one organised inquiry** on WhatsApp. It is a static theme: there is no live availability, no vendor booking and no payment. Every vendor profile is **sample data** and is labelled as such.

| Page | Route | What it holds |
|---|---|---|
| Home | `/` | full-bleed celebration hero with an offset editorial panel and a compact "Start your brief" control (date, city/area, guests → `/inquiry`), facts strip, planning services with stages and a four-step milestone overview, seven vendor categories with counts, featured vendors (one per category, sample-labelled, with shortlist hearts), three planning packages with inclusions **and** exclusions, a planning timeline, editorial stories (sample), FAQ accordion and a contact card |
| Vendors | `/vendors?category=decor&style=garden&band=considered` | search, category chips with counts, area served, style chips ("any of"), budget band ("fits within"), sort, removable filter chips, result count, reset, a considered empty state with a hint, shortlist hearts and a sticky shortlist bar; filters stay in the address bar so a view can be shared |
| Vendor | `/vendor?id=nilgiri-garden` | sample-profile notice, category, areas served, style, sample work gallery with a keyboard lightbox (arrows, Esc, thumbnails, swipe), at-a-glance facts, package summary, sample starting price and budget-band meter, what is and is not included, questions to ask (with copy), add to shortlist, "Ask about this vendor" (carries the ID into the brief) and similar vendors; designed not-found state |
| Brief | `/inquiry?vendor=kaajol-frames` | names and contact, exact date or flexible window, city/area (+ neighbourhood), events, guest band, budget band, style, planning help, the shortlist with remove and an empty state, notes, an "inquiry only" confirmation; inline errors with an error summary, a live message preview, a local draft, a reference number and a WhatsApp hand-off screen |
| Policy | `/policy#inquiries` | privacy, inquiries & referrals, vendor-profile disclaimer, cancellation & communication, each linkable by hash with a scroll-synced table of contents |

## Customise

| Change | Where |
|---|---|
| Headlines, paragraphs, buttons and photos written on the pages | the CMS visual editor (stored in `content/data/*.json`) |
| Brand name, tagline, WhatsApp number, phone, email, address, hours, social links | `public/assets/js/config.js` |
| Budget bands (label, range, glyph, rank) | `config.js` → `budgetBands` |
| Guest bands, event types, flexible date windows | `config.js` → `guestBands`, `eventTypes`, `flexibleWindows` |
| Inquiry rules: days ahead, years ahead, shortlist size, notes length | `config.js` → `inquiry` |
| Inquiry reference prefix (`WP-…`) and storage keys (`wp.…`) | `config.js` → `refPrefix`, `storageKeys` |
| Vendors (name, category, areas, styles, budget band, starting price and unit, intro, package summary, includes, excludes, questions, images, featured) | `public/assets/js/data.js` → `vendors` |
| Vendor categories, service areas, styles | `data.js` → `categories`, `areas`, `styles` |
| Planning services, packages, package note, timeline, stories, FAQs | `data.js` → `services`, `packages`, `packageNote`, `timeline`, `stories`, `faqs` |
| Colours (light) | `content/globals/theme.json` in the CMS, or `:root` in `public/assets/css/style.css` |
| Colours (dark), fonts, radius, shadows | `html.dark` and the tokens at the top of `style.css`; Tailwind names in `public/assets/js/tailwind.config.js` |

### Add a vendor

Copy one object in `vendors`, give it a unique `id` (used in `/vendor?id=`), choose a `category` id, list `areas` and `style` by id, set `budgetBand` to the **lowest** band it usually fits and `from` to a starting price in taka with a short `unit`. Images are Unsplash photo ids (`photo-…`) with alt text; `Studio.photo(id, width)` builds the sized URL. Keep `sample: true` until the profile is real and verified; set `featured: true` to show it on the home page.

### Budget bands

A band describes the couple's **total** wedding budget across all events, not the vendor's own price. The directory's band filter shows vendors whose starting band fits within the band chosen (a "Celebrated" budget also shows "Intimate" and "Considered" vendors). Vendor cards show the band's glyph (৳ to ৳৳৳৳) and a sample starting price with its unit; the profile page shows a band meter.

## Shortlist and draft storage

- The shortlist is a list of vendor ids in `localStorage` under `wp.shortlist.v1` (up to 12). Hearts on cards, the profile buttons, the header count and the brief page all read and write it through `Studio.addToShortlist`, `removeFromShortlist` and `toggleShortlist`, which fire a `shortlist:change` event. Unknown ids are dropped automatically.
- The brief is saved as a draft (`wp.draft.v1`) as the couple types; the "inquiry only" tick is never restored. **Start over** clears the draft and keeps the shortlist.
- The last 10 inquiry references are kept on the device (`wp.inquiries.v1`); the theme choice is `wp.theme.v1`.

## How the WhatsApp inquiry works

1. The couple fills the brief. The live preview shows exactly what will be sent.
2. **Send inquiry on WhatsApp** validates the fields (name, Bangladeshi mobile, optional email, date at least 14 days ahead or a flexible window, area, at least one event, guest band, budget band and the inquiry-only tick), creates a reference such as `WP-261223-K7Q2` and opens `https://wa.me/<whatsappNumber>?text=…`.
3. The message follows this shape, skipping any blank part and shortening notes:

```text
💍 WEDDING PLANNING INQUIRY — Ref: WP-261223-K7Q2
👫 Couple: Nusrat & Arif · 📞 01712345678
📍 City/area: Dhaka North — Banani · 🗓️ Date: Fri 12 Feb 2027
🎉 Events: Gaye Holud, Akd / Nikah, Reception / Bou-bhat · 👥 Guests: 250–500
💰 Budget band: Considered (৳6–15 lakh) · ✨ Style: Garden & outdoor, Documentary
🤝 Shortlist: Nilgiri Garden Pavilion (Venue), Kaajol Frames (Photo & video)
📝 Notes: Planning help: Partial planning. Separate seating for elderly guests.
```

4. Nothing is sent until the couple presses send in WhatsApp. The hand-off screen shows the reference and the message with **Open WhatsApp again**, **Copy message** and **Edit this brief**, and says plainly that it is an inquiry, not a booking.

## Honesty rules built in

- Every vendor profile, price and gallery is labelled as sample content; there are no ratings, reviews, calendars or "available" badges.
- Lead times are shown as guidance, never as availability.
- Packages list exclusions as clearly as inclusions, and the package note says no vendor, date or price is guaranteed.
- Image credits are in `CREDITS.md`; the policy page explains referral fees and the vendor-profile disclaimer.

## Sell this theme

- Set the brand, contact details, WhatsApp number and bands in `config.js`.
- Replace the sample vendors and photos with real, consenting vendors, then set `sample: false` and remove the sample notices in the CMS.
- Rewrite the services, packages, policy texts and cancellation table for your studio.
- Send a test inquiry from a phone with and without a shortlist, and with a flexible date.
- Keep `CREDITS.md` with the theme.

## 1. Fork

Open https://github.com/vimverselab-cms/wedding-planner and press **Fork**, choosing your own account or organization.
A fork of a public repository is also public.

## 2. Install in the CMS with the GitHub App

1. Sign in to your CMS admin as the site admin.
2. Open **Setup** and press **Connect GitHub**.
3. Install the CMS GitHub App on the account that holds your fork, and give it access to that repository.
4. Choose **Choose existing**, pick the fork and finish the wizard. The CMS detects the theme by
   `cms.config.json` and `src/cms/`, so it installs nothing over your files.
5. At the deploy step choose **hosting platform deploys it**.
   Leave **Run the CMS checks on GitHub Actions** off. This theme uses pnpm, and the workflows the CMS writes
   (CI, SSH, FTP) use npm. For your own server, use the files in `workflows/` of this repository instead.

One CMS admin manages one site, and one repository can belong to only one site.

## 3. Deploy

### GitHub Pages (already set up)

The workflow `.github/workflows/pages.yml` publishes the site on every push to `main`. In your fork open
**Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**, then run the workflow once from the
**Actions** tab. The address is `https://<your-account>.github.io/<repository>/`. If you add a custom domain under
**Settings → Pages**, the next run builds for the domain automatically.

### Vercel

1. At https://vercel.com/new import your fork. Vercel detects Astro (install `pnpm install`, build `pnpm build`, output `dist`).
2. Set the Node.js version to 22.
3. Add these environment variables, then deploy (no base path is needed):

| Variable | Value |
|---|---|
| `PUBLIC_SITE_URL` | your address, for example `https://www.example.com` |
| `PUBLIC_CMS_ADMIN_ORIGINS` | optional. The CMS admin addresses allowed to edit visually. Not set, `https://8000.syedamirali.me` and `https://cms.vimverselab.com` are allowed. Set your own list to replace them, or `none` to allow no admin |

## 4. Custom domain

1. In the Vercel project open **Settings → Domains** and add your domain.
2. At your DNS provider create the records Vercel shows (usually an `A` record for the root domain and a
   `CNAME` for `www`). Vercel issues the HTTPS certificate when they resolve.
3. In the CMS open **Settings → Live address** and enter the same address. Redeploy if you changed
   `PUBLIC_SITE_URL`.

### Which CMS admins may edit the site

The visual editor only answers a CMS admin whose address is on a list. By default that list is
`https://8000.syedamirali.me` and `https://cms.vimverselab.com`. Change it with the variable
`PUBLIC_CMS_ADMIN_ORIGINS` (comma-separated, replaces the defaults) or switch it off with `none`:

- GitHub Pages: repository **Settings → Secrets and variables → Actions → Variables**, name `CMS_ADMIN_ORIGINS`.
- Vercel: **Settings → Environment Variables**, name `PUBLIC_CMS_ADMIN_ORIGINS`.
- Locally: `.env`, see `.env.example`.

## Edit the content

| What | Where |
|---|---|
| Page texts, links, images | visual editor, stored in `content/data/` |
| Page titles and descriptions | `content/seo/` |
| Colours | `content/globals/theme.json` |
| Vendors, categories, areas, styles, planning services, packages, timeline, stories, FAQs, budget and guest bands, event types and the WhatsApp number | `public/assets/js/config.js` and `public/assets/js/data.js` (not editable in the CMS) |

All businesses, people and organisations shown are fictional samples. Before going live, replace the sample names,
phone and WhatsApp numbers, addresses, prices and photos.
The photos load from free stock libraries; each one is listed in [CREDITS.md](CREDITS.md).

## Licence

The theme is released under the [MIT licence](LICENSE). Third-party images, fonts, icons and libraries are not
covered by it and keep their own licences.

## Develop

Needs Node.js 22.12 or newer and [pnpm](https://pnpm.io) 10.

```bash
pnpm install
pnpm dev
pnpm cms:check && pnpm build
```

Rules for developers and coding agents are in [AGENTS.md](AGENTS.md), and how the site works with the CMS in [CMS.md](CMS.md).
