# Banquetwala

India's banquet hall marketplace — buy, sell, lease or partner in banquet halls,
marriage halls, lawns and wedding venues, plus a one-stop marketplace for halls:
customers, staff, vendors and supplies. Tagline: *Banquet ka pura bazaar, ek hi jagah.*

## Why this exists

General business-sale platforms (SMERGERS, IndiaBizForSale) list banquet halls as
one category among hundreds, and venue-booking sites (WedMeGood, VenueMonk,
VenueLook) only bring customers. There is no banquet-hall-focused sale/purchase
platform in India. Deals are in crores and mostly happen by word of mouth, and
sellers need confidentiality (staff/competitors must not find out).

## Business model

- **Sale / lease / partnership deals (main money):** success fee agreed in
  writing upfront, typically 1–2% of deal value, paid only on closing.
  Confidential listings, verified buyers, seller approves every introduction.
- **Membership:** halls ₹999/month (Member) / ₹1,999/month (Pro);
  vendors/sellers ₹499/month, Pro ₹999/month. Customers and staff free.
  Founding halls: first 3 months free.
- **Commission:** customer bookings 5% (3% for Pro), vendor orders 5%,
  staff placement per function, equipment sales small commission.

## Site (v22, LIVE at https://banquetwala.online, multi-page, no build step)

Static HTML/CSS/JS, system fonts only, no external requests, relative links —
works on GitHub Pages and Hostinger as-is.

