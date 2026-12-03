---
name: Laurentius Nicholas
description: A Swiss grid poster for an iOS and AI engineer's portfolio; the grid, the numerals and the name are the structure.
colors:
  ultramarine: "#1b2fd1"
  ultramarine-deep: "#1426b0"
  on-ultramarine: "#ffffff"
  on-ultramarine-soft: "#d6dbff"
  paper: "#f3f3f0"
  ink: "#121212"
  ink-soft: "#3d3d3b"
  hairline: "rgb(18 18 18 / 0.28)"
  grid-line: "rgb(18 18 18 / 0.06)"
typography:
  display:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "clamp(64px, 12vw, 176px)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.04em"
  statement:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "clamp(28px, 3.9vw, 56px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  heading:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "clamp(26px, 2.8vw, 40px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "clamp(21px, 1.9vw, 28px)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "clamp(17px, 1.4vw, 21px)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.55
rounded:
  none: "0px"
spacing:
  rule: "2px"
  gutter-mobile: "16px"
  gutter: "24px"
  margin-mobile: "16px"
  margin: "48px"
  section: "clamp(96px, 12vw, 176px)"
components:
  action-primary:
    backgroundColor: "{colors.on-ultramarine}"
    textColor: "{colors.ultramarine}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "64px"
  action-primary-hover:
    backgroundColor: "{colors.on-ultramarine-soft}"
    textColor: "{colors.ultramarine}"
  action:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.on-ultramarine}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "64px"
  action-hover:
    backgroundColor: "{colors.ultramarine-deep}"
    textColor: "{colors.on-ultramarine}"
  ultramarine-field:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.on-ultramarine}"
    rounded: "{rounded.none}"
    padding: "32px 40px 0"
  project-row:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "16px 0 18px"
  nav-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "72px"
---

# Design System: Laurentius Nicholas

## Overview

**Creative North Star: "The Swiss Grid Poster"**

The site is built like an International Typographic Style poster. A faint 12-column grid is drawn behind every page, and every element sits on it: the name at collision scale, flush left, with its second line indented exactly three columns; numbered sections hung from 2px ink rules; and a single ultramarine field that takes over whole regions of the grid rather than decorating small parts. Structure carries the identity. There are no images in the chrome, no ornament and no second typeface.

Density is poster-like. A few things are very large (the name, the role line, the contact email) and everything else is set small and precise. Hierarchy comes from scale jumps, weight (800 against 400) and position on the grid, never from color variety or depth. The page is flat paper and ink, with ultramarine as the only voice.

Motion is authored once and then gets out of the way. On load the grid lines draw downward and the name sets in from below its baseline. Section numerals wipe in as they scroll into view. With reduced motion the page is static and fully visible.

**Key Characteristics:**
- One visible 12-column grid (4 on phones) shared by every page and every component.
- One neo-grotesk family (Hanken Grotesk), flush left, set tight at display sizes.
- One accent, ultramarine, used either as a full field or as a numeral color, never as a tint.
- 2px ink rules as the main structural device; 1px hairlines between list rows.
- Hard edges everywhere: no radius, shadow, gradient or blur.
- Two-digit numerals (01, 02...) index sections, projects and case-study chapters.

## Colors

Paper, ink and one ultramarine. The accent shows up as large solid fields or as small numerals, and nothing in between.

### Primary
- **Ultramarine** (`ultramarine`): the hero field (columns 8–12 on desktop), the full-bleed contact close, the next-project band on case studies, all section and index numerals on paper, list markers in case studies, research result figures, and text selection.
- **Deep Ultramarine** (`ultramarine-deep`): hover state only, for secondary action cells sitting on the ultramarine field.

### Neutral
- **Uncoated Paper** (`paper`): the page background and theme color. Also the text color of the skip link.
- **Press Ink** (`ink`): all body text, the 2px rules, the nav underline rule, focus outlines on paper, the scrollbar thumb.
- **Soft Ink** (`ink-soft`): secondary text on paper, such as project card lines, organisation names and the research publisher line.
- **Hairline** (`hairline`): 1px dividers between project rows, experience and research entries, case-study meta rows and stack group headings.
- **Grid Line** (`grid-line`): the 1px column borders of the fixed background grid. Barely visible on purpose.

### On Ultramarine
- **White** (`on-ultramarine`): text, 2px rules and focus outlines on the field; the fill of the primary action cell.
- **Pale Ultramarine** (`on-ultramarine-soft`): secondary text on the field (lede, footer), section numerals on the field, and the hover fill of the primary action cell.

