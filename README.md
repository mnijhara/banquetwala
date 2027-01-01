# Banquetwala

India's banquet hall marketplace — buy, sell, lease or partner in banquet halls,
marriage halls, lawns and wedding venues, plus a one-stop marketplace for halls:
customers, staff, vendors and supplies. Tagline: *Banquet halls ka apna wala.*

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

## Site (v3, multi-page, no build step)

Static HTML/CSS/JS, system fonts only, no external requests, relative links —
works on GitHub Pages and Hostinger as-is.

| File | What it does |
|---|---|
| `index.html` | Home: hero, 4 deal types, how it works (seller + buyer), sample listings with type/city filters, marketplace layers, pricing summary, enquiry form, FAQ |
| `sell.html` | Confidential sale/lease/partner guide, process, documents & licences checklist, what moves price up |
| `buy.html` | Buyer/operator/investor process + due-diligence checklist (money, property/lease, licences, operations) |
| `valuation.html` | Indicative calculator: revenue, margin, owned/leased, lease years, capacity, city type → value range, per-guest value, 1–2% fee estimate; what moves value |
| `membership.html` | Plans + full commission table + why membership + commission |
| `faq.html` | Full FAQ (with FAQPage JSON-LD) |
| `privacy.html` / `terms.html` | Plain-language privacy (form runs in-browser, nothing uploaded) and terms (fees in writing, no guarantees, verify title/licences) |
| `guides.html` | Guides + city + tools index |
| `how-to-sell-a-banquet-hall.html` | Confidential sale guide: pricing, documents, verified buyers, mistakes (Article JSON-LD) |
| `banquet-hall-valuation-guide.html` | EBITDA multiple, lease years, licences, illustrative worked example (₹1.5 Cr rev, 25% → ₹1.50–2.25 Cr) |
| `buy-vs-lease-banquet-hall.html` | Buy vs lease comparison + illustrative worked numbers |
| `banquet-halls-for-sale-delhi-ncr.html` / `-mumbai.html` / `-bengaluru.html` | City SEO pages: market checks, confidential process, no inventory counts or fake listings |
| `list-your-hall.html` | Seller intake form (deal, city, capacity, owned/leased, lease left, licences, revenue/price range, timeline, confidentiality) → copy-ready message, required-field validation |
| `buyer-requirement.html` | Buyer requirement form (budget, city, capacity, buy/lease/partner, timeline, funds readiness) → copy-ready message, validation |
| `roi.html` | ROI / lease-vs-buy calculator: price, annual profit, rent, years, escalation, resale → payback, simple ROI, total rent, buy-vs-lease difference |
| `404.html`, `sitemap.xml`, `robots.txt` | Branded 404; sitemap lists all 18 indexable URLs; robots point at banquetwala.in (canonical placeholder until domain is live) |
| `styles.css`, `app.js` | Deep maroon + gold design, responsive mobile nav, listings/valuation/enquiry logic with element guards per page |

Sample listings are clearly labelled samples everywhere — not real halls/offers.
Real listings stay confidential; city pages claim no inventory counts. Guide
figures are labelled illustrative, not market statistics. Enquiry/intake forms
build copy-ready messages in the browser with required-field validation
(no backend yet, no contact details published yet).

## Hosting

- Repo: `mnijhara/banquetwala` (made public by Mitesh on 2027-01-01).
- Planned route: Hostinger website with Git auto-deploy from `main`
  (hPanel → Websites → Git), domain banquetwala.in once purchased/added.
  GitHub Pages (Settings → Pages → Deploy from branch `main`, root) also works
  unchanged as a fallback.
- Canonical/OG/sitemap URLs already use `https://banquetwala.in/` — correct
  once that domain points at the site; update if a different domain is chosen.

## Open inputs needed from Mitesh

1. **Public contact** — WhatsApp number and/or email to publish and wire the
   enquiry form to (currently copy-only, no fake contact on the site).
2. **Domain** — approve purchase of banquetwala.in (available on Hostinger when
   checked 2027-01-01; .online/.co.in also available, .com is parked/for sale),
   then add it in Hostinger and connect Git auto-deploy.
3. **Push approval** — v2 was pushed to `mnijhara/banquetwala` main
   (commit 188b7b3, 2027-01-01). v3 is built locally only; one approval to
   push it to main (Hostinger auto-deploy then takes it live once connected).
4. **First real listings** — 5–10 confidential seller/lease listings or buyer
   requirements via chacha's network (city, capacity, owned/leased, expected
   price/rent, revenue range) to replace/augment the sample format.
5. **Trademark** — formal IP India search/filing for BANQUETWALA still pending
   (classes 35/36/43 at minimum); MCA name was clear when checked 2027-01-01.
   Mitesh said leave trademark for now on 2027-01-01 night.
6. **Legal entity + fee agreement template** — who signs mandates and invoices
   the success fee (company/LLP/proprietorship), GST status, and a written
   mandate/confidentiality template before the first deal.