| File | What it does |
|---|---|
| `index.html` | Home: hero, 4 deal types, how it works (seller + buyer), sample listings with type/city filters, marketplace layers, pricing summary, enquiry form, FAQ |
| `sell.html` | Confidential sale/lease/partner guide, process, documents & licences checklist, what moves price up |
| `buy.html` | Buyer/operator/investor process + due-diligence checklist (money, property/lease, licences, operations) |
| `valuation.html` | Indicative calculator: revenue, margin, owned/leased, lease years, capacity, city type → value range, per-guest value, 1–2% fee estimate; what moves value |
| `membership.html` | Plans + comparison table (Hall Member ₹999 / Pro ₹1,999 / Vendor ₹499 / Vendor Pro ₹999) + illustrative one-extra-booking-covers-membership ROI maths + commission table |
| `owner-dashboard.html` | Owner dashboard DEMO (sample data labelled everywhere): sample enquiries, empty dates, membership status mock UI showing what membership gives; no real numbers presented as actuals |
| `explore-ahmedabad.html` / `-surat` / `-indore` / `-bhopal` / `-patna` / `-kochi` / `-coimbatore` / `-nagpur.html` | v10 city explore landings (4 cards each) deep-linking to explore.html?city=… |
| `explore-chandigarh.html` / `-ludhiana` / `-kanpur` / `-vadodara` / `-rajkot` / `-visakhapatnam` / `-thiruvananthapuram` / `-guwahati.html` | v11 Tier-2 city explore landings (4 cards each) deep-linking to explore.html?city=… |
| `gst-on-banquet-hall-billing.html` | GST general guide: composite supply, advances, tax invoices; verify with CA (Article JSON-LD) |
| `fssai-food-licence-checklist-banquet-hall.html` | FSSAI licence type, documents, kitchen discipline, outside caterers (Article JSON-LD) |
| `how-to-hire-function-staff-banquet-hall.html` | Roles/ratios, agency vs direct, briefing, pay discipline (Article JSON-LD) |
| `how-to-increase-banquet-hall-bookings.html` | Empty dates, enquiry conversion, pricing, partnerships, reputation (Article JSON-LD) |
| `corporate-events-guide-for-banquet-halls.html` | Corporate formats, AV/power, GST invoicing, payment terms, repeat bookings (Article JSON-LD) |
| `hindi-sell.html` / `hindi-book.html` | Hinglish (Roman) owner sell/lease page and customer booking guide |
| `explore-dehradun.html` / `-meerut` / `-agra` / `-varanasi` / `-ranchi` / `-bhubaneswar` / `-mysuru` / `-madurai.html` | v12 city explore landings (4 cards each) deep-linking to explore.html?city=… |
| `wedding-muhurat-dates-2027.html` | 96 Hindu wedding muhurat dates 2027 month-wise (Drik Panchang, New Delhi) + regional/couple variation disclaimers |
| `guest-count-estimator.html` | Invitations × people per invitation × turnout → expected attendance, buffer, likely range |
| `menu-planner-checklist.html` | Tick menu sections + guests/budget/preference → copy-ready menu brief |
| `free-valuation-report.html` | Owner lead magnet: free confidential indicative valuation report request form → copy-ready message |
| `buyer-alerts.html` | Buyer lead magnet: alert signup (city/capacity/budget/frequency) → copy-ready message |
| `explore-jodhpur.html` / `-udaipur` / `-amritsar` / `-jalandhar` / `-prayagraj` / `-gwalior` / `-raipur` / `-jabalpur` / `-goa.html` | v13 city explore landings (4 cards each) deep-linking to explore.html?city=… |
| `hindi-tools.html` | Hinglish (Roman) explainer for cost calculator, muhurat, guest estimator, menu planner, checklist |
| `wedding-checklist-timeline.html` | Interactive 12-months-to-wedding-day checklist; progress saved on device (localStorage), copy-ready status |
| `vendor-join.html` / `staff-join.html` | Dedicated joining pages: vendor ₹499/₹999 + 5% routed commission explained; staff free, halls pay per-function placement; intake forms |
| `banquet-hall-vs-hotel-vs-lawn-vs-farmhouse.html` | Venue-type comparison guide (Article JSON-LD) |
| `destination-wedding-venues-india.html` | Udaipur/Jaipur/Goa destination guide: venue types, logistics, permissions (Article JSON-LD) |
| `search.html` + `search-index.js` | On-device site search over pages, guides, 282 venues, 131 services, 65 market listings (641 entries); ?q= deep link |
| `owner-pl-tracker.html` | Owner monthly P&L tracker: editable revenue/cost lines, operating profit, margin, revenue per function/guest, copy-ready summary; localStorage only |
| `explore-chennai.html` / `-jaipur` / `-kolkata` / `-lucknow` / `-greater-noida.html` | v18 city explore landings from listed cards, deep-linking to explore.html?city=… |
| `sangeet-planning-guide.html` / `reception-planning-guide.html` / `wedding-day-emergency-kit.html` / `vendor-payment-schedule-guide.html` | v18 wedding guides (Article+FAQ JSON-LD) |
| `budget-tracker.html` | Wedding/function budget tracker: total budget, categories, estimated vs actual, remaining, add/remove rows, copy-ready summary; localStorage only, nothing sent |
| `banquet-hall-insurance-guide.html` / `banquet-hall-fire-safety-checklist.html` / `banquet-hall-parking-valet-planning.html` / `dj-sound-permissions-banquet-hall.html` | v16 owner guides: insurance covers/gaps, fire safety + NOC, parking/valet flow, DJ/noise/music permissions (Article+FAQ JSON-LD, verify-locally disclaimers) |
| `hindi-membership.html` | Hinglish (Roman) membership explainer: Hall ₹999/₹1,999, Vendor ₹499/₹999, staff/customer free, commission + founding offer |
| `faq.html` | Full FAQ (with FAQPage JSON-LD) |
| `privacy.html` / `terms.html` | Plain-language privacy (form runs in-browser, nothing uploaded) and terms (fees in writing, no guarantees, verify title/licences) |
| `guides.html` | Guides + city + tools index |
| `how-to-sell-a-banquet-hall.html` | Confidential sale guide: pricing, documents, verified buyers, mistakes (Article JSON-LD) |
| `banquet-hall-valuation-guide.html` | EBITDA multiple, lease years, licences, illustrative worked example (₹1.5 Cr rev, 25% → ₹1.50–2.25 Cr) |
| `buy-vs-lease-banquet-hall.html` | Buy vs lease comparison + illustrative worked numbers |
| `banquet-halls-for-sale-delhi-ncr.html` / `-mumbai.html` / `-bengaluru.html` / `-pune.html` / `-hyderabad.html` / `-chennai.html` / `-kolkata.html` / `-jaipur.html` / `-lucknow.html` | City SEO pages (9 cities): market-specific checks, confidential process, no inventory counts or fake listings |
| `partner.html` | Partner/invest entry: sleeping, operating, revenue-share, lease-to-own, minority equity, management contract; risks, verification, no return promises; register-interest form → copy-ready message |
| `founding-members.html` | Founding offer: first 30 halls, 3 months free then ₹999/month locked first year; honest limited-launch framing, no fake scarcity counts/dates; apply form → copy-ready message |
| `how-banquetwala-works.html` | Trust & process: written mandate, confidentiality/NDA concept, buyer verification, discreet visits, negotiation/documentation support, success fee in writing, no-deal-no-fee; what Banquetwala does NOT do (no title/price/return guarantee) |
| `list-your-hall.html` | Seller intake form (deal, city, capacity, owned/leased, lease left, licences, revenue/price range, timeline, confidentiality) → copy-ready message, required-field validation |
| `buyer-requirement.html` | Buyer requirement form (budget, city, capacity, buy/lease/partner, timeline, funds readiness) → copy-ready message, validation |
| `roi.html` | ROI / lease-vs-buy calculator: price, annual profit, rent, years, escalation, resale → payback, simple ROI, total rent, buy-vs-lease difference |
| `listings.html` | Sample listings page: 9 labelled samples, JS filters by deal type/city/capacity/budget, detail modal with sample disclaimer + buyer CTA |
| `staff.html` | Staff marketplace (launching soon, register interest): categories, booking/replacement-support model, copy-ready form |
| `vendors.html` | Vendor marketplace (launching soon): categories, verification/reviews model, ₹499/₹999 plans, register form |
| `equipment.html` | Used equipment/assets buy-sell: categories, confidential enquiry process, list/buy form |
| `licences-required-for-banquet-hall.html` | General licences guide (fire NOC, FSSAI, trade, excise, music, pollution) with verify-locally disclaimer |
| `banquet-hall-lease-agreement-checklist.html` | Lease checklist: term, escalation, deposit, licence consent, exit/renewal |
| `how-to-price-banquet-hall-for-sale.html` | Pricing guide: property vs business, EBITDA multiple, asking-range discipline |
| `book-a-hall.html` | Customers layer: families/corporates booking enquiry (city, date, guests, budget per plate/total, event type, food preference) → copy-ready message; empty-date deals explained honestly, no fake availability/deals |
| `hindi.html` | Full Hinglish/Hindi (Roman script) landing page for hall owners: sell/lease/buy/partner/equipment, process, staff/vendors/customers, membership + founding offer, FAQ; linked from nav/footer/home |
| `wedding-season-planning-for-hall-owners.html` | Owner guide: empty dates, weekday corporate events, pricing discipline, staffing/licences, cash-flow basics; auspicious dates vary by year/community (Article JSON-LD) |
| `market-listings.html` | Market watch: 65 factual summary cards (63 individual + 2 category; v22 +6 Dehradun/Darbhanga/Rajkot/Anand/Agra/Chandauli) of banquet halls publicly listed on SMERGERS/IndiaBizForSale/99acres/Makaan24/Instagram, checked 2 Jan 2027, with source links and city/type/budget filters. Facts only — no copied descriptions/photos/contact numbers; clearly third-party, not Banquetwala mandates; sample listings kept separate |
| `explore.html` | Customer venue explorer: 282 factual venue cards across 65 cities (v14 Delhi NCR depth + budget top cities; v15 +14 verified budget venues Mumbai/Bengaluru/Hyderabad/Pune) (mostly WedMeGood/Shaadiwaale) with capacity, indicative price/plate, rooms, source links; filters, search, sort, shortlist/compare; Enquire prefills book-a-hall. Discovery only — no copied photos/descriptions/reviews/phones |
| `services.html` | Services directory: 131 factual cards (v22 +6 valet/security Mumbai/Bengaluru/Hyderabad/Jaipur/Pune/Chennai) — caterers, decor/planners, photography/film, staff agencies, used equipment/supplies, makeup, mehendi, DJs, tent/furniture rental, valet/parking, plus v10 dhol & band, bartenders, live counters/chaat, LED & sound rental, generator/power rental, cleaning and v12 wedding cars, ghodi/baggi, fireworks/cold pyro, paan, hookah (legal-restriction notes on cards), kids entertainment, pandit, astrology/muhurat (3 each) — indicative prices, source links, category/city/budget filters + search, ?cat= deep links; Enquire prefills form. List your service" CTA (vendors ₹499/₹999, staff free) |
| `cost-calculator.html` | Wedding/function cost calculator: guests, price/plate, decor, photo, DJ, makeup, mehendi, misc, GST toggle → itemised estimate, per-guest cost, budget band; illustrative presets; copy-ready summary |
| `explore-delhi-ncr.html` / `-mumbai.html` / `-bengaluru.html` / `-hyderabad.html` | City explore landing pages (SEO intro + listed-card range) deep-linking to `explore.html?city=…` (comma list supported for Delhi NCR) — single source of truth stays on explore.html |
| `empty-date-offers.html` | Owner tool: submit off-peak empty-date offers (dates, capacity, offer price, minimum guests, confidentiality) → copy-ready message |
| `price-per-plate-benchmarks.html` | Min/median/max starting price per plate by city computed from the 263 priced Explore cards checked 2 Jan 2027 — summary of listed cards, not market statistics |
| `questions-to-ask-before-booking-banquet-hall.html` | Booking checklist guide: inclusions, taxes, minimum guests, timings, advance/cancellation (Article JSON-LD) |
| `banquet-hall-advance-payment-safety.html` | Advance safety guide: written confirmation, receipts, staged payments, red flags (Article JSON-LD) |
| `manifest.webmanifest`, `icon.svg` | PWA basics: manifest (standalone, maroon theme) + SVG icon; theme-color meta on every page; consistent inline SVG favicon. v20: versioned service worker (`sw.js`, CACHE_VERSION v22) + `offline.html`; HTML network-first, static cache-first. Bump CACHE_VERSION in sw.js on every release that changes css/js/index/icons |
| `.htaccess` | Hostinger/Apache: HTTPS + non-www redirect, gzip, asset cache, custom 404, security headers incl. HSTS enabled v20 after SSL verified live (escape hatch noted in file) |
| `404.html`, `sitemap.xml`, `robots.txt` | Branded 404; sitemap lists all 163 indexable URLs; robots point at banquetwala.online |
| `styles.css`, `app.js` | Deep maroon + gold design, responsive mobile nav, listings/valuation/enquiry logic with element guards per page |

