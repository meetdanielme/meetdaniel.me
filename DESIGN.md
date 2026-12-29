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
  sidebar: 224px
  wide-max: 1220px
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
    backgroundColor: "{colors.primary}"
    textColor: "{colors.contrast}"
    typography: "{typography.body-bold}"
    rounded: "{rounded.md}"
    padding: 0.67em
  button-primary-hover:
    backgroundColor: "{colors.contrast}"
    textColor: "{colors.contrast-dark}"
  button-primary-active:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.contrast}"
  button-outline:
    backgroundColor: "{colors.base}"
    textColor: "{colors.contrast}"
    rounded: "{rounded.md}"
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

Simple, with some pop. The palette stays white, black, greys, and gold. The character comes from typography: large Newsreader headlines set against small, plain Figtree, and one gold panel per page.

Contrast comes from size and typeface, not from bold weights, boxes, or icons.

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

- a fill with black text, such as the gold panel or a primary button
- a 3px underline, offset 5px, under contrast-coloured link text
- a marker, such as the current page in the navigation or the edge of a blockquote

Gold text on black is fine in dark mode. In CSS, `--accent-text` resolves to black in light mode and gold in dark mode.

Each page gets at most one gold panel: the latest post on the homepage, and the title panel on articles. The panel stays gold with black text in dark mode.

Dark mode is automatically triggered by OS preferences (`prefers-color-scheme: dark`) and inverts the page shell while keeping hierarchy and interaction semantics consistent.

## Typography

- **Newsreader** (400, or 500 at small sizes): site name, page titles, post and case-study titles, headings inside articles, long-form body, and metric values.
- **Figtree**: navigation, dates, tags, buttons, captions, descriptions, tables, forms, and other UI.
- **JetBrains Mono**: code.

Rules:

- Newsreader is self-hosted with its optical-size axis. Keep `font-optical-sizing: auto` so large titles use the sharp display cut and body text uses the sturdier text cut.
- Load latin and latin-ext, so Polish characters such as those in "Cześć" never fall back to another font.
- Newsreader sets its own letter-spacing everywhere. The small positive tracking on `body` is for Figtree only.
- Titles use `text-wrap: balance`. Titles over 40 characters use the `page-title-long` step, or over 50 in the homepage panel.
- "Newsreader Fallback" and "Figtree Fallback" are metric-matched system fonts that keep the page still while fonts load. Re-measure them if a font version changes.

## Layout

Layout is constrained and content-first:

- Main reading width: **660** (content-max token).
- Main column, including panels and hero images: up to **820** (main-max token).
- Wide layout width: **1220** (wide-max token).
- The sidebar appears from **900px**. Below that, the header and full-screen menu take over, so tablets in portrait get a full reading column.

### Sidebar

The sidebar sits directly on the page background, with no panel and no divider. Everything is left-aligned, in this order: photo, wordmark, navigation, search, then contact, social links, and the theme toggle at the bottom.

- Navigation is plain text without icons. Home, Blog, Work, and About are larger and semibold. Uses and Now are smaller and grey.
- The current section has a gold underline and `aria-current`. Nothing else in the sidebar uses gold at rest.
- On short viewports the photo and gaps shrink, and the sidebar scrolls if it still does not fit.

### Lists

Posts and selected work are typographic lists without thumbnails: a Figtree date or label on the left, then a Newsreader title and a grey description. The whole entry is clickable. The blog index and tag pages group posts by year. Case studies on the Work page keep their images, because the images show the work.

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

- Primary and outline buttons use `rounded.md` (8px), matching Figma components.
- Inline code chips use a light rounding (`rounded.sm`).
- Larger code surfaces use `rounded.md`.
- The gold panel and hero images use `rounded.lg` (16px).
- Social icon carriers may use pill/circle treatments where needed.

## Components

Component behavior should follow these patterns across light and dark modes:

- **Links in copy:** contrast-coloured text with a 3px gold underline. On hover, a gold fill with black text. The same in both themes.
- **Title links:** no underline at rest, gold underline on hover. Black underline on the gold panel.
- **Tags:** plain grey Figtree text. Filters and the tag index use outlined pills, and the selected filter is filled with the contrast colour.
- **Buttons:** primary gold fill with black text, inverting on hover and focus. Secondary is outlined and turns gold on hover.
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
- Keep tap targets at 44px or more on mobile.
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