### Named Rules
**The One Field Rule.** Ultramarine is applied as a solid region aligned to the grid (a column span or full bleed), or as the color of a numeral. It is never used as a tint, a gradient, a border accent on paper, or a background behind a small chip.

**The Paired Ink Rule.** Text on ultramarine uses only white or pale ultramarine. Text on paper uses only ink, soft ink, or ultramarine for numerals and figures.

## Typography

**Display Font:** Hanken Grotesk Variable (with Helvetica Neue, Helvetica, Arial)
**Body Font:** Hanken Grotesk Variable (same family)

**Character:** A single neo-grotesk set flush left. At display sizes it is weight 800 with tight negative tracking, so the letters nearly touch like poster type. At text sizes it is regular weight and loose enough to skim comfortably.

### Hierarchy
Seven type roles, defined once as `--text-*` custom properties in `src/styles/global.css`. Every font-size on the site uses one of them.

- **Display** (`--text-display`; 800, clamp(64px, 12vw, 176px), line-height 0.86, -0.04em): the name on the home page, case-study names and the 404 numeral. On phones (below 768px) the home-page name alone is set at clamp(64px, 18vw, 176px) so it fills the width; this is the only font-size outside the seven roles.
- **Statement** (`--text-statement`; 800, clamp(28px, 3.9vw, 56px), line-height 0.95–1.08, -0.035em): the ultramarine role line in the hero, the About statement, the contact email and the next-project title.
- **Heading** (`--text-heading`; 800, clamp(26px, 2.8vw, 40px), 1, -0.03em): section heads hung from a 2px rule (numeral in columns 1–3, title from column 4; the hero's 01 Projects head puts its numeral in the index's number column so it lines up with the rows), case-study chapter heads, the case-study type line and the 404 heading.
- **Title** (`--text-title`; 700, clamp(21px, 1.9vw, 28px), 1.1, -0.025em): project index rows, experience titles and paper titles (-0.02em, 1.15–1.2). Two-digit numerals in the project index and on case-study pages use the same size at weight 800, -0.03em, tabular.
- **Lead** (`--text-lead`; 400, clamp(17px, 1.4vw, 21px), 1.5): the hero lede (42ch), the case-study summary and the 404 text. Stack items use it at 600, -0.015em, 1.4.
- **Body** (`--text-body`; 400, 17px, 1.55): all running text, including case-study prose in columns 4–10, project card lines, experience and research text, organisation names, meta values (1.45) and action-cell labels (700). The nav mark is Body at 800. Measure is capped at 65ch for reading text.
- **Label** (`--text-label`; 700, 15px): stack group headings, the meta table terms, nav links (500, numerals 700 in ultramarine), dates and venues (600), tags (600), the footer and the back link. Labels are sentence case and not letter-spaced.

### Named Rules
**The Seven Roles Rule.** Every font-size is one of the seven `--text-*` roles. A new element takes the role that matches its job rather than a new size. The phone hero name is the one documented exception.

**The Single Family Rule.** Everything is set in Hanken Grotesk. Contrast comes from size and weight (400 to 800), never from a second typeface.

**The Tight Display Rule.** Title and larger are tracked negative (-0.02em to -0.04em) with line-height between 0.85 and 1.2. Lead, Body and Label use default tracking.

## Layout

There is one grid for the whole site. Desktop has 12 columns with a 24px gutter and 48px outer margin. Below 768px it drops to 4 columns with 16px gutter and margin. Every section is a `grid-12` container, and nested lists use subgrid so that rows line up with the page columns. The grid is drawn on screen by a fixed overlay of 1px column borders behind the content.

- **Hero (desktop):** the name spans all columns, and its second line is indented three columns. Below it, columns 1–7 hold the "01 Projects" index and columns 8–12 hold the ultramarine field with the role line, lede and a three-cell action bar flush to the field's bottom edge. On phones the field stacks above the index.
- **Section rhythm:** sections are separated by clamp(96px, 12vw, 176px) and have 32px row gaps inside. A section head spans the full width, with the numeral in columns 1–3 and the title from column 4.
- **About:** the section head and the Statement only, set across columns 1–10. No supporting paragraphs.
- **Entry rows:** the label or period sits in columns 1–3, the main text in columns 4–7 (or 4–10 when wide), and supporting text in columns 8–12.
- **Case studies:** the numeral sits in column 1 and the name from column 2. The summary takes columns 2–8 and the meta table columns 9–12. Prose uses columns 4–10 and images columns 2–12.
- **Closes:** the contact section and the next-project band run full-bleed in ultramarine and use the same inner grid.