Sample listings are clearly labelled samples everywhere — not real halls/offers.
Real listings stay confidential; city pages claim no inventory counts. Guide
figures are labelled illustrative, not market statistics. Enquiry/intake forms
build copy-ready messages in the browser with required-field validation
(no backend yet, no contact details published yet).

v7: shortlist (localStorage) on Explore/Services with compare-up-to-3-venues table (city/capacity/price/rooms), one combined enquiry via book-a-hall ?shortlist=1, clear/remove, recently-viewed strip; discovery cards checked 2 Jan 2027, several source figures conflict internally (flagged on cards) and must be re-checked/refreshed periodically.
v6 polish: sticky mobile CTA bar (List your hall / Buyer requirement), card
hover/focus lift, dark footer, print stylesheet, reduced-motion respect,
44px+ tap targets, aria-invalid + aria-live form errors, `app.js` deferred.
Market listings are third-party public facts with source links (the only
external hrefs on that page, rel=noopener) — never present them as
Banquetwala inventory or mandates, and re-check/refresh or remove stale
cards rather than copying new listing content. Same rule for Explore venues
and Explore services discovery cards: facts + source link only, prices
indicative/starting, booking confirmed only after venue/provider
confirmation; member inventory replaces discovery cards over time.


## v20 — LIVE + homepage redesign + post-launch hardening

Site is **live at https://banquetwala.online** (Hostinger auto-deploy from
`main`; v19 commit 443104f verified live: canonical .online, www/http 301
to apex, branded 404). CONFIG still empty — forms copy-only until a public
WhatsApp/email is supplied.

