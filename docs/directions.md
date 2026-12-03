# Design directions: direction contracts

Development-only. These contracts are never copied into shipped source, comments, data attributes or metadata.

Shared rut we refuse, for every direction: a full-bleed photo hero with a centred headline, then a row of three icon cards. We also refuse the AI-default "garden" rendition: a cream ground, an italic serif, a terracotta or sage accent and botanical line-drawing sprigs.

All three use the same content (`src/content/site.ts`), contact form (`src/components/ContactForm.astro`) and head (`src/components/Head.astro`). Each builds a home page plus one inner page, so the navigation and page transitions can be judged for real.

---

## A · Seasons (`/seasons/`)

- **THESIS.** A good garden is "wonderful all year round", so the site *is* a year. Scrolling moves the entire page through spring, summer, autumn and winter. It refuses the static hero and the identical section stack.
- **OWN-WORLD.** Drenched seasonal colour fields: the ground *is* the season, never an accent.
  - Spring: chartreuse `#E2EC9C` with moss ink `#1F3A1D`.
  - Summer: deep foliage `#264F33` with pale ink `#F2F3DF` and sunflower `#F2C230`.
  - Autumn: bracken `#A9531F` with dark ink `#24130A` and straw `#F1D08A`.
  - Winter: frost `#DDE4E6` with slate ink `#1B2830` and cornus red `#B52A2F`.
  - Type: Bricolage Grotesque variable (wght/wdth/opsz) for everything, and huge for display.
  - Components: soft, organic, generous radii; pill controls.
- **STORY.** Through the year, the visitor sees a garden that keeps giving. They come to believe in a designer who plans for every season and every stage, and they enquire.
- **FIRST VIEWPORT.** A spring field with the headline at about 11vw, filling two-thirds of the width, and a tall rounded photo of Wylam on the right that grows slightly as you scroll. The primary CTA "Start your garden" links to `#contact`, with the phone number beside it. A season dial sits in the top bar.
- **SIGNATURE.** Registered `@property` colours (`--ground`, `--ink`, `--accent`) are animated by `animation-timeline: scroll(root)`, so the whole site recolours continuously. Display type "grows" through its `wght`/`wdth` axes on a `view()` timeline. The season dial needle rotates with scroll.
- **NAV.** A Popover API menu "blooms" from the button as an expanding `clip-path: circle()`, using `@starting-style`. Links are set huge, each with a hover image preview. Cross-document View Transitions carry the bloom across pages.
- **Inner page.** `/seasons/process/` shows the 9 stages as the plant's life, from "New buds" to "It's all yours now!", using a sticky stage index.

## B · The Drawing Set (`/plan/`)

- **THESIS.** What separates a designer from a landscaper is the drawing. Every page is a sheet in Sophia's drawing set, and the photos are the plans, built. It refuses the gallery-first portfolio site.
- **OWN-WORLD.**
  - Ground: cool drafting film `#F3F5F0` with a faint 8 mm grid.
  - Ink: blue-green `#13302B`.
  - Planting-plan washes: chartreuse `#C9DC5B`, plum `#6E3F70`, sky `#94BCCB`, hedge `#4D7A3B`.
  - Type: Archivo variable, expanded (wdth 125) for display and condensed for labels. Martian Mono only for dimensions, scales, grid references and sheet numbers.
  - Components: hairline borders, a title block, dimension lines, north arrow, scale bar.
- **STORY.** The visitor sees the thinking behind beautiful gardens. They come to believe the process is rigorous, clear and fairly priced, and they book a consultation.
- **FIRST VIEWPORT.** On the left (about 58%), an authored SVG garden plan draws itself in about 1.6 s. On the right, an expanded Archivo headline with a dimension line spanning its width, plus a summary and the CTA "Book a design consultation". The title block is pinned bottom-right.
- **SIGNATURE.** "Plan to garden": scroll-driven `stroke-dashoffset` draws the plan, planting circles fill with washes, then the built photo wipes in beneath a tracing-paper mask. A before → plan → after scrubber on the featured project uses the real images.
- **NAV.** A fixed title block (project, sheet name and number, scale, north arrow rotating with scroll) opens a full "sheet index" popover laid out as a drawing register. Hovering a row previews the sheet. View transitions lay each new sheet over the last, with the title block persisting via `view-transition-name`.
- **Inner page.** `/plan/work/` is the portfolio as a drawing register, filterable by county and style with pure CSS (`:has()` and radio inputs, no JS).

## C · Garden Rooms (`/rooms/`)

- **THESIS.** A great garden is a sequence of rooms you move through, and so is the site. Each section is a room entered through a threshold, and the navigation is a map of the garden. It refuses the long same-width section stack.
- **OWN-WORLD.**
  - Committed yew green `#1E3A2C` drenches about half of the surfaces.
  - Pale lichen `#E5EBDC` is the light ground.
  - Allium violet `#8A6AC6` is the accent.
  - Limelight `#DCE7A0` is the highlight.
  - Type: Gloock for display, Schibsted Grotesk for body and UI.
  - Components: arched thresholds (round-topped openings) are the only container shape. No cards.
- **STORY.** The visitor walks through a garden: the gate, the terrace (promises), the orchard (work), the potting shed (process), the bench (reviews), then back to the gate (contact). They believe Sophia composes spaces you'll love to be in, and they enquire.
- **FIRST VIEWPORT.** A tall arched window, left of centre, shows the Darras Hall gate photo. The Gloock headline overlaps the arch edge at display scale. Primary CTA "Arrange a consultation", secondary "Step inside", and the "Garden map" menu control.
- **SIGNATURE.** Thresholds: each room's image starts as a narrow arch and opens to a full-bleed room as you scroll (a scroll-driven `view()` timeline on an arch `clip-path`). Clicking a project's arch morphs it into the project page hero through a cross-document View Transition with a shared `view-transition-name`.
- **NAV.** "Garden map": a popover holding an authored SVG plan of a garden whose rooms are the pages. Hovering or focusing a link lights its room. On mobile the menu is a list with a mini map.
- **Inner page.** `/rooms/work/contemporary-rural-retreat/` tells the before, plan and after story of the TV-featured Wylam garden.

---

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
