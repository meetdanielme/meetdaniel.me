---
version: alpha
name: Daniel Marcinkowski
description: Visual identity for Daniel Marcinkowski's personal website (meetdaniel.me) and overall personal brand identity based on Figma brand tokens and current production behavior of meetdaniel.me.
colors:
  base: "#FFFFFF"
  contrast: "#000000"
  primary: "#EAAA00"
  secondary: "#B86E00"
  accent-blue: "#0066E9"
  tertiary: "#F6F6F6"
  subtle-surface: "#EFEFEF"
  base-dark: "#000000"
  contrast-dark: "#FFFFFF"
  muted-hover-dark: "#CCCCCC"
  code-dark-surface: "#2E2E2E"
typography:
  page-title:
    fontFamily: Newsreader
    fontSize: clamp(2.75rem, 6vw, 5.25rem)
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.035em
  page-title-long:
    fontFamily: Newsreader
    fontSize: clamp(2.5rem, 5vw, 4.25rem)
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -0.03em
  list-title:
    fontFamily: Newsreader
    fontSize: clamp(1.65rem, 3vw, 2.1rem)
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.02em
  wordmark:
    fontFamily: Newsreader
    fontSize: 1.75rem
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -0.025em
  article-h2:
    fontFamily: Newsreader
    fontSize: clamp(2rem, 4vw, 2.3rem)
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.025em
  article-h3:
    fontFamily: Newsreader
    fontSize: 1.75rem
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.02em
  article-h4:
    fontFamily: Newsreader
    fontSize: 1.35rem
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.01em
  body-reading:
    fontFamily: Newsreader
    fontSize: clamp(1.2rem, 1.1rem + 0.4vw, 1.3rem)
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  tag:
    fontFamily: Newsreader
    fontSize: 1.2rem
    fontStyle: italic
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  date:
    fontFamily: Figtree
    fontSize: 1.05rem
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: 0.01em
  button:
    fontFamily: Newsreader
    fontSize: 1.2rem
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0em
  body-md:
    fontFamily: Figtree
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.01em
  body-bold:
    fontFamily: Figtree
    fontSize: 1rem
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.01em
  caption-sm:
    fontFamily: Figtree
    fontSize: 0.9rem
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0.01em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.95rem
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 16px
  pill: 9999px
spacing:
  xs: 0.44rem
  sm: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  section-gap: 1.5rem
  content-max: 660px
  main-max: 820px
  main-max-compact: 900px
  sidebar: 272px
  sidebar-compact: 76px
  wide-max: 1240px
components:
  body-text:
    textColor: "{colors.contrast}"
    typography: "{typography.body-reading}"
  link-default:
    textColor: "{colors.contrast}"
    typography: "{typography.body-reading}"
  link-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.contrast}"
  site-title:
    textColor: "{colors.contrast}"
    typography: "{typography.wordmark}"
  gold-panel:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.contrast}"
    typography: "{typography.page-title}"
    rounded: "{rounded.lg}"
  button-primary:
    backgroundColor: "{colors.contrast}"
    textColor: "{colors.base}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 0.6rem 1.6rem
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.contrast}"
  button-secondary:
    textColor: "{colors.contrast}"
    typography: "{typography.button}"
  tag:
    textColor: "{colors.contrast}"
    typography: "{typography.tag}"
  tag-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.contrast}"
    typography: "{typography.tag}"
  nav-icon-current:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.contrast}"
  blockquote:
    backgroundColor: "{colors.base}"
    textColor: "{colors.contrast}"
    typography: "{typography.body-reading}"
  separator:
    backgroundColor: "{colors.tertiary}"
    height: 1px
  code-inline:
    backgroundColor: "{colors.subtle-surface}"
    textColor: "{colors.contrast}"
    typography: "{typography.code-sm}"
    rounded: "{rounded.sm}"
  code-block:
    backgroundColor: "{colors.subtle-surface}"
    textColor: "{colors.contrast}"
    typography: "{typography.code-sm}"
    rounded: "{rounded.md}"
  code-block-dark:
    backgroundColor: "{colors.code-dark-surface}"
    textColor: "{colors.contrast-dark}"
    typography: "{typography.code-sm}"
    rounded: "{rounded.md}"
  page-dark:
    backgroundColor: "{colors.base-dark}"
    textColor: "{colors.contrast-dark}"
  link-default-dark:
    textColor: "{colors.contrast-dark}"
---

> **Status: exploration.** This file describes the Newsreader redesign on the `redesign/newsreader` branch. It is not the approved brand direction, is not live on `meetdaniel.me`, and has not been synced back to Figma. The approved version is the one on `main`.

## Overview

Simple, with some pop. The palette stays white, black, greys, and gold. The character comes from typography: large Newsreader headlines set against small, plain Figtree, one gold panel per page, and links that behave like a gold highlighter.

Contrast comes from size and typeface, not from bold weights or boxes.

## Colors

The color system is intentionally compact and semantic.

