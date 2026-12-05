# Dream Smile Dental Clinic — Build QC

Built 5 Dec 2026. Next.js 15 + React 19 + Tailwind 3, static export.

## Verified facts (crawled 5 Dec 2026)

- Phone **0325 4888111** — confirmed across Marham (business phone),
  branches.pk, checkadoc, findpk, Wanderlog (Google Places mirror),
  BizSouthAsia and the clinic's Instagram location page. Matches the notes.
- Address **77-B, behind Meezan Bank, opposite Metro Center, Tulip
  Commercial, Sector C, Bahria Town, Lahore 54000** — branches.pk,
  checkadoc, findpk, bizsouthasia, Instagram location.
- Rating **4.8 stars, 152 Google reviews** — Wanderlog mirror (146 x 5-star
  + 6 x 1-star = 152, fresh crawl 5 Dec 2026); BizSouthAsia says 4.8 (151).
- Hours **Mon–Thu 12:30–10:00 PM, Fri 2:00–10:00 PM, Sat–Sun 12:30–10:00 PM**
  — WhatClinic.
- Doctor **Dr. Arfeen Kiran — BDS, RDS, MOH UAE, orthodontist, 9 years'**
  experience — instacare.pk, Marham, branches.pk.
- Email **dreamsmilelhr@gmail.com** — findpk, branches.pk.
- Treatments (11, WhatClinic): braces, retainers, crowns (zirconia/PFM),
  bridges, whitening, cleaning, bonding, dentures, X-ray.
- Languages: English, Urdu, Punjabi, Hindi, Arabic (WhatClinic).
- No website of its own; no verified Facebook/Instagram profile — none linked.
- A second doctor on oladoc (Dr. Hafiz Muhammad Atif Hayat Malik) is marked
  unavailable at an older address — not shown; team is Dr. Arfeen Kiran only.
- Reviews are paraphrases, labelled on-page: 1 verified WhatClinic review
  (Nida, Aug 2023) + Google-review themes from Wanderlog's summary.

## Design

Twilight indigo `#2b2557` + butter-yellow stars + deep-rose CTAs, DM Serif
Display headlines + Inter body. Motif: the smile curve — a wide shallow arc
under the hero and above the final CTA, echoed by the arched hero photo
frame and the doctor's arched monogram badge. Distinct from all prior
clinic palettes (Ghani teal, Dental Home plum, Next Care navy/ember, Asad
navy/blue, M&A forest/amber, So Smile pine/honey, Advance terracotta).

## Playwright QC (local out/, 5 Dec 2026)

- 25/27 automated checks passed at 1440px and 390px: 0px overflow,
  single h1, hero visible, 46/46 reveals fire, tel:/wa.me links,
  disclaimer dismisses, FAQ opens, hamburger opens, form validates and
  shows success state, no JS console errors, no failed local requests.
- The 2 "failures" are a sandbox artifact: wa.me cannot load in the
  headless popup (proxy blocks external sites), so the popup URL reads as
  a chrome-error page. The form URL itself was verified separately via a
  window.open stub: `https://wa.me/923254888111?text=Assalam-o-Alaikum,
  I'd like to book an appointment at Dream Smile Dental Clinic…` — correct.
- Real bug found by screenshot review and fixed: the mobile hero image
  (`h-72` fixed height + intrinsic aspect ratio) gave the hero grid column
  a 432px min-content width, clipping the lede and CTAs at 390px — the
  `overflow-x: clip` rule hid it from the scrollWidth check. Fix: `min-w-0`
  on the hero grid children and on the Reveal wrapper (also protects the
  fixed-height service images at sm widths). Re-verified: 0 overflowing
  elements at 390/640/768/1440 after a full scroll.
- Screenshots visually reviewed at 390px and 1440px (top + full page +
  mobile menu open). Images appear blank in sandbox screenshots only —
  the sandbox proxy blocks Unsplash/Google Fonts; all 5 image URLs
  curl-verified HTTP 200.

## Web Interface Guidelines audit (fetched fresh 5 Dec 2026)

- Pass. Icon buttons labelled, form controls labelled with autocomplete,
  native `<button>`/`<a>`/`<details>` (keyboard OK), images have alt +
  dimensions, errors inline with aria-live + focus-first-error, success
  state has role="status", skip link present, scroll-mt on anchors,
  prefers-reduced-motion honoured, transform/opacity-only animations,
  touch targets >= 44px, safe-area inset on mobile bar, no `transition:
  all`, no paste blocking, no zoom disabling.

## Export

- `out/` — 1.2 MB, `index.html` 181 KB. 26 wa.me links, 8 tel: links,
  6 mailto links, 1 h1, 0 price strings (no Rs/PKR anywhere), 0 leftover
  M&A references.

## Not done (per task)

- No deploy, no GitHub repo, no pitch. Awaiting parent agent.