### Named Rules
**The Three-Column Indent Rule.** Second lines of the name and the bodies of section and chapter heads start at column 4. On phones that offset is one column. It is the site's signature alignment.

## Elevation & Depth

The system is completely flat. Depth comes from only two things: the contrast between the paper and ultramarine planes, and the weight of the rules (2px structural, 1px hairline). Hover and focus are shown with underlines, color changes, arrow nudges and dimming the sibling rows, never by lifting anything.

### Named Rules
**The Flat Poster Rule.** No box-shadow, no gradient, no backdrop blur, at rest or in any state.

## Shapes

Every corner is square (0px radius). Borders are either 2px solid rules in ink on paper (or white on ultramarine) that open a section, frame a meta table or divide action cells, or 1px hairlines between list rows. Icons are drawn arrows on a 20px box with a 2px stroke and square line caps, so they match the rules. The case-study list marker is a square.

### Named Rules
**The Rule-Led Rule.** Every heading that opens a section hangs from a 2px rule across its full width. Rules divide content, and no content sits inside boxes.

## Components

### Action Bar
Blunt, full-width cells that sit on the ultramarine field.
- **Shape:** a 3-column grid of square cells, 64px high, with a 2px white rule across the top and between cells. On phones the cells stack vertically at 52px high and the rules turn horizontal.
- **Primary (first cell):** filled white with ultramarine text, Body at weight 700, and the label and arrow pushed to opposite ends with 18px inline padding.
- **Secondary cells:** white text on the field.
- **Hover / Focus:** the primary cell fills pale ultramarine and the others fill deep ultramarine, over 160ms. The arrow nudges 2px in its own direction. Focus shows a 2px white outline with 3px offset.

### Project Index (signature)
Identical numbered rows, where pointing at one strikes it forward.
- **Anatomy:** a 64px numeral column (44px on phones), then the body (a Title "Name: Type", one soft-ink Body card line capped at 66ch, and a row of Label tags at 600), then a 24px right arrow.
- **Dividers:** a 1px hairline under each row and a 2px ink rule above the list.
- **Hover / Focus:** the other rows dim to 32% opacity, the title gets a 2px underline, and the arrow moves 4px right and turns ultramarine, over 240ms with expo-out easing. Reduced motion removes the transitions.

### Section Head
- A full-width 2px rule in the current text color, with 14px space above the text. The two-digit numeral sits in columns 1–3, in ultramarine on paper or pale ultramarine on the field, and the title starts at column 4. The numeral wipes in from the left on scroll.

### Navigation
- A 72px bar sitting on a 2px ink rule. The short name mark (Body at 800) takes columns 1–3 and the numbered links (01 Projects ... 06 Contact) are spread across columns 5–12. Links are Label size; numerals are ultramarine 700 and labels are ink 500, underlined on hover. On phones the mark sits above a 3-column grid of links.

### Entry Rows
- Experience and research entries use the page subgrid: the period or venue sits in columns 1–3 (Label at 600), the title in columns 4–7 (Title), and the Body text in columns 8–12, with 1px hairlines between rows. Research figures are set in ultramarine 700 with tabular numerals.

### Next-Project Band
- A full-bleed ultramarine band closing each case study. It opens with a 2px white rule, has the next title in Statement and a 32px arrow. On hover the title gets a 3px underline and the arrow moves 6px right.

## Do's and Don'ts

### Do:
- **Do** place every element on the 12/4-column grid and use subgrid for nested rows.
- **Do** hang each section and case-study chapter from a 2px rule, with a two-digit ultramarine numeral in columns 1–3.
- **Do** use ultramarine as a whole grid-aligned field or as a numeral, and keep text on it white or pale ultramarine.
- **Do** keep every corner square and every surface flat.
- **Do** show interaction with underlines (2–3px at display sizes), arrow nudges of 2–6px, and sibling dimming, using cubic-bezier(0.16, 1, 0.3, 1) over 160–240ms.
- **Do** skip all motion under prefers-reduced-motion, leaving the content visible and static.

### Don't:
- **Don't** round corners, add shadows, gradients or blur, or put content in cards.
- **Don't** add a second typeface or a second accent hue.
- **Don't** tint ultramarine into washes or use it as a thin border or chip background on paper.
- **Don't** add uppercase letter-spaced labels or kickers above headings. The numeral is the only lead-in.
- **Don't** use icon glyphs other than the square-cap 2px arrow set.