- **White redesign + canvas hero (Mitesh: "keep the background as white
  and use canvas to redesign"):** site-wide white background — dark hero/
  footer/section/table-header backgrounds removed, brand maroon/gold kept
  for text, buttons and borders only, cards white with light border/shadow,
  theme-color/manifest white. Homepage hero has a decorative HTML5 canvas
  (banquet arches + marigold garland/petals in brand colours on white,
  aria-hidden, pointer-events none, absolute-fill so no layout shift,
  static frame under prefers-reduced-motion, pauses off-screen/hidden,
  hero fully usable with JS off). Contrast on white verified: ink 18.1:1,
  maroon 17.8:1, gold-dark 6.3:1, muted 8.3:1 (all AA); gold border
  token darkened to #9a7200 (4.4:1).
- **Homepage redesign (Mitesh feedback: "too clustered, show everything
  not only sell and purchase"):** Before — sell/lease hero, 13 dense
  sections (audience router, 4 deal types, how-it-works, Hindi block,
  sample listings grid, marketplace layers, pricing, guides/cities,
  partners/trust, enquiry form, owner FAQ, function CTA), 17-link nav.
  After — full-marketplace hero ("Banquet ka pura bazaar, ek hi jagah —
  chalao, khareedo, becho"), site search box, live counts, 8 category
  tiles (Explore & book 258 venues · Services 119 · Buy/Sell/Lease 53 ·
  Staff · Vendors · Equipment · Empty-date offers · Membership), then
  clean sections: featured venues (6 real listed cards), popular service
  chips, buy/sell/lease strip, free tools, city chips, how-it-works (3
  cards), membership in short, 3 FAQs. Sample listings and dense guide
  lists reduced to links. Title/meta now lead with book/run/buy/sell
  (sale keywords secondary). Sticky nav simplified site-wide to Explore,
  Services, Buy/Sell/Lease, Staff, Membership, Search (+ List your hall).
  Larger type, tile/card shadows, mobile 2-column tiles.
- **HSTS enabled** in `.htaccess` (max-age=31536000; includeSubDomains,
  no preload) after SSL verified live; escape hatch documented in file.
  `sw.js` served no-cache so version bumps land fast.
- **Service worker:** `sw.js` versioned cache (CACHE_VERSION `v20`),
  precaches home/offline/css/js/icon/manifest, HTML network-first with
  cached-page then `offline.html` fallback, static cache-first,
  cross-origin untouched. Registered in `app.js` guarded to
  https/localhost. **Bump CACHE_VERSION on every release that changes
  styles.css / app.js / search-index.js / icons.**
- **SVG share image:** `og-image.svg` 1200×630 (maroon/gold) is the
  og:image and manifest icon site-wide (`image/svg+xml`). A PNG version
  was removed because the GitHub push tool is UTF-8 text only and cannot
  push binary files.
- **Venues +12 (258 total, 57 cities):** Aligarh, Mathura,
  Muzaffarnagar, Saharanpur × 3 budget discovery cards + 4 city
  landings; all 12 with stated per-plate rates (₹200–₹600), conflicts
  flagged (Mukund Palace/Radiant Inn capacity-rooms, Silver Spoon and
  Green Park rate).
- **Market +6 (53 total):** Ghaziabad 50% stake ₹2.25 Cr, Amritsar
  marriage palace ₹4.50 Cr, Morinda ₹65 Cr, Jaipur hotel+hall ₹5 Cr,
  Gurugram 3-hall lease (₹25 lakh stated, terms to confirm), Lucknow
  Indira Nagar hotel+hall ₹6 Cr / lease ₹2.3 lakh/month. Ashok Vihar
  research duplicate excluded (already listed).
- **Guides:** `wedding-venue-contract-clauses.html` and
  `banquet-hall-advance-refund-disputes.html` (Article+FAQ JSON-LD),
  linked from guides index + footer site-wide.
- Regenerated ItemList JSON-LD (Explore 258 / Services 119 / Market 53),
  benchmarks (246 priced cards, 57 cities, Delhi NCR aggregate 34),
  search index 581, sitemap 151 (offline.html + 404 noindex/excluded).
- 164 files, 153 HTML pages (151 indexable + 404 + offline).

### Search Console / Bing verification (owner steps, no codes in repo)

No verification codes are committed — do not invent or paste placeholder
codes into pages. When ready:
1. **Google Search Console** (search.google.com/search-console): add
   Domain property `banquetwala.online`, verify with the DNS TXT record
   Google gives you (hPanel → Domains → DNS), then Sitemaps → submit
   `https://banquetwala.online/sitemap.xml`. Request indexing for home,
   Explore, Services, Market listings. (Alternative: URL-prefix property
   + HTML file upload — commit that exact file only, then keep it.)
2. **Bing Webmaster Tools** (bing.com/webmasters): import from Search
   Console, or verify via DNS CNAME/TXT / XML file the same way, submit
   the same sitemap.
3. After verification, check Coverage/Pages for the 151 sitemap URLs and
   fix any canonical/redirect warnings against `.htaccess` behaviour.


## v19 — domain switch to banquetwala.online + owner calculator + Haryana depth

- **Domain decision:** Mitesh is buying **banquetwala.online** (spelling
  verified, available on Hostinger). Canonical domain switched site-wide
  from the earlier `.in` placeholder to `https://banquetwala.online`:
  canonicals, og:url/og:image, JSON-LD, sitemap, robots.txt, README
  launch checklist, and `.htaccess` now 301-redirects every other host
  (www/http/any parked domain) to `https://banquetwala.online` with the
  proxy-safe HTTPS guard. Grep-verified: no `banquetwala.in` remains
  anywhere in the repo. Manifest uses relative URLs, no change needed.
- **Owner tool:** `owner-revenue-calculator.html` — functions/month,
  bookable slots, average guests, price/plate, other income (per function
  and monthly), variable-cost % and fixed costs → revenue per function,
  monthly/annual revenue, occupancy, contribution, surplus and break-even
  functions/month; copy-ready summary; illustrative, run peak/lean months
  separately.
- **Occasion guides (5):** ring ceremony/engagement, anniversary
  (25th/50th), baby shower/god bharai, retirement/farewell, kitty party
  (Article+FAQ JSON-LD), linked from guides index + footer site-wide.
- **Haryana venue depth:** Palwal +2 and Rewari +2 (now 3 cards each),
  Karnal/Panipat/Hisar/Rohtak 3 each — 16 new discovery cards
  (246 venues, 53 cities), source-linked, price/capacity/room conflicts
  flagged on cards, rental-only and conflict-priced cards price-on-request.
  Six new city landings (`explore-palwal/rewari/karnal/panipat/hisar/
  rohtak.html`) deep-linking to `explore.html?city=…`.
- **Services +6:** invitation/card printers (Parekh Cards, Quapri,
  WebMistri Invites) and return gifts (AA Gifts, GrassCrafts, House of
  Falguni) with new filter chips and Chennai/Kolkata city options;
  119 service cards. Unit/headline price conflicts flagged on cards.
- **Hindi:** `hindi-guides.html` index linking all Hindi pages.
- Regenerated ItemList JSON-LD (Explore 246 / Services 119 / Market 47),
  benchmarks (234 priced cards, 53 cities, Delhi NCR aggregate 34 incl.
  Palwal/Rewari), search index 557, sitemap 145.
- 156 files, 146 HTML pages (145 indexable + 404).

## v18 — city landings complete + listing URLs + batch render everywhere

- **City landings:** Chennai, Jaipur, Kolkata, Lucknow and Greater Noida
  explore landings created from their listed cards (counts + price ranges
  computed from explore.html). Every city with ≥4 cards now has a landing,
  except Delhi and Noida, which are covered by `explore-delhi-ncr.html`
  (with Gurugram, 3 cards); Palwal/Rewari (1 card each) have no landing.
- **Listing-level source URLs:** the 6 WedMeGood Delhi-NCR venues that
  pointed at a generic category page now link to exact listings
  (Jubilee Banquets, Saffron by City Stay, Royale Palace by Khanak,
  Le Luxe Banquet & Farm on WedMeGood; Moon Cloud on VenueLook and
  The Acura BMK on VenueMonk, where no WedMeGood listing page surfaced —
  source name and card facts updated to match those listings: Royale
  ₹2,200+/2 rooms, Moon Cloud ₹1,499/₹1,599, Acura ₹900/₹1,400,
  50–120 guests/89 rooms). SMERGERS generic links replaced with exact
  listings: Hyderabad private theatre (asking updated ₹2.5 Cr → ₹2 Cr as
  currently listed), Sahakar Nagar Bengaluru, Wardha stake, plus Haridwar
  3-hall rent. Card hrefs and ItemList JSON-LD updated; benchmarks
  regenerated for the three price changes.
- **Batch rendering:** Services (113) and Market (47) now show 36 cards at
  a time with "Show more" and "Showing X of Y" counts, like Explore;
  filters/search/chips reset the batch. All cards remain in HTML for
  SEO/no-JS.
- **Guides:** sangeet planning, reception planning, wedding-day emergency
  kit, vendor payment schedule (Article+FAQ JSON-LD), linked from guides
  index + footer site-wide.
- **Owner tool:** `owner-pl-tracker.html` — monthly revenue/cost lines
  (add/remove), operating profit, margin, revenue per function/guest,
  copy-ready summary, localStorage only (`banquetwalaOwnerPL`).
- 143 files, 133 HTML pages (132 indexable + 404), search index 522,
  sitemap 132. Cards unchanged: 230 venues / 113 services / 47 market.

## v17 — quality round: link/data/SEO audits + batch render + 3 guides

- **External source-link audit:** 390 card source links (367 unique) checked
  2 Jan 2027 — 154 OK (200), 200 bot-blocked (403/429, mostly WedMeGood/
  WeddingWire; existence unverifiable by curl), 10 timeouts (OLX/JustDial),
  3 Facebook 400 login-wall, **0 dead (404/410/DNS)**, 3 trivial redirects
  (hrefs made canonical). SMERGERS all 24 returned 200. Bot-blocked listings
  still need periodic manual/browser re-checks; a removed listing there is
  indistinguishable from a live one by status code alone.
- **Data consistency fixes:** explore type filter gained "Venue / resort"
  (35 cards were unreachable by type); market city filter gained Dharuhera,
  Gurugram, Mumbai (5 cards); 3 rental-only venues `data-price="0"` → `""`
  (were passing every budget filter / sorting cheapest); Moga + Gorakhpur
  lease `data-budget` annualised (1→12, 8→96 lakh, matching other leases);
  services Gurgaon → Gurugram (6 cards + filter); per-sq-ft cleaning cards
  excluded from budget filter; Omnia by Tivoli enquire links disambiguated
  by city; Delhi-NCR deep-link duplicate cities removed; 8 service chips
  gained initial `aria-pressed`; 404 `noindex`; footer added to 6 pages that
  lacked it (pitch print page excluded by design).
- **SEO meta:** all titles ≤65 chars and descriptions ≤170 (was 34 / 30
  over), faq/privacy/terms titles expanded, og:title/og:description synced,
  search-index page entries refreshed from meta.
- **Performance:** Explore batch-renders 36 venues at a time with "Show more"
  (all 230 cards remain in HTML for SEO/no-JS; filters/search/sort/deep
  links reset the batch; count reads "Showing X of Y"). explore.html is
  ~294 KB raw / ~39 KB gzip; DOM-stub harness covers batch/filter/sort/
  deep-link/no-results. Print shows the currently shown batch.
- **Guides:** wedding photography shot list, baraat planning (route/DJ/
  permissions/safety), haldi & mehendi home vs hall — linked from guides
  index + footer site-wide.
- 133 files, 123 HTML pages (122 indexable + 404), search index 512,
  sitemap 122. Known remaining: generic category-page source URLs on
  6 WedMeGood Delhi-NCR venues + 3 SMERGERS market cards (listing-level
  URLs to find on next refresh); no city landings yet for Chennai/Jaipur/
  Kolkata/Lucknow.

## v16 — budget tracker + metro depth + safety guides + Hindi membership

- New `budget-tracker.html`: total budget + editable categories, estimated vs
  actual, remaining/over-budget state, add/remove rows, reset, copy-ready
  summary; saved only in browser localStorage (illustrative defaults).
- Market listings 37 → **47** (+10 Delhi NCR/Mumbai/Bengaluru: Faridabad ₹30L
  sale, Gurugram lease ₹16.5L/month + ₹75 Cr hotel, Pushpanjali Farms Delhi
  ₹250 Cr, Dharuhera ₹125 Cr, Mira Road 30% stake ₹6 Cr, Govandi ₹25 Cr
  (area conflict flagged), RR Nagar Bengaluru ₹110 Cr (loan flagged),
  Bengaluru ₹25 Cr / ₹100 Cr). Distressed/auction/location-conflict finds
  excluded. Facts + exact source links, checked 2 Jan 2027.
- Services 104 → **113** (+9: Mumbai/Bengaluru/Hyderabad caterers + staff
  agencies; Hyderabad city filter added; conflicts flagged on cards).
- Guides: insurance, fire safety, parking/valet, DJ/sound permissions.
  Hindi membership page (Hinglish Roman).
- Regenerated ItemList JSON-LD (Explore 230 / Services 113 / Market 47),
  search index (509 entries), sitemap (119 URLs); benchmarks verified
  unchanged (220 priced venue cards; 7 price-on-request + 3 zero-price excluded).
- 130 files, 120 HTML pages (119 indexable + 404). Footer/guide links added.

## v13 — large-city coverage complete + joining pages + Hindi tools

- Venues 152 → **188** (+36): Jodhpur, Udaipur, Amritsar, Jalandhar,
  Prayagraj, Gwalior, Raipur, Jabalpur, Goa × 4, each with a city landing.
  **City coverage is now complete for large Indian cities** — 47 cities:
  Delhi, Noida, Gurugram, Greater Noida, Palwal, Rewari, Mumbai, Bengaluru,
  Hyderabad, Pune, Chennai, Kolkata, Jaipur, Lucknow, Ahmedabad, Surat,
  Indore, Bhopal, Patna, Kochi, Coimbatore, Nagpur, Chandigarh, Ludhiana,
  Kanpur, Vadodara, Rajkot, Visakhapatnam, Thiruvananthapuram, Guwahati,
  Dehradun, Meerut, Agra, Varanasi, Ranchi, Bhubaneswar, Mysuru, Madurai,
  Jodhpur, Udaipur, Amritsar, Jalandhar, Prayagraj, Gwalior, Raipur,
  Jabalpur, Goa. Further city additions are diminishing returns; refresh
  existing cards monthly instead.
- New: `hindi-tools.html`, `wedding-checklist-timeline.html` (interactive,
  localStorage progress + copy), `vendor-join.html`, `staff-join.html`,
  `banquet-hall-vs-hotel-vs-lawn-vs-farmhouse.html`,
  `destination-wedding-venues-india.html`.
- Regenerated: benchmarks (180 priced cards, 47 cities), Explore ItemList
  JSON-LD (188), search index (419 entries), sitemap (102 URLs).
  112 files, 103 HTML pages.
- Honest status: static-site surface is essentially complete. What remains
  needs Mitesh (Hostinger/domain, public WhatsApp/email, real member
  inventory via chacha, legal entity/mandate, trademark when unparked) or
  time (monthly discovery-card refresh, photos with owner permission,
  analytics/Search Console/OG image/service worker after go-live).

## v10 — exhaustive discovery expansion + owner dashboard demo

- Market listings 11 → 29 cards (+18: Tirupati convention centre ₹11 Cr,
  Hyderabad wedding-resort investment ₹2 Cr, Keesara venue, Chennai
  Arumbakkam, Bengaluru Sahakar Nagar/Carmelaram/KR Puram, Wardha stake,
  Haridwar rent, Kolkata Tangra/Nayabad, Chennai Egmore) — facts only,
  exact source URLs, checked 2 Jan 2027.
- Explore venues 56 → 88 (+32: Ahmedabad, Surat, Indore, Bhopal, Patna,
  Kochi, Coimbatore, Nagpur × 4) + 8 new city explore landings.
- Services 50 → 68 (+18: dhol & band, bartenders, live counters/chaat,
  LED & sound rental, generator/power rental, cleaning × 3).
- Owner dashboard demo page (sample-labelled), membership comparison
  table + illustrative ROI, home audience router, FAQ 7 → 11.
- Benchmarks recomputed from 84 priced cards; ItemList/FAQ JSON-LD
  regenerated from actual cards/questions; sitemap 58 indexable URLs;
  67 files / 59 HTML pages total. Built locally; parent pushes incl.
  `.htaccess`.

## v9 — calculator, venue details, city landings, owner tools

- Function cost calculator + booking guides (above).
- Venue detail modal on Explore: all known card facts, source link,
  shortlist toggle (syncs with shortlist box), enquire prefill, similar
  venues (same city or within ₹500/plate); unknown amenities/rooms/
  availability shown as "confirm with venue" — nothing invented.
- City explore landings deep-link into Explore filters (`?city=` single
  or comma list); no duplicate card data.
- Owner tools: empty-date offer form + price-per-plate benchmarks from
  listed cards only.


## v14 — depth round (Delhi NCR + budget top cities + pitch + OG + long-tail guides)

- Venues 188 → **216** (+28): Delhi NCR depth — Faridabad 3, Ghaziabad 3,
  Pitampura 2, Laxmi Nagar 1, Janakpuri 1, Noida 2; budget segment
  (mostly ≤₹1,500/plate as listed) Mumbai/Bengaluru/Hyderabad/Pune +4 each.
  New landings `explore-faridabad.html`, `explore-ghaziabad.html`,
  `explore-pune.html` (Pune landing was missing). Cities 47 → 49.
  Source conflicts flagged on cards as usual.
- `pitch.html` — printable one-page owner pitch (Hindi + English, founding
  offer, no contact printed). Owner WhatsApp templates remain README-only
  (internal section below) — never publish them on the site.
- `og-image.svg` (1200×630) replaces icon.svg as og:image site-wide,
  `summary_large_image` Twitter card, og:image dimensions/alt added;
  manifest icon purposes (any/maskable) declared.
- Long-tail guides: `banquet-hall-cost-for-50-100-200-500-guests.html`
  (median from 205 priced listed cards, labelled not market statistics),
  `small-wedding-hall-guide.html`, `birthday-party-hall-guide.html`,
  `corporate-offsite-party-guide.html` — each with FAQ section + FAQPage
  JSON-LD.
- Internal-linking audit: city landings were orphans (1 inbound link from
  guides). Footer now carries an "All explore cities" nav + new guide/pitch
  links on every page.
- Benchmarks regenerated (205 priced cards; ₹0/price-on-request excluded —
  fixes earlier ₹0 minimums), Explore ItemList 216, search index and
  sitemap regenerated.

## v15 — budget depth + NCR services + rechecks + negotiation/budget/renewal guides

- Venues 216 → **230** (+14 of 16 seeds verified with source URLs):
  Mumbai Shehnai Hall (Thane), Hiravati, Golden Leaf, Flag's;
  Bengaluru DRLS Palace, Mukhtar Manzil, MLR Convention Centre JP Nagar;
  Hyderabad Hotel Bhadra's Grand, Chiraan Fort Club, Eshwari;
  Pune Anantam, Balkrishna, Digambar, Occasions Lawns.
  Skipped: Basaveshwara (multiple Bengaluru venues share the name —
  ambiguous seed) and MBR (single unconfirmed aggregator listing).
  Source conflicts flagged on cards.
- Services 92 → **104** (+12 Delhi NCR depth): caterers +3
  (Noida/Gurgaon/Faridabad), decor/planners +3 (Noida/Gurgaon/Faridabad),
  photography +3 (Noida/Gurgaon/Faridabad), makeup +3
  (Noida/Ghaziabad/Faridabad). Two researched duplicates of existing
  cards (Patna Caterers, Makeup Vibes Chetali) replaced, not duplicated.
- Flagged-card rechecks (2 Jan 2027): Kang Resort ₹800 stale →
  ₹900/₹1,000 listed; Taj Fort Aguada capacity ~800 lawn, price still
  on request (aggregators ₹3,300–₹3,500); Aquatica 10,000 capacity
  typo corrected to 1,000 floating largest lawn; Jai Mahal listed
  ₹7,000 veg (older ₹2,700–₹3,500 stale); Faridabad/Gurgaon stake
  resolved to ₹2.5 crore for 20% with direct SMERGERS listing link;
  Unique Palace Hyderabad ₹300/₹400 confirmed still listed.
- Guides: `how-to-negotiate-banquet-hall-price.html`,
  `wedding-budget-split-guide.html` (illustrative shares, labelled),
  `banquet-hall-licence-renewal-checklist.html` (general guidance,
  state variation + not-legal-advice framing).
- Regenerated: benchmarks (220 priced cards, 49 cities + Delhi NCR
  aggregate), ItemList JSON-LD (Explore 230 / Services 104 / Market 37),
  search index (484 entries), sitemap (113 indexable URLs).

## Roadmap (next)

1. Real member inventory (halls/vendors/staff via chacha's network)
   replacing discovery cards; venue photos only with owner permission.
2. WhatsApp/email contact config filled + phone-tested enquiry flow.
3. Analytics decision (none / privacy-friendly / GA4) + privacy update.
4. Refresh discovery cards monthly (re-check prices/availability,
   remove stale cards); update benchmarks from refreshed cards.
5. Online payments/booking deposits only after legal entity, GST,
   written terms and refund policy exist.
6. Trademark search/filing when Mitesh lifts the park.

## v8 — launch readiness (site goes live before it is "finished")

Mitesh will purchase Hostinger and link GitHub; improvements keep deploying
continuously from `main` after launch. v8 adds:

- **Single contact config** — see below.
- **`.htaccess`** (Hostinger/Apache): HTTPS + non-www canonical redirect
  (`https://banquetwala.online`), gzip, 30-day cache for CSS/JS/SVG, HTML
  no-cache so edits show fast, custom 404, security headers
  (nosniff / Referrer-Policy / X-Frame-Options). HSTS line is present but
  commented out — enable it only after HTTPS is verified working.
  **Verify after deploy:** `http://banquetwala.online`, `http://www.…` and
  `https://www.…` all land on `https://banquetwala.online/` with no loop,
  a missing URL shows the branded 404, and pages/forms still work.
  (Locally only syntax/structure could be checked — no Apache here —
  so the live check above is the real test. If anything loops or 500s,
  delete/rename `.htaccess` in hPanel File Manager; the site works
  without it, just without redirects/caching.)
- **SEO:** ItemList JSON-LD on Explore (216 venues), Services (92) and
  Market listings (37) — names + source URLs only; BreadcrumbList JSON-LD
  on guides + 9 city pages; `hreflang` en / hi-Latn / x-default between
  home and `hindi.html`; `og:image` = `https://banquetwala.online/icon.svg`
  on every page (placeholder until a proper share image is made).

### Contact config — where to paste WhatsApp number / email

Open **`app.js`** and edit only the clearly-marked `CONFIG` block at the
very top of the file:

```js
var CONFIG = {
  whatsappNumber: "",   // e.g. "919999999999" — country code + number, digits only
  email: ""             // e.g. "hello@banquetwala.online"
};
```

That is the only change needed. While both are empty, every form stays
copy-only and no send buttons or broken links appear. Once filled, all
enquiry / booking / intake forms and the shortlist automatically gain
**Send on WhatsApp** (`wa.me` link, message prefilled) and
**Send by email** (`mailto:`, subject + body prefilled) buttons.
Invalid values (too-short number, malformed email) are ignored safely.
Test on the live site after pushing: submit one form and tap each button.

### Launch checklist

1. **Domain — DONE (live)** — `banquetwala.online` bought on Hostinger
   (spelling verified, available when checked; `.com` is parked/for sale;
   consider `.in`/`.co.in` defensively later). Since v19 every canonical,
   OG, sitemap, robots and JSON-LD URL and the `.htaccess` redirect use
   `https://banquetwala.online/` — no other domain remains in the site.
2. **Hostinger website + Git connect** — hPanel → Websites → Add website
   (domain above) → Git: connect GitHub, repository
   `mnijhara/banquetwala`, branch `main`, root directory = site root
   (`public_html`, no subfolder, no build command — static files deploy
   as-is, including `.htaccess`). Enable auto-deploy on push if offered.
   Confirm the first deploy completes and the homepage loads.
3. **SSL — DONE** — verified live apex+www, http→https 301; HSTS enabled in v20 `.htaccess`.
4. **Contact config** — paste WhatsApp number/email into `CONFIG` in
   `app.js` (above), push, and test one enquiry end-to-end on a phone.
5. **Google Search Console** — add property `banquetwala.online` (domain
   property + DNS TXT, or URL-prefix + HTML file), submit
   `https://banquetwala.online/sitemap.xml`, request indexing for home,
   Explore, Services and Market listings. Add Bing Webmaster Tools too
   (can import from Search Console).
6. **Analytics decision** — none installed by design (zero external
   requests). Decide: none / privacy-friendly (Plausible/Umami) /
   GA4. If added, update `privacy.html` to disclose it first.
7. **First member onboarding** — founding halls via chacha's network
   (internal scripts above): list real halls confidentially, replace
   discovery/sample prominence with member inventory over time, and
   re-check or remove stale discovery cards (checked 2 Jan 2027).
8. **Before first deal** — legal entity/GST, written mandate +
   confidentiality template, success-fee agreement (see Open inputs).

## INTERNAL ONLY — outreach templates (do NOT publish on the site)

> These scripts live in this README only, for chacha's network outreach.
> Do not copy them onto any public page. Personalise the [brackets], keep it
> short, one message at a time, and never promise a price, buyer, booking or
> return. Stop if someone says no.

### WhatsApp — seller (hall owner thinking of selling/leasing)

> Namaste [Name] ji, main [Chacha's name] ji ki taraf se bol raha hoon.
> Humne banquet hall owners ke liye ek confidential service shuru ki hai —
> agar kabhi hall bechna, lease par dena ya partner lena ho, to hum verified
> buyers se introduction karate hain, bina hall ka naam public kiye.
> Fee sirf deal close hone par, pehle likhit mein tay hoti hai.
> 2 minute baat kar sakte hain is hafte?

### WhatsApp — buyer / operator

> Namaste [Name] ji, [Chacha's name] ji ne aapka number diya.
> Hum banquet hall khareedne/lease lene walon ko confidential listings se
> milate hain — pehle aapki requirement (city, capacity, budget) samajhte
> hain, phir matching halls privately share karte hain.
> Aap kis city mein aur kis budget mein dekh rahe hain?

### WhatsApp — staff (function-day work)

> Namaste [Name], hum banquet halls ke liye function-day staff ki list bana
> rahe hain — waiter, cook, supervisor, housekeeping. Registration free hai.
> Aapka kaam, city aur experience bhej dijiye, jab hall ko zarurat hogi to
> hum aapko call karenge. Koi fees nahi hai.

### WhatsApp — vendor / supplier

> Namaste [Name] ji, hum member banquet halls ko verified vendors se jod
> rahe hain — catering, decor, sound, furniture, supplies.
> Aap apni service, city aur rate range bhej dijiye; halls ko comparison mein
> aapka naam aayega. Shuruaat mein baat karke details samjha dete hain.

### WhatsApp — founding hall invite (internal, pair with pitch.html)

> Namaste [Name] ji, hum Banquetwala shuru kar rahe hain — sirf banquet
> halls ke liye ek marketplace: customers, staff, vendors, sab ek jagah.
> Pehle 30 founding halls ke liye 3 mahine bilkul free, phir ₹999/month
> pehle saal ke liye locked. Koi booking guarantee nahi dete, lekin
> enquiry date/guests/budget ke saath aayegi, spam call nahi. Ek page ka
> pitch bhej raha hoon — 10 minute baat kar lein?

### WhatsApp — empty-date offer nudge (internal)

> Namaste [Name] ji, is mahine koi date khaali hai to Banquetwala par
> empty-date offer laga dete hain — normal price se kam, minimum guests
> aap tay karein. Date aur offer price bhej dijiye, baaki hum sambhalte hain.

### Mandate checklist (internal, before any introduction)

- [ ] Seller identity + authority to sell/lease confirmed (owner/partner/director)
- [ ] Deal type, asking range, confidentiality level agreed
- [ ] Success fee %, who pays, trigger event — in writing, signed/dated
- [ ] Property: owned/leased, title or lease copy seen, lease years + landlord consent position
- [ ] Licences status: fire NOC, FSSAI, trade, excise (if any) — copies or gaps noted
- [ ] Revenue range + how it will be proved to a verified buyer (books/GST/bank)
- [ ] Bookings pipeline + advances: how handover will work
- [ ] Equipment inventory basis (included/excluded)
- [ ] Buyer verification before identifying details: budget, funds readiness, timeline
- [ ] Confidentiality undertaking/NDA before detailed pack for large deals
- [ ] Visit protocol agreed with seller (timing, who attends, staff cover)
- [ ] Token/agreement only through parties' lawyers; no informal cash handling
- [ ] Introduction log kept (who was introduced, when, seller approval) — protects the fee

## v21 (white inner pages, trust strip, UP depth)

- Inner-page consistency with the white canvas design: white page heroes with
  a light dotted canvas accent, gold underline on section headers, filter
  panels, pill filter inputs, consistent card/form spacing and focus rings.
- Homepage: factual trust strip (source-linked cards, no-deal-no-fee,
  confidential by design, everything in one place) — no testimonials; featured
  venues rotated for city diversity (Noida, Delhi, Mumbai, Bengaluru,
  Hyderabad, Jaipur).
- Venues +12 (270 total, 61 cities): Bijnor, Moradabad, Bareilly, Jhansi
  (3 each, WeddingBazaar/WedMeGood/WeddingWire factual cards, conflicts
  flagged) + 4 city landings.
- Services +6 tent/furniture rental (125 total): Jaipur, Lucknow, Hyderabad,
  Bengaluru, Mumbai, Pune price guide. Market +6 (59 total): Barauni stake,
  Erode sale, Warangal stake, Varanasi hotel sale, Bhubaneswar lease,
  Perungudi Chennai sale — third-party, flags on cards.
- Guides: wedding insurance in India; printable venue visit checklist.
- Regenerated ItemList JSON-LD (Explore 270 / Services 125 / Market 59),
  benchmarks (255 priced cards, 61 cities, Delhi NCR aggregate 34),
  search index 611, sitemap 157 (offline.html + 404 excluded).
- Service worker CACHE_VERSION bumped to v21.
- 170 files, 159 HTML pages (157 indexable + 404 + offline).

## v22 (stale-CSS cache fix + UP depth + valet/security)

- **URGENT cache fix (Mitesh screenshot: new HTML, old dark CSS on
  phone):** all asset references cache-busted site-wide
  (`styles.css?v=22`, `app.js?v=22`, `search-index.js?v=22`,
  `manifest.webmanifest?v=22`); `sw.js` CACHE_VERSION v22, CSS/JS now
  **network-first** (cache only as offline fallback), old caches deleted
  on activate, precache uses versioned URLs; `.htaccess` CSS/JS
  `Cache-Control: no-cache` + expires 0 (SVG/PNG still 30 days).
  **Bump the `?v=` number and CACHE_VERSION together on every release.**
  Tiles/trust-strip CSS verified present (mobile tiles 2-col,
  trust-strip now 2-col on mobile too).
- Venues +12 (282 total, 65 cities): Etawah, Firozabad, Rampur,
  Shahjahanpur (3 each, WeddingWire/WeddingBazaar/Dream Wedding Hub
  factual cards, conflicts flagged) + 4 city landings. Homepage city
  chips expanded to top 12 (Delhi NCR, Mumbai, Pune, Bengaluru,
  Hyderabad, Kolkata, Chennai, Jaipur, Lucknow, Ahmedabad, Surat,
  Indore).
- Services +6 valet/security (131 total): Mumbai, Bengaluru,
  Hyderabad, Jaipur, Pune, Chennai; new Security filter chip.
  Market +6 (65 total): Dehradun sale, Darbhanga lease, Rajkot sale,
  Anand sale/JV, Agra guest-house/banquet, Chandauli lawn —
  third-party, flags on cards.
- Guides: wedding loan vs savings; banquet hall Vastu/layout tips
  (explicitly belief-based, paired with practical layout).
- Regenerated ItemList JSON-LD (Explore 282 / Services 131 / Market
  65), benchmarks (263 priced cards, 65 cities, Delhi NCR aggregate
  34), search index 641, sitemap 163 (offline.html + 404 excluded).
- 176 files, 165 HTML pages (163 indexable + 404 + offline).

## v23 (clear tagline + UP depth + valet + market)

- Tagline replaced site-wide at Mitesh's direction (old line removed
  everywhere incl. hero, footer, meta/og alt, pitch, Hindi pages):
  hero H1 "Hall book karo, chalao, khareedo ya becho." with eyebrow
  "India's banquet hall marketplace" and plain-English subline for
  families, owners, staff and vendors. Footer: "book a hall, run a
  hall, buy or sell a hall."
- Alternate candidates verified and added: Etawah Shri Krishna Utsav
  Garden, Shakti Dham; Firozabad SRS Memories Forever, Sangam
  Marriage Home; Rampur Rang Mahal, Hotel Radiance Park; services
  Riya Valet (Mumbai), WeePark, ChaabiGo — all source-linked,
  conflicts flagged on cards.
- Venues +18 total (300 total, 69 cities): alternates above plus
  Hardoi, Sitapur, Lakhimpur, Bahraich (3 each) + 4 city landings.
  Services 134 total. Market +6 (71 total): Bhopal sale, Hajipur
  stake, Vasanthapuram stake, Dhuri sale, Tumakuru sale,
  Shahjahanpur sale — third-party, flags on cards.
- Guides: wedding hashtag & social media; wedding return gifts.
- Regenerated ItemList JSON-LD (Explore 300 / Services 134 / Market
  71), benchmarks (272 priced cards, 69 cities, Delhi NCR aggregate
  34), search index 674, sitemap 169 (offline.html + 404 excluded).
- Cache-bust ?v=23 and SW CACHE_VERSION v23 bumped together.
- 182 files, 171 HTML pages (169 indexable + 404 + offline).

## v24 (locked headline + search fix + customer/mobile audit)

- Headline locked by Mitesh: hero H1 "Banquet ka pura bazaar, ek hi
  jagah." site-wide tagline; plain-English subline.
- Customer audit found a major pre-existing bug: stray </div> closed
  the card grids early on Explore (only 21/308 cards inside), Services
  (26/134) and Market (53/75), so filters/batch/detail applied only to
  the first batch and every other card always showed. Grids fixed;
  now 36 shown per batch on all three.
- Search fix: site search moved out of the one big app.js IIFE into an
  independent block that binds immediately, loads search-index.js itself
  if missing/late (stale cache), and shows loading/error states instead
  of a dead box. Search input wrapped in a form (Enter works) +
  noscript fallback. Null guards added across filters/forms.
- Mobile compact redesign (<=820px, tighter <=480px): body 15.5/15px,
  hero H1 1.6/1.5rem, sub 0.95rem clamped, hero secondary buttons
  hidden, section padding reduced, filters 2-column compact grid,
  cards compact (title 1.05rem, price 1.1rem, body 0.9rem), disclaimer
  notices collapsed into tap-to-open details on Explore/Services/
  Market, sticky mobile CTA smaller and hidden on listing pages,
  overflow-x hidden, tables scroll in wrapper, tap targets >=44px.
- Venues +8 (308 total, 77 cities): Gorakhpur, Ayodhya, Bulandshahr,
  Hapur, Raebareli, Mirzapur, Unnao, Jaunpur + 8 city landings.
  Market +4 (75 total): Dhir Khera lease, Bareilly sale, Hyderabad
  Nagole sale/lease, Patiala lease — third-party, flags on cards.
- Regenerated ItemList JSON-LD (308/134/75), benchmarks (279 priced
  cards, 76 cities, Delhi NCR aggregate 34, median Rs2,000), search
  index 694, sitemap 177 (404 + offline excluded).
- Cache-bust ?v=24 and SW CACHE_VERSION v24 bumped together.
- 190 files, 179 HTML pages (177 indexable + 404 + offline).

## Hosting

- Repo: `mnijhara/banquetwala` (made public by Mitesh on 2027-01-01).
- Planned route: Hostinger website with Git auto-deploy from `main`
  (hPanel → Websites → Git), domain banquetwala.online once purchased/added.
  GitHub Pages (Settings → Pages → Deploy from branch `main`, root) also works
  unchanged as a fallback.
- Canonical/OG/sitemap URLs already use `https://banquetwala.online/` — correct
  once that domain points at the site; update if a different domain is chosen.

## Open inputs needed from Mitesh

1. **Public contact** — WhatsApp number and/or email to publish and wire the
   enquiry form to (currently copy-only, no fake contact on the site).
2. **Domain/hosting — DONE** — banquetwala.online live on Hostinger with Git auto-deploy from main, SSL verified (v19/v20).
3. **Pushing** — v3 was pushed to `mnijhara/banquetwala` main
   (commit 25c060a, 2027-01-01). Per Mitesh's standing instruction that night
   ("don't ask push always"), tested improvements are pushed directly to main
   without asking each time; v9 is built locally for the parent to push — include `.htaccess`
   explicitly in the push manifest (dotfile; `ls -1` misses it).
   (v8 was pushed as commit fe03f59900ed6efabd705fcc498b74cd9b569439, 49 files.)
4. **First real listings** — 5–10 confidential seller/lease listings or buyer
   requirements via chacha's network (city, capacity, owned/leased, expected
   price/rent, revenue range) to replace/augment the sample format.
5. **Trademark** — formal IP India search/filing for BANQUETWALA still pending
   (classes 35/36/43 at minimum); MCA name was clear when checked 2027-01-01.
   Mitesh said leave trademark for now on 2027-01-01 night.
6. **Legal entity + fee agreement template** — who signs mandates and invoices
   the success fee (company/LLP/proprietorship), GST status, and a written
   mandate/confidentiality template before the first deal.
