---
name: "VtrixOrbit Royal"
description: "Light royal white and royal-blue design system for VtrixOrbit Technologies ERP consulting."
---

## Overview

VtrixOrbit Royal is a light-mode, regal enterprise design system built for **VtrixOrbit Technologies**, an ERP consulting partner in India for Aasaan ERP and Solver Solutions. It pairs crisp white and ice-tinted surfaces with deep Royal Blue (`#0037B0` / `#1D4ED8`) and burnished Royal Gold accents, architectural 4px–8px corners, and geometric technical typography to convey executive authority, precision, and modern 3D-powered digital transformation.

## Colors

The palette mixes a clean White and Ice-Royal (`#FAF8FF` / `#FFFFFF`) canvas with elevated royal-tinted containers (`#F3F2FE` / `#EDEDF9`), anchored by **Royal Blue** (`#0037B0` / `#1D4ED8`) for primary actions and hero 3D focal depth, and **Royal Gold** (`#B45309` / `#D4AF37`) for metallic highlights, badges, and orbital rings.

- **Primary & Primary Container:** Royal Blue (`#0037B0` and `#1D4ED8` with `#FFFFFF` ink for high-contrast buttons, active states, and royal focal panels).
- **Secondary & Accent:** Deep Royal Navy (`#002682`) and Soft Royal Tint (`#DCE1FF`) for chips and badges, paired with Burnished Gold (`#B45309`) for high-contrast highlights on white and Bright Gold (`#D4AF37`) for decorative metallic rings.
- **Surfaces:** Clean White (`#FFFFFF`) and Ice-Royal (`#FAF8FF`, `#F3F2FE`, `#EDEDF9`) tonal steps.
- **Logo Backing:** The VtrixOrbit logo sits naturally on crisp `#FFFFFF` (`logo-backing`) with a subtle royal-blue/gold hairline border so the navy/blue brand mark is 100% legible.

```yaml
colors:
  accent: "#B45309"
  on-accent: "#FFFFFF"
  gold-ring: "#D4AF37"
  logo-backing: "#FFFFFF"
  success: "#15803D"
  on-success: "#FFFFFF"
  light:
    primary: "#0037B0"
    on-primary: "#FFFFFF"
    primary-container: "#1D4ED8"
    on-primary-container: "#FFFFFF"
    secondary: "#002682"
    on-secondary: "#FFFFFF"
    secondary-container: "#DCE1FF"
    on-secondary-container: "#001551"
    tertiary: "#0039B5"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#FAF8FF"
    on-background: "#1A1B23"
    surface: "#FAF8FF"
    on-surface: "#1A1B23"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F2FE"
    surface-container: "#EDEDF9"
    surface-container-high: "#E8E7F3"
    surface-container-highest: "#E2E1ED"
    on-surface-variant: "#434655"
    outline: "#747686"
    outline-variant: "#C4C5D7"
```

## Typography

A technical-executive pairing: **Space Grotesk** for geometric, authoritative headlines; **Geist** for clean, high-legibility body and form copy; and **Geist Mono** for step indices, process numbers, and technical metadata. Every level above `32px` includes a `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Space Grotesk"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Geist"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Geist"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Geist"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.25px
  label-md:
    fontFamily: "Geist"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.75px
```

## Layout & Spacing

Desktop uses a centered `1200px` max-width container with `24px` horizontal page padding and generous vertical section rhythm (`64px` desktop, `40px` mobile). Mobile (`390px`) collapses multi-column grids to single-column stacks with `16px` page padding.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  section-mobile: 40px
  page-margin: 24px
  page-margin-mobile: 16px
```

## Elevation & Depth

Hierarchy is conveyed through **flat tonal steps** (`background` → `surface` → `surface-container-low` → `surface-container` → `surface-container-high`) paired with **subtle architectural double-ring metallic borders** (`1px` `outline-variant` outer border and inner `1px` `accent/20` hairline highlight on featured royal cards). Avoid heavy drop shadows.

## Shapes

Architectural crispness: **4px to 8px** corners across buttons, inputs, and cards (`sm: 4px`, `DEFAULT: 6px`, `md: 8px`, `lg: 12px`, `full: 9999px` only for small status pills or social icon circles).

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Interactive controls respond crisply in `150ms`; cards lift subtly (`translateY(-2px)`) with border illumination toward `accent` (`#ECC978`). The Hero 3D orbital astrolabe rotates continuously at a calm executive cadence and responds smoothly to pointer parallax.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Confident, consultative, and plain-spoken. Sentence case for section headings and body copy; concise verb-driven CTAs (`Request a Demo`, `Explore Products`, `Chat on WhatsApp`, `Send Enquiry`). Preserve VtrixOrbit's authentic Indian ERP consulting copy, Aasaan ERP and Solver Solutions product names, and real contact details (`+91 8140633796`, `info.vtrixorbittechnologies@gmail.com`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
