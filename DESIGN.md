---
name: "Carleano Ravelza Wongso Portfolio"
description: "A warm, hand-drawn portfolio on a cream field: outlined paper cards, ink borders, and an earthy sage, peach and tan palette."
colors:
  primary: "#2b2417"
  neutral-bg: "#fefae0"
  surface: "#fffdf6"
  muted-ink: "#5c5445"
  sage: "#ccd5ae"
  leaf: "#e9edc9"
  peach: "#faedcd"
  tan: "#d4a373"
typography:
  display:
    fontFamily: '"Hanken Grotesk", "Avenir Next", sans-serif'
    fontSize: "clamp(44px, 7.4vw, 96px)"
    fontWeight: 500
    lineHeight: "1"
    letterSpacing: "-0.055em"
  headline:
    fontFamily: '"Hanken Grotesk", "Avenir Next", sans-serif'
    fontSize: "clamp(36px, 4.6vw, 58px)"
    fontWeight: 500
    lineHeight: "1.04"
    letterSpacing: "-0.045em"
  title:
    fontFamily: '"Hanken Grotesk", "Avenir Next", sans-serif'
    fontSize: "clamp(28px, 3vw, 40px)"
    fontWeight: 500
    lineHeight: "1.02"
    letterSpacing: "-0.045em"
  body:
    fontFamily: '"Hanken Grotesk", "Avenir Next", sans-serif'
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "1.6"
rounded:
  control: "12px"
  card: "24px"
  panel: "32px"
  nav: "20px"
  circle: "50%"
spacing:
  page-gutter: "20px"
  control: "48px"
  section: "clamp(72px, 8vw, 120px)"
  nav: "76px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "48px"
  navigation:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.nav}"
    height: "{spacing.nav}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.card}"
---

# Design System: Carleano Ravelza Wongso Portfolio

## Overview

**Creative North Star: "The Outlined Sketchbook"**

The visual system is modeled on the Meeko Framer portfolio template, recolored with an earthy palette. A cream canvas holds paper-white, ink-outlined cards with generous radii, and a floating pill navigation bar stays above the content. Headlines are large, medium-weight, and tightly tracked. Sage, light green, peach, and tan appear as small accents: chips, nodes, hover fills, and shapes. The tone is friendly and confident while the work stays the focus.

**Key Characteristics:**

- Cream field, paper-white outlined cards, warm dark-brown ink, and four earthy accents.
- One typeface, Hanken Grotesk, set medium-weight with negative tracking for headings.
- Centered hero and centered section titles over open, outlined content blocks.
- Buttons and cards with a hand-drawn ink outline and a thicker drawn bottom edge that flattens on hover.
- Stacking project cards, a snaking experience timeline, a light handwritten layer (Caveat notes and highlighted words), floating shapes, and hand-drawn borders everywhere.
- No eyebrow labels. Section titles, card titles, and metadata carry the hierarchy without numbered or uppercase kickers.

## Colors

The palette is `#ccd5ae #e9edc9 #fefae0 #faedcd #d4a373`, plus a warm ink and a paper white for text and cards.

