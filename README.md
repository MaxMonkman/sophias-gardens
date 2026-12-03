# Sophia's Gardens: website redesign

A new, static marketing site for [Sophia's Gardens](https://www.sophias-gardens.co.uk), a garden design practice in the North East of England. Built with **Astro** (static output), modern CSS, and almost no JavaScript.

This branch holds **three design directions** to choose from. Each is a working home page plus one inner page, so the navigation and page transitions can be judged in a real browser.

| Route | Direction | Signature |
|---|---|---|
| `/seasons/` | **Seasons**: the site is a year in the garden | The whole page recolours spring → winter as you scroll (scroll-driven `@property` colours); the menu "blooms" open |
| `/plan/` | **The Drawing Set**: every page is a sheet of Sophia's plans | The plan draws itself, then the built garden wipes in under tracing paper; a title-block navigator |
| `/rooms/` | **Garden Rooms**: move through the site like a garden | Arched thresholds open into full-bleed rooms; the menu is a map of the garden; project arches morph into pages |

The design rationale lives in `docs/directions.md`, product context in `PRODUCT.md`, and content decisions in `docs/CONTENT-NOTES.md`.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static files in dist/
npm run preview
```

Use a current Chromium-based browser to see everything. Scroll-driven animations and cross-document View Transitions are progressive enhancements: Safari and Firefox get solid static fallbacks.

## Performance approach

- **Static HTML** with zero framework JS. The only scripts are the contact form's (about 1 KB) and Cloudflare Turnstile, which loads **only when the form nears the viewport**.
- **Images** go through `astro:assets` → AVIF/WebP at responsive widths with explicit dimensions (no layout shift). Everything below the fold uses `loading="lazy"`, and the hero gets `fetchpriority="high"`.
- **Fonts** are self-hosted variable woff2 (Latin subset), preloaded, with `font-display: swap`. No Google Fonts request.
- **Instant navigation** comes from the Speculation Rules API (prerender on hover), with native cross-document View Transitions and no client router.
- `content-visibility: auto` on long below-fold sections.
- No third-party trackers. The old Universal Analytics tag is dead and isn't carried over.

## Contact form and bot protection

The site is fully static apart from `public/api/contact.php` (PHP 8, which the current Apache host already supports). The form has five layers of bot protection:

1. **Cloudflare Turnstile.** It's free and privacy-friendly, usually invisible, and replaces reCAPTCHA v2 with its "click the traffic lights" challenge. The token is verified server-side.
2. A **honeypot** field.
3. A **time trap**: submissions faster than 3 s are silently dropped.
4. **Per-IP rate limiting** (5 per 10 minutes).
5. **Validation** with header-injection-safe mail. `From` stays on the site's own domain and `Reply-To` is the visitor.

It works without JavaScript as a normal POST, and the noscript message gives the phone number and email.

Before launch:
- Create a Turnstile widget at dash.cloudflare.com and put the **site key** in `src/content/site.ts` (`contact.turnstileSiteKey`). The repo currently uses Cloudflare's always-pass test key.
- Set `TURNSTILE_SECRET`, `CONTACT_TO` and `CONTACT_FROM` as server environment variables, or edit the defaults in `contact.php`.

Hosting on Netlify, Cloudflare Pages or Vercel instead? Swap the PHP file for a ~40-line serverless function with the same logic. Everything else stays static.

## Project layout

```
src/
  content/site.ts           all copy, testimonials, projects, process, images (single source of truth)
  assets/images/            originals; optimised at build
  components/Head.astro     SEO, JSON-LD (LandscapeArchitect + reviews), speculation rules
  components/ContactForm.astro
  styles/base.css           reset + cascade layers shared by all directions
  layouts/, components/<direction>/, styles/<direction>.css, pages/<direction>/
public/
  api/contact.php           the only server-side code
  fonts/                    self-hosted variable woff2
scripts/shot.cjs            Playwright desktop/mobile screenshots
```
