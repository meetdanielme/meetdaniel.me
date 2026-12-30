---
version: alpha
name: Daniel Marcinkowski
description: Visual identity for Daniel Marcinkowski's personal website (meetdaniel.me) and overall personal brand identity as used on the live site.
colors:
  base: "#FFFFFF"
  contrast: "#000000"
  primary: "#EAAA00"
  secondary: "#B86E00"
  accent-blue: "#0066E9"
  tertiary: "#F6F6F6"
  subtle-surface: "#EFEFEF"
  muted: "#52525B"
  rule: "#E4E4E7"
  base-dark: "#070707"
  contrast-dark: "#E8E4DA"
  tertiary-dark: "#141414"
  subtle-surface-dark: "#242424"
  muted-dark: "#9C968B"
  rule-dark: "#2D2A24"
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
    fontFamily: Newsreader
    fontSize: 1.2rem
    fontWeight: 450
    lineHeight: 1.4
    letterSpacing: 0em
  nav:
    fontFamily: Newsreader
    fontSize: 1.45rem
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.01em
  action:
    fontFamily: Newsreader
    fontSize: 1.4rem
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0em
  description:
    fontFamily: Newsreader
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  list-description:
    fontFamily: Newsreader
    fontSize: 1.15rem
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  caption:
    fontFamily: Newsreader
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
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
  action:
    textColor: "{colors.contrast}"
    typography: "{typography.action}"
  action-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.contrast}"
    typography: "{typography.action}"
  tag:
    textColor: "{colors.contrast}"
    typography: "{typography.tag}"
  nav-item:
    textColor: "{colors.contrast}"
    typography: "{typography.nav}"
  blockquote:
    backgroundColor: "{colors.base}"
    textColor: "{colors.contrast}"
    typography: "{typography.body-reading}"
  separator:
    backgroundColor: "{colors.rule}"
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
    backgroundColor: "{colors.subtle-surface-dark}"
    textColor: "{colors.contrast-dark}"
    typography: "{typography.code-sm}"
    rounded: "{rounded.md}"
  page-dark:
    backgroundColor: "{colors.base-dark}"
    textColor: "{colors.contrast-dark}"
  link-default-dark:
    textColor: "{colors.contrast-dark}"
---

This is the approved design of `meetdaniel.me`. The styles live in `src/styles/global.css`. The Figma file has not been updated to match, so this file and the site come first where they differ.

## Overview

Simple, with some pop. The palette stays white, black, greys, and gold. The character comes from typography: one text family, Newsreader, from large sharp headlines down to captions, one gold panel per page, and links that behave like a gold highlighter.

Contrast comes from size, colour, and italics, not from a second typeface, bold weights, or boxes.

## Colors

The color system is intentionally compact and semantic.

- **Base (`#FFFFFF`)**: Page background.
- **Contrast (`#000000`)**: Default text and icon color.
- **Primary (`#EAAA00`)**: The accent. See the gold rules below.
- **Secondary (`#B86E00`)**: Kept as a brand token. Not used on the site.
- **Accent Blue (`#0066E9`)**: Kept as a brand token. Not used on the site.
- **Tertiary (`#F6F6F6`)**: Quiet surfaces, such as embeds and a hovered search result. `--surface` in CSS.
- **Subtle Surface (`#EFEFEF`)**: Code. `--subtle` in CSS.
- **Muted (`#52525B`)**: Descriptions, captions, and other secondary text.
- **Rule (`#E4E4E7`)**: Hairlines.

Dark mode gives each of these its own value: a near-black page (`#070707`), warm off-white text (`#E8E4DA`), surfaces at `#141414` and `#242424`, muted text at `#9C968B`, and hairlines at `#2D2A24`. Gold stays the same.

### Gold

Gold on white is about 2:1, so in light mode it is never text and never a thin icon. Use it as:

- a fill with black text or a black icon, such as the gold panel or a highlighted link
- a 3px line under contrast-coloured text: links, the current page, the selected filter
- a marker, such as the edge of a blockquote

Gold text on black is fine in dark mode. In CSS, `--accent-text` resolves to black in light mode and gold in dark mode.

Each page gets at most one gold panel: the latest post on the homepage, the title panel on articles, and the current month on Now. The panel stays gold with black text in dark mode.

Dark mode follows the OS (`prefers-color-scheme: dark`) until someone uses the theme toggle. Both use the same palette, and hierarchy and interactions stay the same.

## Typography

- **Newsreader**: all text. 400 by default, 450 for dates, 500 for small headings, 600 for bold.
- **JetBrains Mono**: code only.

Rules:

- Newsreader is self-hosted with its optical-size axis. Keep `font-optical-sizing: auto` so large titles use the sharp display cut and body text uses the sturdier text cut.
- Load latin and latin-ext, so Polish characters such as those in "Cześć" never fall back to another font. The Polish letters are a 14 KB file of their own in `src/assets/fonts`, cut from the same font, so an ordinary page never needs the 87 KB latin-ext file. If the font version changes, cut them again: `pyftsubset newsreader-latin-ext-opsz-normal.woff2 --unicodes=U+0104-0107,U+0118-0119,U+0141-0144,U+015A-015B,U+0179-017C --layout-features='*' --flavor=woff2`, and the same for italic.
- Body text has no tracking. Only headings and navigation are tightened.
- Descriptions are muted, 1.25rem under a page title and 1.15rem in lists. Captions, the footer, and search results are 1rem, and case-study labels 1.05rem. Nothing goes below 0.95rem except superscript footnote numbers and code: Newsreader has a small x-height.
- Tables use lining, tabular figures.
- The italic file is loaded for tags and for emphasis in articles.
- Titles use `text-wrap: balance`, and descriptions and paragraphs use `text-wrap: pretty`. Titles over 40 characters use the `page-title-long` step, or over 50 in the homepage panel.
- "Newsreader Fallback" is a metric-matched system font, upright and italic, that keeps the page still while fonts load. Re-measure it if the font version changes.

## Layout

Layout is constrained and content-first:

- Main reading width: **660** (content-max token).
- Main column, including panels and hero images: up to **820** (main-max token), or **900** beside the compact sidebar. Article text stays at 660 in both.
- Wide layout width: **1240** (wide-max token). The main column is centred in the space the sidebar leaves.
- Below **900px**, phones and tablets get the header and full-screen menu instead of the sidebar. From 640px the main column is centred at 720px, and the menu at 32rem.

### Mobile menu

The menu is a fixed, opaque layer at `100dvh`, with safe-area padding, and it scrolls when it is taller than the screen. That is not enough on its own: Safari on iOS does not paint fixed layers behind its floating toolbar, so the page would show there. While the menu is open, `body.menu-open` also hides the page and holds it in place. Closing restores the scroll position. Keep both parts.

### Sidebar

The sidebar sits directly on the page background, with no panel. Order: photo and wordmark, search, Home, Blog, Work, About, Uses, Now, Contact Me, then the theme toggle and social links in one quiet row at the bottom.

- Labels are Newsreader at 1.45rem, or 2.1rem in the mobile menu. Icons sit on one column and labels on another. The photo, the name, and the search rule start at the icons' left edge.
- Search is a field, not a page. It is smaller and muted, ruled across its full width, and separated from Home by a large gap in the sidebar, the rail, and the mobile menu. The rule turns gold on focus. Results open beside the sidebar, so the pages stay in sight. In the mobile menu they push the pages down, show titles only, and scroll within a short area.
- Escape clears a query first. The next Escape closes the menu. Results also close on a press outside or when focus moves on, and the number of results is announced politely.
- The current section has `aria-current` and the highlighter line: under the label, or under the icon in the rail. Hover draws the same line in `--mark-soft`, a paler gold. There are no fills behind navigation rows.
- The bottom row is muted. Its chevron collapses and expands the sidebar and points the way the sidebar will move.

It is `position: fixed` at full viewport height, and `.site-grid` reserves its column with padding. Do not make it sticky: the end of the container then pushes it by a fraction of a pixel, and overscroll drags it.

It exists from **900px** and has two states, on `html[data-sidebar]`:

- **Expanded** (272px), the default.
- **Compact** (76px), a rail that appears only when someone chooses it. Icons stay on the same column as in the expanded version. Labels become tooltips on hover and keyboard focus. Social links are hidden.

Rules:

- The toggle saves its choice in `localStorage` under `sidebar-preference`. An inline script in the head applies it before first paint.
- Below 900px there is no sidebar and the saved choice has no effect. The sidebar never opens over the page.
- Search in the rail expands the sidebar and focuses the field, without saving.
- With a coarse pointer, the bottom controls are 44px. Expanded, they take two rows: the two controls, then the social links.
- The width animates for 0.2s when a person toggles it (`html[data-sidebar-moving]`), never on page load, and not with reduced motion.
- On short viewports the photo, rows, and gaps shrink. At 560px high or less the sidebar scrolls.

### Icons

Phosphor Light (MIT), drawn inline by `Icon.astro` from the paths in `src/utils/icons.mjs`, where the licence is kept. Copy in only the icons in use. Strava has no Phosphor icon, so its logo is outlined to the same weight.

