---
name: ABA Previews
description: Multi-tenant homepage preview template for ABA therapy practices; one shared layout, every colour, display face and motif set per practice.
colors:
  # Reference values = the Next Level ABA tenant. Every key is a per-tenant token
  # (tenants/<slug>.ts theme -> --t-* on :root -> Tailwind colour via @theme static).
  brand: "#0b306b"
  on-brand: "#ffffff"
  on-brand-muted: "#c9d7f0"
  brand-deep: "#0b306b"
  soft: "#eef3fb"
  accent: "#f7931e"
  accent-hover: "#ffa53d"
  on-accent: "#0a1f44"
  accent-soft: "#fff1df"
  ink: "#0a1f44"
  ink-2: "#46566f"
  line: "#d8e1ef"
  deep: "#081f47"
  on-deep-muted: "#c3d0ea"
  surface: "#ffffff"
typography:
  display:
    fontFamily: "var(--ff-display), ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5vw, 4.7rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "var(--ff-display), ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 3.7vw, 3.4rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.028em"
  quote:
    fontFamily: "var(--ff-display), ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 3.2vw, 2.9rem)"
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: "-0.02em"
  title:
    fontFamily: "var(--ff-display), ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.028em"
  body:
    fontFamily: "var(--ff-body), ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "var(--ff-body), ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "var(--ff-body), ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
  numerals:
    fontFamily: "var(--ff-display), ui-sans-serif, system-ui, sans-serif"
    fontFeature: "tnum"
    letterSpacing: "0.01em"
rounded:
  field: "0.75rem"
  panel: "1rem"
  card: "1.25rem"
  photo: "1.75rem"
  pill: "9999px"
spacing:
  gutter: "1.25rem"
  gutter-sm: "2rem"
  container: "84rem"
  section: "5rem"
  section-lg: "7rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "40px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "48px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0 16px"
    height: "48px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "32px"
---

# Design System: ABA Previews

## Overview

**Creative North Star: "Their House, Our Frame"**

One static Next.js layout (`app/[slug]/page.tsx`) renders a homepage preview for each ABA practice. The frame (section order, grid, type ramp, radii, motion) is shared and fixed; everything that makes a page belong to a practice comes from its tenant file: the colour tokens, the display face, the logo and the motif. A new practice changes data, never layout code.

The world is warm and family-facing: rounded pill actions, large soft cards, generous section rhythm, a highly legible body face, and a brand-coloured hero carrying a three-photo collage that settles into focus on load. Identity is borrowed honestly from the practice itself: the motif is drawn from its own logo or site, and every fact comes from its own website.

**Key Characteristics:**
- Per-tenant tokens only; no hard-coded brand colour in the shared layout.
- Display face per tenant, Atkinson Hyperlegible Next as body for every tenant.
- One motif per tenant ("steps" or "chalk"), decorative and `aria-hidden`.
- Brand-field hero, white and soft content bands, `deep` bands for steps and footer.
- Pill-shaped actions, 1.25rem cards, light diffuse shadows only on raised objects over brand fields.

## Colors

Fourteen role tokens per tenant; the shared layout references roles, never hex values. Frontmatter values are the Next Level ABA tenant; ABA Therapy Partners values are in `.impeccable/design.json`.

### Primary
- **Brand** (`brand`): hero field, Values band, Start band, and the header on chalk tenants. Text on it uses `on-brand` / `on-brand-muted`.
- **Brand Deep** (`brand-deep`): the brand dark enough for icons, links and focus on white; also the field focus ring tint and caret.

### Secondary
- **Accent** (`accent`): the primary action fill, text selection, focus outline inside `.on-dark` sections, footer icons, the chalk underline. `accent-hover` on hover, `accent-soft` for the Voice band and icon discs.

