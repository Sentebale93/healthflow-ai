---
name: Clinical Intelligence Core
colors:
  surface: '#031427'
  surface-dim: '#031427'
  surface-bright: '#2a3a4f'
  surface-container-lowest: '#000f21'
  surface-container-low: '#0b1c30'
  surface-container: '#102034'
  surface-container-high: '#1b2b3f'
  surface-container-highest: '#26364a'
  on-surface: '#d3e4fe'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#d3e4fe'
  inverse-on-surface: '#213145'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#bec6e0'
  on-secondary: '#283044'
  secondary-container: '#3f465c'
  on-secondary-container: '#adb4ce'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#00885d'
  on-tertiary-container: '#000703'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#031427'
  on-background: '#d3e4fe'
  surface-variant: '#26364a'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  code-sm:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 40px
  margin-mobile: 16px
  stack-xs: 4px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
  stack-xl: 48px
---

## Brand & Style

The design system is engineered for high-density data environments where precision and operational clarity are paramount. It draws inspiration from modern developer tools and high-end fintech dashboards, prioritizing technical sophistication over traditional healthcare aesthetics. 

The visual narrative is built on **Modern Corporate Minimalism**. It utilizes a systematic approach to hierarchy, characterized by sharp execution, ample negative space, and a high-contrast interface that eliminates visual noise. The emotional response is one of absolute control and reliability—positioning the platform as a mission-critical infrastructure rather than a generic utility. 

Key attributes include:
- **Precision-Driven:** Every pixel serves a functional purpose.
- **Operational Velocity:** Layouts are optimized for rapid scanning and metadata analysis.
- **Modern Authority:** A sophisticated blend of deep slate neutrals and vibrant functional accents.

## Colors

This design system utilizes a "Dark-First" enterprise palette, though it maintains full parity for light mode. The color strategy relies on a neutral slate foundation to allow status-driven metadata to provide the primary visual signal.

- **Primary (Indigo/Indigo-400):** Used for primary actions, active states, and focus indicators. 
- **Neutral (Slate):** The backbone of the interface. Surfaces use deep slates (`#0F172A`) while text scales from Slate-50 to Slate-400.
- **Functional Accents:**
    - **Emerald (Healthy):** Indicates validated metadata and system uptime.
    - **Amber (Warning):** Denotes schema drifts or pending syncs.
    - **Rose (Critical):** Highlights data corruption or integration failures.
    - **Indigo/Violet (AI Logic):** Specifically reserved for AI-generated insights and automated classification features.

## Typography

The typography system pairs **Geist** for structural elements and **Inter** for long-form data reading. This combination ensures a technical, "engineered" feel while maintaining maximum legibility for complex clinical metadata.

- **Headlines:** Use Geist with tight letter-spacing to create a compact, modern appearance.
- **Body:** Inter is the workhorse for all data tables, descriptions, and user inputs, chosen for its exceptional clarity in high-density environments.
- **Labels:** Small caps or medium-weight Geist labels are used for category headers and table column titles to differentiate them from the data itself.

## Layout & Spacing

The layout utilizes a **12-column fluid grid** for dashboard views, transitioning to a focused single-column layout for detailed metadata inspectors.

- **Grid System:** Standard 24px gutters provide breathing room between complex data widgets.
- **Spacing Logic:** Based on a 4px baseline grid. Internal component padding typically follows an `8px (sm)` or `12px (md)` rule to balance density with touch/click targets.
- **Responsive Behavior:** 
    - **Desktop:** Side navigation is fixed (240px); content expands to a max-width of 1440px.
    - **Tablet:** Navigation collapses into a rail; margins reduce to 24px.
    - **Mobile:** Single column flow; margins reduce to 16px; all data tables allow horizontal scrolling with pinned key columns.

## Elevation & Depth

This design system uses a **Tonal Layering** approach combined with **Low-Contrast Outlines**. Depth is communicated through subtle changes in surface color and 1px borders rather than heavy shadows.

- **Surfaces:** In dark mode, the base layer is `#020617`. Cards and containers sit on `#0F172A`.
- **Borders:** All containers use a 1px border. For dark mode, use `Slate-800` (subtle) or `Slate-700` (interactive).
- **Shadows:** Only used for floating elements like dropdowns, tooltips, and modals. Use a large-radius, low-opacity (15-20%) shadow with a slight neutral tint to ensure the element feels lifted without looking "heavy."
- **Overlays:** Use a 40% blur on background content behind modals to maintain focus on the metadata being edited.

## Shapes

The shape language is "Calculated Softness." Elements are rounded enough to feel modern and accessible, but remain structured enough to feel professional and technical.

- **Standard (8px):** Primary radius for buttons, input fields, and small cards.
- **Large (16px):** Used for main dashboard containers and modal windows.
- **Pill:** Reserved exclusively for status chips and tags to provide a distinct visual silhouette against rectangular data cells.

## Components

- **Buttons:** Solid fills for primary actions, subtle ghost borders for secondary. Transitions should be instant (150ms) to feel responsive.
- **Input Fields:** Use 1px borders that "glow" with the primary indigo color on focus. Labels should be Geist Label-MD, positioned consistently above the field.
- **Chips/Tags:** Used for status. They must include a small leading dot (icon) that uses the functional accent colors (Emerald, Amber, etc.).
- **Lists & Tables:** The core of the system. Tables use "Geist Mono" for numerical metadata to ensure alignment. Zebra striping is avoided in favor of subtle hover states.
- **Cards:** No outer shadows on static cards; use a 1px `Slate-800` border. On hover, the border can transition to `Slate-600`.
- **Icons:** Use Lucide React with a 1.5px stroke width. Icons are always paired with text in primary navigation but can stand alone in compact action bars if tooltips are present.
- **AI Insight Component:** A specialized card variant featuring a subtle gradient border using the "AI Logic" Indigo color and a distinctive spark icon.