Markdown keeps writing icons as `<i class="ri-mail-line" aria-hidden="true"></i>`. `rehype-icons.mjs` swaps them for the matching Phosphor drawing at build time, so add a mapping there before using a new one. The disabled Right Now feature still uses the Remix Icon font. `RightNowStyles.astro` links it and the rest of `right-now.css`, only where the feature renders.

### App icons

Two icons on gold, both Newsreader outlines, so they need no font:

- **"d"**, for browser tabs: `favicon.svg`, with `favicon-96.png` as the fallback.
- **"dan"**, for home screens and installed apps: `apple-touch-icon.png` (512px) and `icon-1024.png`, both also in `site.webmanifest` and drawn from `icon.svg`.

The letters sit against the right edge on purpose. Do not centre them, round the corners, or mark the icons as maskable, because Android would cut into that edge.

All of them are in `public/`. The SVGs are the source: after changing `icon.svg` or `favicon.svg`, render the PNGs again at the same sizes, square and without transparency.

### Lists

Posts and selected work are typographic lists without thumbnails: a metadata line, then a Newsreader title and a grey description. The whole entry is clickable through a stretched title link, and tags are separate links above it. The blog index and tag pages group posts by year. Case studies on the Work page keep their images, because the images show the work.

### Work outline

Experience and education on the Work page are one quiet list, a row per company: years, role, company, and a "Case study" link where one exists. No descriptions, places, earlier titles, logos, boxes, dots, or timeline line. The role is black at 1.2rem and the company is muted. "More details on LinkedIn" closes the experience list and carries the rest.

From a column of 620px a row is one line: years in an 8rem column, then role and company, with the link at the right edge. Below that, on phones and in the narrow column beside the sidebar up to 975px, it is two lines: the role, then company, years, and link. The switch is a container query, because the sidebar makes the screen width misleading. Rows are 44px on one line, the same as the touch area of the link. Years use an en dash on screen and "to" for screen readers, and each link names its company for them.

The facts live in the frontmatter of `src/content/pages/work.md` and are checked by the content schema. `WorkHistory.astro` stops the build if a case study does not exist or is a draft.

### Now

The current month is the gold panel of the page: month and year as the title, the place above it with a map pin, and the notes below in normal text. The archive starts with a list heading, "Previously", with the year links at its right end.

From a column of 620px the year stands in the 8rem column that Work uses, 2.75rem and upright, and sticks while its months scroll by. Below that it is a heading above its months and sticks to the top edge, which is free because the phone header scrolls away. If that header ever becomes sticky, move the year below it. Months are 1.75rem titles without the year, which screen readers still hear, with the place small and muted beside them. Space separates months and a thin line separates years. Subheadings such as "Media" are smaller, muted, and tighter than the notes.

`MonthlyUpdates.astro` draws the page from plain Markdown, which `src/utils/now.ts` sorts and checks. `README.md` explains how to add a month. No collapsing, timeline, cards, or JavaScript.

### Endings

An article ends with "More on [tag]": two posts, date and title only, then "All posts on [tag]". `src/utils/related-posts.ts` explains how the tag is chosen. Without two matches it becomes "More from the blog". A case study ends with the next one, in the order of the Work page, and "Back to Work". Endings use the list styles and need no JavaScript. Keep them free of newsletters, sharing buttons, images, reading statistics, and author boxes.

### Metadata line

Dates and tags share one line above the title, in the gold panels, the lists, and case-study headers (`MetaLine.astro`). Both are Newsreader at 1.2rem on one baseline: the date upright, the tags italic with a thin separator between them. "Last updated" on pages is set like the date. In an article, "Updated" is a separate, quieter line at the foot of the gold panel, in softened black at over 5:1. It only shows when the day differs from the publish date. On phones, tags wrap below the date as a group. The line sits close to list titles, and 20px (phones) to 28px (desktop) above the large title in a gold panel.

Tags are never outlined chips, which crowd the title and look like buttons.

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
- Keep the main subject inside a generous central safe area. Blog lists show no thumbnails, but social sharing and RSS readers use the hero image and may crop its edges.
- Avoid placing faces, device edges, logos, or essential interface details close to the frame boundary.
- The image should remain recognisable at small card size and still have enough detail for the full article view.
- Prefer a real photograph or purposeful editorial composition over a generic stock image.
- Older hero images are historical content, not strict visual references. Use the recent 2025–2026 images as the stronger style signal.

### Delivery

Hero images, case-study thumbnails, and the sidebar portrait are served as WebP in several widths through `srcset`, made at build time from the originals in `public/`. `src` stays the original, which the lightbox and social previews use. The main image of a page is never lazy-loaded.

## Social Previews

