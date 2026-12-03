# Content notes and suggestions

## Where the content came from (Dec 2026)

- **sophias-gardens.co.uk** (hyphenated): every page and image.
  - The un-hyphenated `sophiasgardens.co.uk` in the brief sits behind a firewall that refuses automated requests (HTTP 403), so we used the hyphenated domain, which the business links from its Houzz listing. **Please confirm they're the same site.**
- **Houzz profile:** 16 reviews (4.9/5), the newest from March 2026, plus the service list, areas served, credentials and the £2k–£150k typical job range.
- **Instagram / Facebook:** both sit behind a login wall and can't be read without an account. If you can export recent posts, especially project photos at full resolution, they'd be the biggest content upgrade available.
- **Not reachable:** `sophias-gardens.com/process.html` (that domain isn't allowed in this environment).

## Changes already made in `src/content/site.ts`

| Was | Now | Why |
|---|---|---|
| "Lockdown Design Service … Covid-19 restrictions" banner | removed | Out of date since 2021 and makes the site look unmaintained |
| "responsbility" | "responsibility" | typo |
| "just relax and watch the men work!" | "just relax and watch the work unfold." | Many landscapers aren't men; the original reads as dated |
| Three testimonials only | 10, mixing site and Houzz reviews with sources and dates | Houzz reviews are newer, more specific and verifiable |
| Awards hidden in body copy | Accolades surfaced as proof: Pro-Landscaper 2025 shortlist, Love Your Garden, Silver Gilt Harrogate, MA, SGD | These are the strongest trust signals and were buried |
| "Fantastic customer service … establishes our thoroughness, giving you the confidence…" | Tightened | Same meaning, about 30% shorter |
| 9 long process stages | Each now has a one-line `summary` plus the full text | Scannable first, detail on demand |
| "Darrass Hall" | "Darras Hall" | spelling (site used both) |

## Suggestions that need Sophia's input

1. **Full-resolution, unwatermarked photography.** Only 7 images are large enough for hero use, and the portfolio images are 450 px with "© Sophia's Gardens" burned in. The redesigns are built to cope, but originals (ideally 2400 px+) would transform the site. Watermarks can be added by the build if wanted.
2. **Project write-ups.** Each portfolio project could have three or four sentences: the brief, the problem, the solution and a client quote. The Houzz reviews map neatly onto projects (Gary N ↔ North Shields water garden; Laura Woods ↔ a wildlife garden).
3. **Pricing signal.** The site says design prices are "fixed by garden size". Even a "from £X" for the consultancy would qualify enquiries.
4. **One primary call to action.** The old site mixed "Contact Sophia" modals, pages and a Facebook embed. The new designs use one form and the phone number everywhere.
5. **Professional development table** (30 courses on About). Keep it as a collapsible "Full CPD record" rather than the main About content. The new designs lead with the story and the headline credentials.
6. **Location pages.** The three county pages are about 80% identical and the "Aftercare training" service only appears there. Merge them into one "Areas" section with a real list of towns (now in `areasServed`), or give each page genuinely local projects and testimonials for SEO.
7. **Name and photo.** A portrait of Sophia (not only the TV-crew shot) would make "I" feel like a real person on the About section.
8. **Analytics.** The old site used Universal Analytics (`UA-…`), which stopped collecting in 2023. If you want analytics, use a cookieless option (Plausible, Fathom or Cloudflare Web Analytics); that also lets the cookie banner go.