- **Ink (#2b2417):** Text, borders, primary buttons.
- **Cream (#fefae0):** Page canvas, active nav state, mobile menu.
- **Paper (#fffdf6):** Navigation, cards, and the secondary button.
- **Muted ink (#5c5445):** Supporting copy and dates.
- **Sage (#ccd5ae), light green (#e9edc9), peach (#faedcd), tan (#d4a373):** Chips, timeline nodes, the hero shapes, hover fills, and image frames. Assign them in rotation across repeated items.

**The Palette Rule.** Accents come only from the four colors above, used on outlined shapes rather than as large backgrounds. CSS tokens are `--sage`, `--leaf`, `--peach`, `--tan`, `--cream`, `--ink`, `--paper`.

## Typography

**Font:** Hanken Grotesk for display, body, and metadata; Caveat only for handwritten accents. Heading weights stay at 500 with tracking between -0.045em and -0.055em.

### Hierarchy

- **Display** (500, `clamp(44px, 7.4vw, 96px)`): Hero statement and contact title.
- **Headline** (500, `clamp(36px, 4.6vw, 58px)`): Section titles, centered.
- **Title** (500, `clamp(28px, 3vw, 40px)`): Timeline company names and project titles.
- **Body** (400, `17px`, `1.6`): Explanatory copy at a readable measure.
- **Meta** (400, `15px`): Dates, organizations, and supporting lines in muted ink.

**The No-Eyebrow Rule.** Do not add small kicker labels above headings, such as numbered section names, uppercase captions, or "01 / ROLE" markers.

## Layout

The shell is centered at 1200px with a 20px gutter. The navigation is a bordered white bar inset 20px from the top and sticky. The hero is centered. About is a single white panel with a portrait and copy. Experience is a two-column grid of cards, projects are a three-column bento gallery, achievements are one outlined list, and contact is one large white panel. Section padding runs from 72px to 120px.

At 820px the navigation collapses to a menu button and the gallery drops to two columns. At 600px the gutter narrows to 14px and the experience and project grids become single columns. The résumé keeps its own layout in `src/styles/resume.css`.

## Elevation & Depth

Depth comes from the hand-drawn outlines, not shadows.

- **Drawn bottom edge:** Buttons and link pills have a thicker drawn bottom edge that thins on hover while the control moves down 2px.
- **Card stacking:** Project cards sit above each other with a faint soft shadow only where they overlap.
- **No ambient shadows:** Passive content has no blur shadow.

## Shapes

Controls use 12px radii, navigation 20px, cards 24–28px, and large panels 32px. Timeline nodes and icon badges are perfect circles; there are no circled arrows. Technology logos sit in 18px-radius white tiles with an ink border.

## Components

### Buttons

Buttons carry text only, with no arrow icons (link buttons may carry a brand icon such as GitHub).

- **Primary:** Ink fill, paper text, drawn ink border. Hover nudges it down 2px.
- **Secondary:** White fill with ink text. Hover fills yellow.
- **Focus:** A 3px ink outline with a 4px offset.

### Navigation

A white, ink-outlined 76px bar with the wordmark rendered in ink on the left, centered links, and a primary CTA on the right. The active or hovered link gets a gentle hand-drawn underline (a nearly straight, slightly uneven line) that draws itself left to right (no filled pill). Below 820px it becomes a 44px menu button that opens a full-screen cream panel.

### Experience Timeline

A snaking line: a hand-drawn S-curve connects one round node to the next, swinging between the left and right of the page centre. Entries alternate sides (first on the left, second on the right, and so on) with the text beside its node and the date in Caveat on the opposite side of the node. Everything is visible without a click, ordered from the strongest to the lightest experience (a judgement call, edited in `Experience.astro`). Below 820px it becomes one column with a straight hand-drawn line on the left edge and the date above each entry. There are no experience dialogs.

### Project Stack

Large paper-white cards that pin to the top as you scroll, so each new project slides over the previous one and earlier cards peek out above (12px offset each). Each card has two columns, both top-aligned: on the left the title, two type tags, then three titled blocks; on the right a 16:9 image frame with the optional link buttons (website, GitHub, Hugging Face) underneath it. The image's top edge lines up with the cap height of the title. On phones the order is image, text, tech stack, then links.

1. **Description:** one or two sentences on what the project is.
2. **Contribution:** one or two sentences that start "I worked as <role>. My job was to…". The role is no longer shown on its own line.
3. **Tools / Tech Stack:** logo tiles only. Each tile is a button: hover, keyboard focus, or a click/tap (for touch screens) opens a small tooltip with the tool's name under the tile, in normal Hanken Grotesk 12px text inside a thin hand-drawn outline. A click outside or Escape closes it. Logos missing from the pack (Uptime Kuma, Resend, Chakra UI) are small SVGs from Simple Icons stored in `public/logos/` and shown with an `<img>`. Only tools with no logo anywhere (YOLO11, ONNX) get a text tile with a short name.

The block titles ("Description", "Contribution", "Tools / Tech Stack") are small (19px) Caveat labels set above their content. This is the one deliberate exception to the No-Eyebrow Rule.

The stack only sticks on screens at least 821px wide and 800px tall, and all cards are forced to the same height so a taller card never pokes out under a shorter one; otherwise cards flow normally. There are no project dialogs.

### Projects Page (`/projects`)

A separate page for finding a specific kind of project. All projects are rendered in the HTML and a small script (`src/scripts/projects.ts`) shows or hides them, so the page still reads without JavaScript. The data lives in `src/lib/projects.ts` and is shared with the home page.

- **Controls panel** (one hand-drawn card): a search box (matches name, description, contribution, types and tool names), type chips (All, Web, Mobile, AI & ML, Research, DevOps, Open source; one at a time), and a row of tool logo tiles you can toggle (a project must use every selected tool; tools that share a logo, such as OpenAI and GPT-4, count as one).
- **Status line:** "N of M projects" and a "Clear filters" link when anything is active, plus a friendly empty state.
- **Shareable:** the filters are mirrored into the URL (`?type=Web&tools=go,postgresql&q=qr`).
- **Cards:** a two-column grid (one column below 980px) of compact cards with the same Description / Contribution / Tools blocks as the home cards, but without stacking. Each project has a list of `types` in the data file (a draft; edit it there).
- **Header:** the nav is shared; on this page section links point back to `/#section` and "Projects" is marked as the current page. The home page links here with a "Browse all projects" button under the stack.

### Resume Page (`/resume`)

`carlravel.tech/resume` shows the PDF (`public/Resume_CarleanoRavelzaWongso.pdf`, built by `pnpm build:cv`) inline in a hand-drawn frame under a "My *Resume*" title, with Download CV and Open PDF buttons for browsers that can't preview PDFs. The old direct PDF URL still works. The "Download CV" buttons on the home page (hero and contact) link to `/resume`, where the Download CV button saves the file.

### Floating Shapes

Decorative SVG shapes with a hand-drawn outline and no text, used sparingly: three around the hero headline (a star above the left end of line one, a crescent moon above the right end, a small sparkle to the right) and one each on the About panel's top-right corner (moon), beside the "My Experience" title (sparkle) and on the contact panel's top-right corner (star). They bob slowly and hide below 1100px. Do not add more than one or two per section, and only in free space next to a heading or on a panel corner, never over text.

### Handwritten Layer

A small set of hand-drawn accents sits on top of the clean grid. Use Caveat for all of them and keep them few:

- **Inline link:** "Just HMU!" in the About text is a link to the contact section, marked with the same gentle hand-drawn underline as the nav (always visible, thicker on hover) instead of bold.
- **Arrow note:** "say hello!" beside the contact button. It sits in the normal flow next to what it points at and writes on from left to right when scrolled into view.

Rules: every handwritten element is decorative and `aria-hidden`; anchor it to what it refers to instead of the page edges; the hero shapes hide below 1100px; the contact arrow hides below 600px; all motion stops under reduced motion. Tag text must come from the site's own content.

### Hand-Drawn Borders

Every outline on the site is drawn, not CSS. The element's real border is made transparent and a `::before` pseudo-element draws a 1.5–2px ink line through an SVG displacement filter defined in `Layout.astro`. Large surfaces (panels, cards, visuals) use `#rough`; small controls (buttons, nav, chips, tags, timeline nodes, icon badges, social buttons, logo tiles) use `#rough-sm` so the line stays on the edge. Dividers use the same trick on an `::after`. Buttons, link pills and tags get a thicker drawn bottom edge in place of an offset shadow; cards thicken their bottom edge on hover.

Rules: never put `overflow: hidden` on a drawn-border element, because it clips the wobble (round the inner image with `border-radius: inherit` instead); keep keyboard focus outlines crisp; the résumé and print styles keep plain borders.

### Technology Marquee

The full set of logos loops slowly right to left in white outlined tiles (two identical sets, the second `aria-hidden`), with faded edges. It pauses on hover. The window has 24px of padding so the hover lift and tilt are never clipped. Under reduced motion it becomes a static wrapped row.

## Do's and Don'ts

### Do:

- **Do** keep every container outlined in ink with a generous radius, drawn with the shared hand-drawn border system.
- **Do** rotate the four accent colors across repeated items.
- **Do** keep headings medium-weight and tightly tracked.
- **Do** preserve visible focus, and reduced-motion behavior.
- **Do** keep handwritten accents few, decorative (`aria-hidden`), and anchored to what they refer to.

### Don't:

- **Don't** add eyebrow or kicker labels, crisp offset shadows, or straight CSS borders on new components.
- **Don't** introduce gradients, glass effects, or blurred ambient shadows.
- **Don't** add colors outside the ink, cream, paper, and four-accent palette.
- **Don't** let decoration compete with the project evidence.

## Navigation Behavior

The floating nav bar is sticky. It slides up out of view when the visitor scrolls down and comes straight back on any upward scroll (a few pixels is enough; direction changes reset the running total). It stays visible near the top of the page, while the mobile menu is open, and while it holds keyboard focus. When editing CSS, make sure the `.site-header` rule keeps `position: sticky`: a stray selector fragment in front of it once broke it silently.

## Section Titles

Two section titles pair plain words with one handwritten word set in Caveat at 1.28em with a slight tilt: "My *Experience*" and "Creating Awesome *Projects*". Use the same `hand-word` treatment for the emphasized word in any new headline instead of a highlighter or underline.

## Images

All raster images are WebP (converted with `cwebp`, quality 85–90). The hero photo is `/ravelfoto.webp` (square, shown as a circle) and the About portrait is `/ravelfoto-large.webp`, a 1080×1350 (4:5) cut-out with hand-drawn doodles that exactly fills the 4:5 portrait frame. Project screenshots live in `public/projects/*.webp`. When adding a JPEG, rotate it upright first if it has an EXIF orientation, then convert.