A post, case study, or page without an image in its front matter is shared as a card, even when its text has images: 1200 × 630, black Newsreader on gold, like the title panel of an article. The date is upright and up to three tags are italic, with thin dividers between them. Posts show both, case studies only tags, and pages neither. The title is as large as its length allows, at most four lines. "Daniel Marcinkowski" stands at the bottom left and a thin arrow at the bottom right.

The homepage, the lists, and everything else share the universal card: "Meet, Daniel (me)" and "meetdaniel.me", without an arrow. An image in the front matter always comes before a card.

The cards use static cuts of Newsreader in `src/assets/fonts` (display at optical size 72, text and italic at 24), because the renderer cannot read the variable font. Make them again with `fonttools` if the font version changes.

## Elevation & Depth

Depth is mostly flat. Hierarchy should come from:

1. Type scale and weight.
2. Spacing and grouping.
3. Subtle surface-tone shifts (`tertiary`, `subtle-surface`).

Avoid heavy shadows or neumorphic effects. Keep emphasis semantic and typographic.

## Shapes

The shape language is practical and soft-cornered where interactive:

- Actions, tags, filters, and code copy have no box.
- Inline code chips use a light rounding (`rounded.sm`).
- Larger code surfaces use `rounded.md`.
- The gold panel and hero images use `rounded.lg` (16px). Images inside text use `rounded.md`.
- Icon buttons and social links are round, and fill with gold on hover.

## Components

Component behavior should follow these patterns across light and dark modes:

- **Highlighter:** one idea for every link. Contrast-coloured text over a 3px gold line that grows into a full gold highlight with black text on hover, press, and keyboard focus. The line is a background image, not `text-decoration`, so descenders do not break it and it follows wrapped lines. The fill is one layer: side space comes from padding cancelled by a negative margin, never from a `box-shadow`, which rounds differently and notches the corners. Colours come from `--mark` and `--mark-text`.
- **Hover and touch:** never put hover styles behind `@media (hover: hover)`, which is false on an iPad with a trackpad. `Base.astro` sets `html[data-pointer="touch"]` while a finger is in use, and hover rules start with `:where(:root:not([data-pointer="touch"]))`, so nothing stays highlighted after a tap.
- **On the gold panel:** the highlighter is black, with gold text on hover.
- **Title links:** no line at rest. A 4px line draws from the left on hover.
- **Tags:** no line at rest, the full highlight on hover. The tag index uses the same style, larger.
- **Filters:** one line of italic tags, muted. The selected one is full text colour over the highlighter line, with `aria-current="page"`, no box, and no bold, so switching never moves the row.
- **Actions (`.btn`):** the only button style, for calls to action, project links, back links, and "View all". A line of Newsreader at 1.4rem with a fine icon and the highlighter, so it reads as more than a body link. They share a baseline, with 2.5rem between them. The primary action comes first and has a 5px line instead of 3px. Hover, press, and focus fill it like any link.
- **Text selection:** gold with black text, or black with gold text on the gold panel.
- **Focus:** a 2px contrast-coloured outline, black on the gold panel. It never changes the shape of the control. Round icon buttons draw it inside the circle, so it clears the site name at 320px. "Skip to content" is the first thing the keyboard reaches.
- **Lightbox:** loads the original image, never narrower than on the page. It fills the screen on phones, and a tall image scrolls. The close button is a black disc with a white ring and icon, so it shows on any image.
- **Dark mode shell:** page background near-black, text and icons off-white.
- **Blockquotes:** Newsreader italic with a 3px gold edge and no fill.
- **Metrics and case details:** a hairline above, small grey labels, no boxes.
- **Separators:** a 1px line in the `rule` colour; a quiet divider, not a focal line.
- **Code blocks:** lines never wrap. They scroll sideways inside the block while Copy stays in its corner.
- **Code:** mono text in the text colour on the subtle surface, in both themes. In dark mode the syntax colours are dropped, because they are made for a light background.

## Do's and Don'ts

**Do**

- Keep contrast high and visual hierarchy simple.
- Use gold as a fill, a thick underline, or a marker.
- Keep tap targets at 44px or more on mobile. Text-sized links get there with an invisible `::before` area.
- Follow the OS theme until someone chooses one.
- Preserve generous spacing and readable line-height for long-form text.
- Keep hover/focus states clear but understated.

**Don't**

- Replace brand gold with unrelated accents.
- Add heavy shadows, glossy effects, or decorative noise.
- Lower the contrast of dark mode (off-white text on a near-black page).
- Use gold as text or as a thin icon on a light background.
- Use parentheses or brackets as decoration.
- Add more than one gold panel to a page.
- Put tags, filters, or secondary links in boxes.
- Put actions in boxes or pills.
- Add a second text typeface.
