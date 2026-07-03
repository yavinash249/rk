---
name: Artisan Precision
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#45464d'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#3755c3'
  on-secondary: '#ffffff'
  secondary-container: '#708cfd'
  on-secondary-container: '#00217a'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#002116'
  on-tertiary-container: '#479175'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#dde1ff'
  secondary-fixed-dim: '#b8c4ff'
  on-secondary-fixed: '#001453'
  on-secondary-fixed-variant: '#173bab'
  tertiary-fixed: '#a6f2d1'
  tertiary-fixed-dim: '#8bd6b6'
  on-tertiary-fixed: '#002116'
  on-tertiary-fixed-variant: '#00513b'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Work Sans
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Work Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Work Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Work Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  button:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1200px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
---

## Brand & Style

The brand personality is anchored in **Expert Craftsmanship**, **Reliability**, and **Premium Quality**. The UI must communicate the meticulous nature of professional painting services through a balanced, "High-End Corporate" aesthetic. It avoids the clutter of DIY-oriented apps, instead opting for a sophisticated, editorial approach that mirrors the finish of a luxury interior.

The design style leverages **Modern Professionalism** with a touch of **Minimalism**. By utilizing expansive white space and high-quality photography of finished textures, the UI positions the contractor as a high-tier service provider. The emotional response should be one of peace of mind—the user should feel they are hiring a master of the trade.

## Colors

This design system uses a palette inspired by the pigments of premium paint brands. 

- **Primary (#0F172A):** A deep, midnight navy used for high-impact typography and core structural elements to convey authority.
- **Secondary (#1E40AF):** A vibrant "Nerolac" blue, used for primary actions and brand highlights.
- **Tertiary (#065F46):** A sophisticated forest green, representing freshness and eco-friendly paint options.
- **Neutral (#F8FAFC):** A series of cool grays and crisp whites that form the "canvas" of the UI.

The color mode is strictly **light**, as it evokes the feeling of a freshly painted room and emphasizes cleanliness.

## Typography

Typography is the cornerstone of the system's "expert" feel. **Work Sans** is used for headlines to provide a grounded, architectural structure. It is set with tighter letter spacing in display roles to create a bold, authoritative presence. 

**Inter** is the workhorse for body copy and labels. Its high legibility and neutral character ensure that technical details (like paint specifications or pricing) are easy to digest. Use `label-bold` for category headings and small metadata to maintain a structured, organized look.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model on desktop to imply stability and precision. 

- **Desktop (1440px+):** 12-column grid with a 1200px max-width container. 24px gutters.
- **Tablet (768px - 1024px):** 8-column fluid grid with 40px side margins.
- **Mobile (Under 768px):** 4-column fluid grid with 20px side margins.

Spacing is based on an **8px linear scale**. Use generous padding (64px+) between major sections to prevent the UI from feeling "crowded," mimicking the open feel of a well-designed space.

## Elevation & Depth

To maintain a premium feel, the design system avoids heavy shadows. Depth is primarily achieved through **Tonal Layers** and extremely subtle **Ambient Shadows**.

- **Surface Level 0:** The main canvas (Neutral White).
- **Surface Level 1:** Subtle gray backgrounds (`#F1F5F9`) used to group related content like service cards.
- **Elevation Shadow:** Used only on interactive elements like cards or modals. Use a 12% opacity shadow with a 15px blur, tinted with the primary navy color (`#0F172A`) to avoid "dirty" gray shadows. 

This technique creates a "soft lift" that feels architectural rather than digital.

## Shapes

The shape language is **Soft (0.25rem)**. This subtle rounding removes the clinical harshness of sharp corners while maintaining a professional, structured appearance. 

Buttons use the standard `rounded-lg` (0.5rem) to feel approachable and tactile. Avoid pill-shaped buttons as they appear too casual for a high-end contractor service. Container elements like image galleries should use the base `rounded` (0.25rem) to look like framed art.

## Components

### Buttons
Buttons must be large and high-contrast. The **Primary Button** is solid Navy (`#0F172A`) with White text, featuring a minimum height of 56px for touch-friendliness and visibility. The **Secondary Button** uses a 1.5px border of the Primary color with a subtle hover state that adds a light gray background.

### Cards
Cards for "Services" or "Project Gallery" should have no visible border. Instead, use a subtle background fill (`#F8FAFC`) and an ambient shadow on hover. Images within cards should always have a 1:1 or 4:3 aspect ratio to maintain the grid's rhythm.

### Inputs
Form fields use a 1px border (`#CBD5E1`). Upon focus, the border transitions to the Secondary Blue with a 2px stroke. Place labels above the field in `label-bold` for maximum clarity.

### Chips & Tags
Use chips to denote paint types (e.g., "Eggshell," "Matte," "Premium Gloss"). These should use the Tertiary Green as a background with 10% opacity and dark green text to signify "premium/eco" status.

### Progress Indicators
For "Project Tracking" or "Quote Estimation," use a thick 8px stroke in Secondary Blue. This emphasizes the "work in progress" and "craftsmanship" aspect of the brand.