### Neutral
- **Ink / Ink 2** (`ink`, `ink-2`): body text and secondary text; `ink` also fills selected chips, selected tabs and the form submit.
- **Soft** (`soft`): pale tinted bands (Services, Team) and icon discs.
- **Line** (`line`): dividers, borders, the area grid gutters.
- **Deep** (`deep`): How-it-works band and footer, with `on-deep-muted` for secondary text.
- **Surface** (#ffffff): page background and cards; fixed, not a tenant token.

### Named Rules
**The Tenant Token Rule.** Every colour in the shared layout is a `--t-*` role token mapped through `@theme static` in `app/globals.css`. A literal hex in `page.tsx` or `client.tsx` is a bug; the only literal palette is the motif's own (`STEP_COLORS`).

**The Tinted Muted Rule.** `on-brand-muted` and `on-deep-muted` are tinted from the brand, never neutral gray.

**The 4.5 Rule.** `on-brand` on `brand`, `on-accent` on `accent` and on `accent-hover`, `brand-deep` and `ink-2` on white each reach at least 4.5:1.

## Typography

**Display Font:** per tenant, Lexend or Poppins (500/600/700), exposed as `--ff-display` from `app/fonts.ts`
**Body Font:** Atkinson Hyperlegible Next (400/600/700), `--ff-body`, every tenant

**Character:** A friendly geometric display face chosen to match the practice, over a body face built for legibility for parents reading closely.

### Hierarchy
- **Display** (700, clamp(2.6rem, 5vw, 4.7rem), 1.06, max 24ch): hero H1 on steps tenants; chalk tenants use clamp(2.4rem, 4.3vw, 4.1rem) at 30ch for longer mission lines. One phrase is the `highlight`, underlined by the motif.
- **Headline** (700, clamp(2.1rem, 3.7vw, 3.4rem)): every section H2, held to 14-18ch; Start uses clamp(2.3rem, 4.2vw, 3.9rem).
- **Quote** (600, clamp(1.8rem, 3.2vw, 2.9rem), 1.14): the practice's own voice quote.
- **Title** (600, 1.2-1.45rem, display face): H3s, FAQ summaries, team names, area names.
- **Body** (400, 1.0625rem, 1.6): running text; section intros at 1.125rem in `ink-2`, capped 40-62ch.
- **Label** (600, 0.95rem): form labels, small captions.

### Named Rules
**The Display Numerals Rule.** Phone numbers and step counts use `.tabular`: display face, tabular figures. Atkinson's slashed zero reads as Ø.

**The Balanced Heading Rule.** h1-h3 use `text-wrap: balance`; paragraphs use `pretty`.

## Layout

Single column of full-bleed bands, content in an 84rem container with 1.25rem gutters (2rem from `sm`). Bands run 5rem vertical, 7rem from `lg`. Fixed section order: Header (sticky, 5rem tall), Hero, Proofs, Approach, Values (optional), Services, How, Voice (optional), Where, Team (optional), FAQ, Start, Footer. Optional sections render only when the tenant provides them.

Two-column splits appear at `lg` with asymmetric `minmax` ratios; intro rows put H2 left and intro right, aligned to the bottom. Desktop nav shows from `xl`; below it a mobile menu. The area grid is 2 columns, 3 from `sm`, and the last cell spans the empty columns so the grid never shows a hole. Scroll padding is 6rem for the sticky header.

## Elevation & Depth

Mostly flat with tonal banding (white, `soft`, `brand`, `deep`). Shadows appear only on objects floating over a brand field or opening over content, always soft, long and negative-spread.

### Shadow Vocabulary
- **Photo lift** (`box-shadow: 0 30px 60px -30px rgba(0,0,0,0.7)`): hero collage photos.
- **Badge lift** (`box-shadow: 0 18px 40px -18px rgba(0,0,0,0.6)`): the proof badge overlapping the collage.
- **Card on brand** (`box-shadow: 0 28px 60px -30px rgba(0,0,0,0.5)`): area finder and callback form cards.
- **Menu drop** (`box-shadow: 0 18px 30px -18px rgba(10,20,40,0.35)`): mobile menu panel.
- **Field focus** (`box-shadow: 0 0 0 4px color-mix(in oklab, var(--t-brand-deep) 18%, transparent)`): inputs.

## Shapes

Soft and rounded throughout. Actions, chips, nav links and icon discs are pills or circles. Cards and content photos at 1.25rem (`--radius-card`), hero collage photos at 1.75rem, inputs at 0.75rem, desktop service tabs and the floating badge at 1rem. Dividers are 1px `line` rules; the area grid uses 1px gaps over a `line` background.

## Components

### Buttons
- **Shape:** pill (9999px), min height 48px (44px in the header).
- **Primary:** `accent` fill, `on-accent` text, 600 weight; optional trailing arrow that nudges 2px on hover.
- **Hover / Focus:** colour shift to `accent-hover`; `active` scales to 0.98; focus is a 3px `ink` outline at 3px offset (`accent` inside `.on-dark`).
- **Ink:** `ink` fill, white text; the form submit. Hover drops opacity to 0.9.
- **Outline:** 1px `line` border on white (`white/30` on dark), border darkens on hover; the secondary call action.

### Chips
- **Style:** area-finder radios, pill, 40px tall, white with `line` border.
- **State:** selected fills `ink` with white text; hover tints `soft` with a `brand-deep` border.

### Cards / Containers
- **Corner Style:** 1.25rem.
- **Background:** white over brand, `soft` over white (office card).
- **Shadow Strategy:** Card on brand only.
- **Internal Padding:** 20-32px.

### Inputs / Fields
- **Style:** 48px tall, 0.75rem radius, 1px `line` border, white.
- **Focus:** border to `brand-deep` plus the field focus halo; no outline.

### Navigation
- **Style:** sticky header, white/95 with blur on steps tenants, `brand`/95 with `on-brand` text on chalk tenants. Links are pills that tint `soft` on hover. Phone (if any) and the primary action sit right.

### Service Tabs
Vertical tab list beside a panel at `lg`, horizontal scrolling pills below. Selected tab fills `ink` with an `accent` arrow; panels enter with `panel-in` (0.42s, rise and unblur).

### Motifs
Each tenant picks one decorative signature drawn from its own identity, defined in `app/motifs.tsx`:
- **steps** (Next Level ABA logo: stacked rainbow bars stepping upward): faint `StepsBars` in the hero and Start corners, `StepsUnderline` under the hero highlight, a staircase How section where each card sits 3.25rem higher and is capped with a bar colour, bars in the Voice band. Bars build left to right (`bar-in`).
- **chalk** (ABA Therapy Partners' chalkboard of hand-drawn stars and planets): `ChalkStar`, `ChalkPlanet` and `ChalkUnderline` drawn through the shared `#chalk` turbulence filter, self-drawing on load (`chalk-draw`), chalk-circled step numbers joined by dashed chalk lines, dark brand header.

All motion uses `--ease-out-expo` (cubic-bezier(0.16, 1, 0.3, 1)) and stops under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** take every fact, phone number and photo from the practice's own site, and record `source` and `readOn` in the tenant file.
- **Do** derive the motif from the practice's own logo or site; add a new motif to `app/motifs.tsx` and the `motif` union rather than borrowing another practice's.
- **Do** mark placeholder photos in `previewNote` and drafted copy with `draft: true`.
- **Do** keep every motif drawing `aria-hidden` and reduced-motion safe.

### Don't:
- **Don't** put a literal colour in the shared layout; add or reuse a role token.
- **Don't** use gray for muted text on `brand` or `deep`; tint it from the brand.
- **Don't** ship a tenant whose `on-accent` fails 4.5:1 on `accent` or `accent-hover`.
- **Don't** list or link tenants from the root page; each preview is shared by its own URL and is `noindex`.

## Adding a new practice

1. Copy a tenant file in `tenants/` to `tenants/<slug>.ts`; set `slug`, `name`, `source` and `readOn` (date read).
2. Fill only facts read from the practice's own site. Omit what it does not publish (no phone means `contact: {}` and a `primaryAction` label such as "Schedule a consultation").
3. Put the logo and photos under `public/t/<slug>/`, referenced as `/t/<slug>/<file>`.
4. Register the export in `tenants/index.ts`.
5. Choose `motif` ("steps" or "chalk") and `font` ("lexend" or "poppins"), or add a new motif to `app/motifs.tsx` and the `Tenant` type, drawn from the practice's identity.
6. Set the 14 `theme` tokens from the practice's palette; check `onBrand` on `brand` and `onAccent` on `accent` and `accentHover` at 4.5:1 or better.
7. Mark placeholder photos in `previewNote`.
8. Run `pnpm exec next build`, then push to `main`; GitHub Actions (`.github/workflows/pages.yml`) deploys to Pages at `/aba-previews/<slug>/`.