- **Base (`#FFFFFF`)**: Primary page background and card surfaces.
- **Contrast (`#000000`)**: Default text and icon color.
- **Primary (`#EAAA00`)**: The accent. See the gold rules below.
- **Secondary (`#B86E00`)**: Pressed state of filled icon buttons only. Never text.
- **Accent Blue (`#0066E9`)**: Kept as a brand token. Not used on the site.
- **Tertiary (`#F6F6F6`)**: Quiet separators and subtle structural surfaces.
- **Subtle Surface (`#EFEFEF`)**: Inline code and neutral UI fills.
- **Dark Mode Core (`#000000` / `#FFFFFF`)**: Inverted base/contrast pair for global dark mode.
- **Dark Mode Muted Hover (`#CCCCCC`)**: Gentle hover state in dark contexts.
- **Code Dark Surface (`#2E2E2E`)**: Dark mode code containers.

### Gold

Gold on white is about 2:1, so in light mode it is never text and never a thin icon. Use it as:

- a fill with black text or a black icon, such as the gold panel or a highlighted link
- a 3px line under contrast-coloured link text
- a marker, such as the fill behind the current page's icon or the edge of a blockquote

Gold text on black is fine in dark mode. In CSS, `--accent-text` resolves to black in light mode and gold in dark mode.

Each page gets at most one gold panel: the latest post on the homepage, and the title panel on articles. The panel stays gold with black text in dark mode.

Dark mode is automatically triggered by OS preferences (`prefers-color-scheme: dark`) and inverts the page shell while keeping hierarchy and interaction semantics consistent.

## Typography

- **Newsreader** (400, or 500 at small sizes): site name, page titles, post and case-study titles, headings inside articles, long-form body, tags, buttons, and metric values.
- **Figtree**: navigation, dates, captions, descriptions, tables, forms, and other UI.
- **JetBrains Mono**: code.

Rules:

- Newsreader is self-hosted with its optical-size axis. Keep `font-optical-sizing: auto` so large titles use the sharp display cut and body text uses the sturdier text cut.
- Load latin and latin-ext, so Polish characters such as those in "Cześć" never fall back to another font.
- Newsreader sets its own letter-spacing everywhere. The small positive tracking on `body` is for Figtree only.
- The italic file is loaded for tags and for emphasis in articles.
- Titles use `text-wrap: balance`, and descriptions and paragraphs use `text-wrap: pretty`. Titles over 40 characters use the `page-title-long` step, or over 50 in the homepage panel.
- "Newsreader Fallback" and "Figtree Fallback" are metric-matched system fonts that keep the page still while fonts load. Re-measure them if a font version changes.

## Layout

Layout is constrained and content-first:

- Main reading width: **660** (content-max token).
- Main column, including panels and hero images: up to **820** (main-max token), or **900** beside the compact sidebar. Article text stays at 660 in both.
- Wide layout width: **1240** (wide-max token). The main column is centred in the space the sidebar leaves.
- Below **768px**, the header and full-screen menu replace the sidebar.

### Sidebar

The sidebar sits directly on the page background, with no panel. Order: photo and wordmark, search, Home, Blog, Work, About, Uses, Now, Contact Me, then the theme toggle and social links in one quiet row at the bottom.

- Every row has the same weight, size, and colour, a line icon on one column, and its label on another. Icons keep the icon font's normal weight.
- Search is the first row of the same list. A hairline under its label column is what marks it as a field. It turns gold on focus.
- The current section has a rounded gold fill behind its icon and `aria-current`. It looks the same in the full sidebar, the rail, and the mobile menu. Nothing else in the sidebar uses gold at rest.

It has two states, on `html[data-sidebar]`:

- **Expanded** (272px), the default from **1100px**.
- **Compact** (76px), a rail and the default from 768px to 1099px. Icons stay on the same column as in the expanded version. Labels become tooltips on hover and keyboard focus. Social links are hidden.

Rules:

- The toggle saves its choice in `localStorage` under `sidebar-preference`. An inline script in the head applies it before first paint.
- A saved choice applies from **900px**, where both versions fit. From 768px to 899px the page starts with the rail, and expanding opens the sidebar over the page until Escape or a click outside. That is not saved.
- Search in the rail expands the sidebar and focuses the field, also without saving.
- The width animates for 0.2s, unless reduced motion is on.
- On short viewports the photo, rows, and gaps shrink. At 560px high or less the sidebar scrolls.

### Lists

Posts and selected work are typographic lists without thumbnails: a metadata line, then a Newsreader title and a grey description. The whole entry is clickable through a stretched title link, and tags are separate links above it. The blog index and tag pages group posts by year. Case studies on the Work page keep their images, because the images show the work.

### Metadata line

Dates and tags share one line above the title, in the gold panels, the lists, and case-study headers (`MetaLine.astro`). The date is Figtree semibold in full text colour. An "Updated" date is regular weight. Tags are Newsreader italic with a thin separator between them. On phones, tags wrap below the date as a group. The line sits close to list titles, and 20px (phones) to 28px (desktop) above the large title in a gold panel.

Outlined chips were tested for tags and rejected: they crowd the title and look like buttons.

## Blog Hero Images

The blog archive contains a mix of photography, product shots, screenshots, composites, and illustrations. Older imported posts vary widely in format, including portrait screenshots and extra-wide banners. More recent hero images establish the direction to follow.

### Typical style

- **Editorial and personal:** Images should feel like part of an independent technology and lifestyle publication, not a generic corporate campaign.
- **Directly related to the article:** Feature the device, app, place, activity, or personal moment at the centre of the story.
- **One clear focal point:** Prefer a single dominant subject or a small, deliberately arranged group of objects.
- **Clean composition:** Use uncluttered surfaces, generous negative space, and simple backgrounds. Centred or balanced framing is common.
- **Restrained colour:** Neutral whites, blacks, greys, and warm natural tones dominate. Product or interface colours can provide the accent.
- **Natural texture and lighting:** Photography often uses daylight, warm indoor light, or subdued high-contrast light rather than glossy studio effects.
- **Technology in context:** Devices and software may appear as real desk scenes, close product photographs, clean interface compositions, or screenshots placed in simple mockups.
- **Human when relevant:** Personal essays can use candid portraits, documentary-style photographs, or simple hand-drawn illustration.
- **Minimal embedded text:** Do not add the article title to the image. Incidental interface or brand text is acceptable when it belongs to the photographed subject.

### Format and composition

- Create new blog hero images at **2000 × 1047 px** (**1.91:1**) where possible.
- Keep the main subject inside a generous central safe area. Blog lists no longer show thumbnails, but hero images are still used for social sharing and RSS, which may crop the edges.
- Avoid placing faces, device edges, logos, or essential interface details close to the frame boundary.
- The image should remain recognisable at small card size and still have enough detail for the full article view.
- Prefer a real photograph or purposeful editorial composition over a generic stock image.
- Older hero images are historical content, not strict visual references. Use the recent 2025–2026 images as the stronger style signal.

## Elevation & Depth

Depth is mostly flat. Hierarchy should come from:

1. Type scale and weight.
2. Spacing and grouping.
3. Subtle surface-tone shifts (`tertiary`, `subtle-surface`, `code-dark-surface`).

Avoid heavy shadows or neumorphic effects. Keep emphasis semantic and typographic.

## Shapes

The shape language is practical and soft-cornered where interactive:

- Primary buttons and code copy use a full pill. Secondary buttons have no box.
- The current page's icon fill uses 10px.
- Inline code chips use a light rounding (`rounded.sm`).
- Larger code surfaces use `rounded.md`.
- The gold panel and hero images use `rounded.lg` (16px).
- Social icon carriers may use pill/circle treatments where needed.

## Components

Component behavior should follow these patterns across light and dark modes:

- **Highlighter:** one idea for every link. Contrast-coloured text over a 3px gold line that grows into a full gold highlight with black text on hover. The line is a background image, not `text-decoration`, so descenders do not break it and it follows wrapped lines. The fill is one layer: side space comes from padding cancelled by a negative margin, never from a `box-shadow`, which rounds differently and notches the corners. Colours come from `--mark` and `--mark-text`.
- **On the gold panel:** the highlighter is black, with gold text on hover.
- **Title links:** no line at rest. A 4px line draws from the left on hover.
- **Tags:** no line at rest, the full highlight on hover. Filters and the tag index use the same style, larger. The selected filter keeps the highlight and is semibold.
- **Primary button:** contrast fill with base-coloured Newsreader text, so black in light mode and off-white in dark mode. Gold with black text on hover and focus.
- **Secondary button, back links, "View all" links:** a Newsreader text link with the highlighter, plus an icon or arrow where useful.
- **Text selection:** gold with black text, or black with gold text on the gold panel.
- **Focus:** a 2px contrast-coloured outline, black on the gold panel.
- **Dark mode shell:** page background near-black, text and icons off-white.
- **Blockquotes:** Newsreader italic with a 3px gold edge and no fill.
- **Metrics and case details:** a hairline above, small grey labels, no boxes.
- **Separators:** light tertiary rule; quiet divider, not a focal line.
- **Code (light):** subtle-surface background, black mono text.
- **Code (dark):** dark neutral background, white mono text.

## Do's and Don'ts

**Do**

- Keep contrast high and visual hierarchy simple.
- Use gold as a fill, a thick underline, or a marker.
- Keep tap targets at 44px or more on mobile. Text-sized links get there with an invisible `::before` area.
- Respect the OS-driven dark-mode inversion behavior.
- Preserve generous spacing and readable line-height for long-form text.
- Keep hover/focus states clear but understated.

**Don't**

- Replace brand gold with unrelated accents.
- Add heavy shadows, glossy effects, or decorative noise.
- Remove dark-mode contrast safeguards (white text on black shell).
- Use gold as text or as a thin icon on a light background.
- Use parentheses or brackets as decoration.
- Add more than one gold panel to a page.
- Put tags or secondary links in boxes.
