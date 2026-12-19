# Oriv Web Design System (`landing-v2`)

> **Audience:** Astra (implementation agent) and future maintainers of `oriv.dev`.
> **Scope:** Landing page (`site/index.html`), optional deep-dive pages (`/features/`, `/passwords/`), and shared chrome with `/privacy/`, `/support/`, and `404.html`.
> **Constraints:** Static HTML/CSS/JS only. Zero external requests (no CDN fonts, scripts, icons, or embeds). WCAG 2.1 AA minimum across light and dark themes (primary pairs meet AAA).

---

## 1. Visual Direction & Principles

Oriv's website bridges two halves of the product's identity:

1. **Warm Editorial Craft (Brand):** Inspired by the Oriv icon's woven *kolam* knot in porcelain cream (`#FFF7ED`) on deep mulberry plum (`#652A3A`), paired with literary serif display typography, generous negative space, and calm coastal/horizon artwork.
2. **Native Apple Precision (Product):** Oriv itself is a SwiftUI + WebKit browser with Liquid Glass sidebars, Graphite & Amethyst Dusk surfaces, crisp hairlines, tabular numbers, and zero clutter. The site frames real Mac and iPhone screenshots inside calm, tactile surfaces that echo the app's own geometry without mimicking a fake OS.

### Design rules
- **Quiet hierarchy over loud decoration.** One strong typographic focal point per section; generous vertical rhythm; restrained colour reserved for mulberry brand emphasis, semantic badges, and profile swatches.
- **No scroll hijacking.** Normal reading order, native scrolling, optional subtle CSS-only reveal/parallax that collapses cleanly under `prefers-reduced-motion: reduce`.
- **Honest status labelling.** Beta, opt-in, Mac-only, and upcoming iPhone capabilities always carry explicit, low-noise chips rather than vague marketing copy.
- **Theme parity.** Both Light (Porcelain & Mulberry) and Dark (Twilight Aubergine & Rose) are first-class designs—never inverted afterthoughts. Follow `prefers-color-scheme` by default, with an optional user override via `[data-theme="light" | "dark"]` on `<html>` persisted in `localStorage`.

---

## 2. Design Tokens (CSS Custom Properties)

Put all tokens in `site/assets/tokens.css` (or at the top of `site/assets/landing.css` and shared by subpages).

### 2.1 Colour Tokens

#### Light theme (`:root`, `[data-theme="light"]`)

```css
:root {
  color-scheme: light dark;

  /* ── Surfaces (5-tier elevation hierarchy) ── */
  --oriv-bg-canvas:          #FCF8F2;  /* Primary page backdrop (warm vellum porcelain) */
  --oriv-bg-subtle:          #F5EDE3;  /* Banded alternate sections, sunken strips */
  --oriv-bg-surface:         #FFFDF9;  /* Elevated cards, modals, popover panels */
  --oriv-bg-sunken:          #EDE2D5;  /* Keycaps, pill tracks, inactive control wells */
  --oriv-bg-glass:           rgba(252, 248, 242, 0.80); /* Sticky header, floating pills */
  --oriv-bg-glass-strong:    rgba(255, 253, 249, 0.92); /* Mobile menu drawer, elevated glass */
  --oriv-bg-backdrop:        rgba(24, 12, 22, 0.56);    /* Modal ::backdrop scrim */

  /* ── Ink (text & icon foregrounds) ── */
  --oriv-ink-primary:        #261520;  /* Headings, active controls, primary copy */
  --oriv-ink-secondary:      #594550;  /* Body paragraphs, descriptions */
  --oriv-ink-tertiary:       #65505C;  /* Captions, metadata, timestamps, table units */
  --oriv-ink-inverse:        #FFF9F2;  /* Text on solid accent/dark fills */

  /* ── Brand Accent (Mulberry & Dusk Copper) ── */
  --oriv-accent:             #7A2842;  /* Primary buttons, italic em, active highlights */
  --oriv-accent-hover:       #5E1D32;  /* Primary button hover/active */
  --oriv-accent-soft:        #F6E4E9;  /* Tinted chips, active nav/filter washes */
  --oriv-accent-ink:         #6B2139;  /* Text on --oriv-accent-soft */
  --oriv-accent-warm:        #C96D4B;  /* Decorative dusk warmth (non-text strokes/art) */
  --oriv-accent-warm-ink:    #8E4123;  /* AA-verified warm copper text on canvas */

  /* ── Semantic & Product Domain Roles (echoing app Theme.swift) ── */
  --oriv-private-bg:         #F2E7FA;  /* Amethyst Dusk light wash */
  --oriv-private-ink:        #622885;  /* Private badges, glasses icon */
  --oriv-private-border:     rgba(98, 40, 133, 0.24);

  --oriv-beta-bg:            #FDF1DC;  /* Beta / Off by default pill fill */
  --oriv-beta-ink:           #7A4700;  /* Beta / Off by default text */
  --oriv-beta-border:        rgba(122, 71, 0, 0.24);

  --oriv-success-bg:         #E3F3E8;  /* Local-only / No telemetry / Verified */
  --oriv-success-ink:        #1D6439;
  --oriv-success-border:     rgba(29, 100, 57, 0.24);

  --oriv-info-bg:            #E4F0FA;  /* Platform / Mac / iCloud Sync chips */
  --oriv-info-ink:           #1C568C;
  --oriv-info-border:        rgba(28, 86, 140, 0.24);

  --oriv-danger-bg:          #FBE7E6;  /* Security warnings / compromised indicator */
  --oriv-danger-ink:         #A8241C;
  --oriv-danger-border:      rgba(168, 36, 28, 0.24);

  /* ── Profile Swatches (matching Oriv Mac profile presets) ── */
  --oriv-swatch-mulberry:    #9E4B8E;
  --oriv-swatch-ocean:       #3F7EC2;
  --oriv-swatch-fern:        #3E8764;
  --oriv-swatch-amber:       #C18232;
  --oriv-swatch-slate:       #5D7491;

  /* ── Always-Dark Feature Surface (AI Agents / Vault Spotlight Card) ── */
  --oriv-spotlight-bg:       #371929;
  --oriv-spotlight-bg-end:   #21101C;
  --oriv-spotlight-ink:      #FFF6EC;
  --oriv-spotlight-body:     #EBD3D9;
  --oriv-spotlight-accent:   #FFD0B8;
  --oriv-spotlight-border:   rgba(255, 240, 224, 0.16);

  /* ── Borders & Hairlines ── */
  --oriv-border-subtle:      rgba(56, 22, 42, 0.09);
  --oriv-border-default:     rgba(56, 22, 42, 0.16);
  --oriv-border-strong:      rgba(56, 22, 42, 0.30);
  --oriv-border-glass-top:   rgba(255, 255, 255, 0.78); /* Specular highlight on glass */

  /* ── Focus Ring ── */
  --oriv-focus-ring:         #1755A6;
  --oriv-focus-offset-bg:    var(--oriv-bg-canvas);

  /* ── Hero Atmospheric Palette (Light — Dawn / Golden Porcelain) ── */
  --oriv-hero-sky-top:       #FDF8F0;
  --oriv-hero-sky-mid:       #FBEBD8;
  --oriv-hero-sky-horizon:   #F6C5A2;
  --oriv-hero-sun:           #FFB578;
  --oriv-hero-sun-halo:      rgba(255, 211, 152, 0.62);
}
```

#### Dark theme (`@media (prefers-color-scheme: dark)` and `[data-theme="dark"]`)

```css
/* Applied inside @media (prefers-color-scheme: dark) :root:not([data-theme="light"])
   and mirrored on :root[data-theme="dark"] */
--oriv-bg-canvas:            #140F17;  /* Deep twilight aubergine-obsidian */
--oriv-bg-subtle:            #1C1520;  /* Alternate section band */
--oriv-bg-surface:           #241B29;  /* Elevated cards, modals, panels */
--oriv-bg-sunken:            #0E0A10;  /* Keycaps, pill tracks, sunken frames */
--oriv-bg-glass:             rgba(20, 15, 23, 0.80);
--oriv-bg-glass-strong:      rgba(32, 23, 37, 0.94);
--oriv-bg-backdrop:          rgba(8, 4, 11, 0.74);

--oriv-ink-primary:          #F9F1E8;
--oriv-ink-secondary:        #D3C2CC;
--oriv-ink-tertiary:         #B5A2AE;
--oriv-ink-inverse:          #290D18;

--oriv-accent:               #F0A3B5;
--oriv-accent-hover:         #F7BCC9;
--oriv-accent-soft:          #3B202C;
--oriv-accent-ink:           #F7BCC9;
--oriv-accent-warm:          #E69F7B;
--oriv-accent-warm-ink:      #EBA884;

--oriv-private-bg:           #2E203D;
--oriv-private-ink:          #DEB8FC;
--oriv-private-border:       rgba(222, 184, 252, 0.28);

--oriv-beta-bg:              #332514;
--oriv-beta-ink:             #F5C67A;
--oriv-beta-border:          rgba(245, 198, 122, 0.28);

--oriv-success-bg:           #183022;
--oriv-success-ink:          #8ADBA3;
--oriv-success-border:       rgba(138, 219, 163, 0.28);

--oriv-info-bg:              #18293D;
--oriv-info-ink:             #94C9FA;
--oriv-info-border:          rgba(148, 201, 250, 0.28);

--oriv-danger-bg:            #3A1B1C;
--oriv-danger-ink:           #FFA59B;
--oriv-danger-border:        rgba(255, 165, 155, 0.28);

--oriv-swatch-mulberry:      #C87CC0;
--oriv-swatch-ocean:         #6CA9EC;
--oriv-swatch-fern:          #6BC097;
--oriv-swatch-amber:         #E0A85B;
--oriv-swatch-slate:         #8CA6C7;

--oriv-spotlight-bg:         #2C1524;
--oriv-spotlight-bg-end:     #1A0D18;
--oriv-spotlight-ink:        #FFF6EC;
--oriv-spotlight-body:       #EBD3D9;
--oriv-spotlight-accent:     #FFD0B8;
--oriv-spotlight-border:     rgba(255, 224, 234, 0.18);

--oriv-border-subtle:        rgba(255, 232, 240, 0.09);
--oriv-border-default:       rgba(255, 232, 240, 0.16);
--oriv-border-strong:        rgba(255, 232, 240, 0.30);
--oriv-border-glass-top:     rgba(255, 240, 246, 0.16);

--oriv-focus-ring:           #7CCBFF;
--oriv-focus-offset-bg:      var(--oriv-bg-canvas);

/* ── Hero Atmospheric Palette (Dark — Twilight Aubergine & Moonrise) ── */
--oriv-hero-sky-top:         #140E1A;
--oriv-hero-sky-mid:         #25162B;
--oriv-hero-sky-horizon:     #6D3856;
--oriv-hero-sun:             #FCE6C2;
--oriv-hero-sun-halo:        rgba(218, 146, 156, 0.38);
```

### 2.2 Verified WCAG 2.1 Contrast Table

Every foreground/background pair was verified against WCAG 2.1 relative luminance formulas (minimum 4.5:1 for normal text, 3.0:1 for large text and UI focus components):

| Role Pair | Light Hex | Light Ratio | Dark Hex | Dark Ratio | Grade |
| --- | --- | ---: | --- | ---: | --- |
| Primary ink on Canvas | `#261520` / `#FCF8F2` | **16.40 : 1** | `#F9F1E8` / `#140F17` | **16.91 : 1** | AAA |
| Primary ink on Surface | `#261520` / `#FFFDF9` | **17.08 : 1** | `#F9F1E8` / `#241B29` | **14.86 : 1** | AAA |
| Primary ink on Subtle | `#261520` / `#F5EDE3` | **14.96 : 1** | `#F9F1E8` / `#1C1520` | **15.95 : 1** | AAA |
| Secondary ink on Canvas | `#594550` / `#FCF8F2` | **8.30 : 1** | `#D3C2CC` / `#140F17` | **11.13 : 1** | AAA |
| Secondary ink on Surface/Subtle | `#594550` / `#F5EDE3` | **7.57 : 1** | `#D3C2CC` / `#241B29` | **9.78 : 1** | AAA |
| Tertiary ink on Canvas | `#65505C` / `#FCF8F2` | **6.96 : 1** | `#B5A2AE` / `#140F17` | **7.86 : 1** | AA / AAA |
| Tertiary ink on Subtle/Surface | `#65505C` / `#F5EDE3` | **6.34 : 1** | `#B5A2AE` / `#241B29` | **6.92 : 1** | AA |
| Accent on Canvas | `#7A2842` / `#FCF8F2` | **8.98 : 1** | `#F0A3B5` / `#140F17` | **9.56 : 1** | AAA |
| Inverse ink on Accent (Primary CTA) | `#FFF9F2` / `#7A2842` | **9.09 : 1** | `#290D18` / `#F0A3B5` | **9.11 : 1** | AAA |
| Inverse ink on Accent Hover | `#FFF9F2` / `#5E1D32` | **11.83 : 1** | `#290D18` / `#F7BCC9` | **11.15 : 1** | AAA |
| Accent ink on Accent Soft | `#6B2139` / `#F6E4E9` | **9.04 : 1** | `#F7BCC9` / `#3B202C` | **9.09 : 1** | AAA |
| Private ink on Private Wash | `#622885` / `#F2E7FA` | **8.14 : 1** | `#DEB8FC` / `#2E203D` | **8.90 : 1** | AAA |
| Beta ink on Beta Wash | `#7A4700` / `#FDF1DC` | **6.89 : 1** | `#F5C67A` / `#332514` | **9.35 : 1** | AA / AAA |
| Success ink on Success Wash | `#1D6439` / `#E3F3E8` | **6.22 : 1** | `#8ADBA3` / `#183022` | **8.58 : 1** | AA / AAA |
| Info ink on Info Wash | `#1C568C` / `#E4F0FA` | **6.58 : 1** | `#94C9FA` / `#18293D` | **8.43 : 1** | AA / AAA |
| Danger ink on Danger Wash | `#A8241C` / `#FBE7E6` | **6.02 : 1** | `#FFA59B` / `#3A1B1C` | **8.21 : 1** | AA / AAA |
| Focus Ring on Canvas | `#1755A6` / `#FCF8F2` | **6.88 : 1** | `#7CCBFF` / `#140F17` | **10.67 : 1** | AAA |
| Spotlight Card Ink / Body | `#FFF6EC` / `#371929` | **14.73 : 1** | `#EBD3D9` / `#371929` | **11.14 : 1** | AAA |

> **High Contrast (`@media (prefers-contrast: more)`):** Strengthen `--oriv-border-default` to `var(--oriv-border-strong)`, replace `--oriv-bg-glass` with opaque `var(--oriv-bg-surface)`, and set card outlines to `1.5px solid var(--oriv-border-strong)`.

---

### 2.3 Typography Tokens

**Font stacks (100% system, zero external font requests):**
Apple's **New York** serif is pre-installed on macOS/iOS (Oriv's target audience) and renders with optical-grade editorial character; **Iowan Old Style** and **Georgia** provide graceful warm serif fallbacks. **SF Pro** (`-apple-system`) handles all body and UI chrome natively.

```css
:root {
  /* ── Families ── */
  --oriv-font-display:  "New York", "Iowan Old Style", "Palatino Linotype", Georgia, serif;
  --oriv-font-sans:     -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", system-ui, "Segoe UI", sans-serif;
  --oriv-font-mono:     ui-monospace, "SF Mono", SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  /* ── Fluid Type Scale ── */
  --oriv-text-xs:       0.75rem;                                /* 12px — badges, kbd, micro metadata */
  --oriv-text-sm:       0.875rem;                               /* 14px — nav links, captions, table cells */
  --oriv-text-base:     1rem;                                   /* 16px — default body copy, buttons */
  --oriv-text-md:       1.125rem;                               /* 18px — card titles, FAQ summaries */
  --oriv-text-lead:     clamp(1.0625rem, 1.35vw, 1.25rem);      /* 17–20px — section leads */
  --oriv-text-h3:       clamp(1.25rem, 1.6vw, 1.5rem);          /* 20–24px — feature group headings */
  --oriv-text-h2:       clamp(2.125rem, 4.1vw, 3.375rem);       /* 34–54px — section display headings */
  --oriv-text-hero:     clamp(3.125rem, 6.6vw, 5.5rem);         /* 50–88px — sole page H1 */

  /* ── Line Heights ── */
  --oriv-leading-none:    1.00;
  --oriv-leading-display: 1.04;   /* H1 & H2 */
  --oriv-leading-snug:    1.22;   /* H3, card titles, compact buttons */
  --oriv-leading-normal:  1.58;   /* Standard body prose */
  --oriv-leading-relaxed: 1.68;   /* Long-form FAQ, legal, technical notes */

  /* ── Tracking (Letter Spacing) ── */
  --oriv-tracking-hero:    -0.042em;
  --oriv-tracking-display: -0.032em;
  --oriv-tracking-heading: -0.020em;
  --oriv-tracking-normal:   0em;
  --oriv-tracking-eyebrow:  0.11em; /* Uppercase eyebrows & micro labels */

  /* ── Weights ── */
  --oriv-weight-regular:   400;
  --oriv-weight-medium:    500;
  --oriv-weight-semibold:  600;
  --oriv-weight-bold:      700;

  /* ── Reading Measures ── */
  --oriv-measure-tight:    36ch;   /* Display headlines */
  --oriv-measure-lead:     54ch;   /* Hero & section introductions */
  --oriv-measure-prose:    66ch;   /* FAQ answers, long explanations */
}
```

#### Typographic rules
- **Single `<h1>`** on the page (hero display headline). All section titles are `<h2>`, subsections/cards `<h3>`.
- **Italic editorial accent (`<em>`):** Inside `h1` and `h2`, `<em>` sets `font-style: italic; font-weight: 400; color: var(--oriv-accent);`—creating a refined magazine contrast between upright plum ink and italic mulberry/rose.
- **Numbers & specs:** Use `font-variant-numeric: tabular-nums` on version numbers (`v0.30.33`), release dates, shortcut tables, and retention intervals (`12 hours`, `30 days`, `90 s`).
- **Text wrapping:** Apply `text-wrap: balance` on headings and centered leads; `text-wrap: pretty` on body paragraphs.

---

### 2.4 Spacing, Layout Grid & Breakpoints

4 px base spacing unit with fluid gutters and responsive section spacing.

```css
:root {
  /* ── Spacing Scale (4px base) ── */
  --oriv-space-1:   0.25rem;   /*  4px */
  --oriv-space-2:   0.5rem;    /*  8px */
  --oriv-space-3:   0.75rem;   /* 12px */
  --oriv-space-4:   1rem;      /* 16px */
  --oriv-space-5:   1.25rem;   /* 20px */
  --oriv-space-6:   1.5rem;    /* 24px */
  --oriv-space-8:   2rem;      /* 32px */
  --oriv-space-10:  2.5rem;    /* 40px */
  --oriv-space-12:  3rem;      /* 48px */
  --oriv-space-16:  4rem;      /* 64px */
  --oriv-space-20:  5rem;      /* 80px */
  --oriv-space-24:  6rem;      /* 96px */

  /* ── Fluid Layout Tokens ── */
  --oriv-gutter:       clamp(1rem, 4vw, 3.5rem);
  --oriv-section-y:    clamp(4.25rem, 7.5vw, 7rem);
  --oriv-grid-gap:     clamp(1rem, 2vw, 1.5rem);
  --oriv-container-sm: 48rem;   /*  768px — text pages, FAQ */
  --oriv-container-md: 64rem;   /* 1024px — focused feature spreads */
  --oriv-container-lg: 74rem;   /* 1184px — primary page content grid */
  --oriv-container-xl: 84rem;   /* 1344px — hero & wide header */
  --oriv-header-h:     4.25rem; /*   68px — sticky header height */
}
```

#### Responsive Breakpoints (mobile-first `min-width`)

| Token Name | Viewport | Columns | Container Behaviour | Key Layout Shifts |
| --- | --- | ---: | --- | --- |
| **Compact Phone** (base) | `360px–559px` | 4 cols | Full width minus `16px` gutters | Single-column stack, compact hero height, stacked CTA buttons, hamburger drawer, horizontally scrollable spec tables (or stacked key-value cards). |
| **Large Phone** (`sm`) | `≥ 560px` (`35rem`) | 4 cols | Full width minus `24px` gutters | Side-by-side CTA buttons, 2-column compact chip/shortcut grids. |
| **Tablet** (`md`) | `≥ 768px` (`48rem`) | 8 cols | `min(100% - 2×gutter, 1184px)` | 2-column bento & split sections, inline profile switcher tabs, dual iPhone showcase side-by-side. |
| **Laptop** (`lg`) | `≥ 1024px` (`64rem`) | 12 cols | `min(100% - 2×gutter, 1184px)` | Full desktop nav bar (no drawer), 12-col asymmetric bento layouts (7/5, 8/4, 4/4/4), sticky sidebar TOC on subpages. |
| **Desktop** (`xl`) | `≥ 1280px` (`80rem`) | 12 cols | `1184px` content / `1344px` header | Full panoramic hero composition with docked floating Mac window preview below the skyline. |
| **Wide** (`2xl`) | `≥ 1600px` (`100rem`) | 12 cols | Content stays anchored at `1184px`; hero art spans full bleed (`max-width: 1920px` centred with seamless sky/water fade). | Prevents overly long lines while giving the coastal horizon expansive breathing room. |

---

### 2.5 Radius, Elevation, Borders & Materials

```css
:root {
  /* ── Corner Radii (harmonised with app OrivRadius) ── */
  --oriv-radius-xs:     0.375rem; /*  6px — <kbd>, inline code */
  --oriv-radius-sm:     0.5rem;   /*  8px — small chips, icon buttons */
  --oriv-radius-md:     0.75rem;  /* 12px — inputs, inner tiles, Mac window inner card */
  --oriv-radius-lg:     1rem;     /* 16px — standard feature cards, Mac window outer */
  --oriv-radius-xl:     1.5rem;   /* 24px — hero bento panels, modal dialog, stage mats */
  --oriv-radius-device: 2.25rem;  /* 36px — iPhone hardware bezel frame */
  --oriv-radius-pill:   9999px;   /* Full pills — buttons, badges, segmented controls */

  /* ── Elevation & Shadows (Light) ── */
  --oriv-shadow-xs:     0 1px 2px rgba(42, 18, 32, 0.06);
  --oriv-shadow-sm:     0 1px 3px rgba(42, 18, 32, 0.07),
                        0 6px 16px -4px rgba(42, 18, 32, 0.08);
  --oriv-shadow-md:     0 4px 12px rgba(42, 18, 32, 0.08),
                        0 16px 36px -8px rgba(42, 18, 32, 0.14);
  --oriv-shadow-window: 0 1px 2px rgba(42, 18, 32, 0.10),
                        0 14px 32px -6px rgba(42, 18, 32, 0.18),
                        0 36px 72px -18px rgba(42, 18, 32, 0.24);
  --oriv-shadow-inset-glass: inset 0 1px 0 var(--oriv-border-glass-top);

  /* ── Materials ── */
  --oriv-blur-nav:      18px;
  --oriv-blur-panel:    24px;
  --oriv-grain-opacity: 0.045;    /* Subtle archival paper texture on hero & spotlight mats */
}
```

Dark theme shadows deepen into aubergine-black (`rgba(6, 2, 10, ...)`) paired with a crisp `1px solid var(--oriv-border-default)` hairline so cards remain distinct on `#140F17` without glowing artificially:

```css
/* Dark elevation overrides */
--oriv-shadow-xs:     0 1px 2px rgba(6, 2, 10, 0.35);
--oriv-shadow-sm:     0 4px 14px rgba(6, 2, 10, 0.42);
--oriv-shadow-md:     0 14px 36px rgba(6, 2, 10, 0.58);
--oriv-shadow-window: 0 24px 64px -10px rgba(4, 1, 8, 0.78),
                      0 0 0 1px rgba(255, 232, 240, 0.14);
--oriv-grain-opacity: 0.035;
```

#### Material recipes
- **Glass chrome** (sticky nav, hero pill callouts, floating profile switcher):
  `background: var(--oriv-bg-glass); backdrop-filter: blur(var(--oriv-blur-nav)) saturate(155%); -webkit-backdrop-filter: blur(var(--oriv-blur-nav)) saturate(155%); border: 1px solid var(--oriv-border-default); box-shadow: var(--oriv-shadow-inset-glass), var(--oriv-shadow-xs);`
  *Fallback when `backdrop-filter` is unsupported or `prefers-reduced-transparency: reduce`:* solid `var(--oriv-bg-surface)`.
- **Archival grain** (`assets/grain.svg`): Used sparingly—only over the hero sky gradient and decorative screenshot stage mats, never over dense body copy or small tables.

---

### 2.6 Iconography & Imagery Framing

- **Icons:** Inline `<svg>` symbol sprite in the HTML `<body hidden>` (zero external icon fonts or requests).
  - Grid: `24 × 24` `viewBox="0 0 24 24"`, `stroke="currentColor"`, `fill="none"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
  - Sizes: `--oriv-icon-sm: 1rem` (16 px, buttons/badges), `--oriv-icon-md: 1.25rem` (20 px, card headers), `--oriv-icon-lg: 1.5rem` (24 px, feature callouts).
  - Decorative icons always carry `aria-hidden="true"`; icon-only buttons carry explicit `aria-label`.
- **Brand icon:** `assets/Oriv-Icon-Default.png` displayed at `32 × 32` in the header, `28 × 28` in the footer, `56 × 56` in the download modal and finale—never stretched or recoloured.
- **Screenshots (`docs/landing-v2/shots/*.webp`):**
  - Always include explicit `width` and `height` attributes to prevent CLS.
  - Hero/first-viewport image uses `fetchpriority="high"` (never `loading="lazy"`).
  - All below-the-fold screenshots use `loading="lazy" decoding="async"`.
  - Mac screenshots sit inside a subtle matte/glass frame (`--oriv-radius-lg` + `1px solid var(--oriv-border-default)` + `--oriv-shadow-window`)—never fake macOS traffic lights drawn in HTML over screenshots that already contain real macOS traffic lights!
  - iPhone screenshots sit inside a clean dark titanium-inspired bezel (`--oriv-radius-device`, `6px` dark border `#18161B`, inner radius `30px`, crisp outer hairline) with optional soft tinted backdrop mat.

---

### 2.7 Motion & Reduced Motion

Echoes `OrivMotion` from the native app: quick, crisp, never sluggish or theatrical.

```css
:root {
  --oriv-dur-fast:    140ms;   /* Hover colour, focus ring, toggle flip */
  --oriv-dur-base:    220ms;   /* Button lift, tab/profile swap, accordion open */
  --oriv-dur-slow:    420ms;   /* Modal reveal, subtle entrance */
  --oriv-dur-ambient: 18s;     /* Hero cloud drift / water shimmer cycle */

  --oriv-ease-out:    cubic-bezier(0.22, 1, 0.36, 1);
  --oriv-ease-std:    cubic-bezier(0.25, 0.1, 0.25, 1);
}
```

#### Scroll-driven & ambient behaviour
- **Hero ambient motion (optional, pausable):** Gentle horizontal cloud drift (`18s`) and slow water-glint opacity pulse (`9s`), plus subtle CSS/JS parallax on the hero layers (`max ±16px` vertical shift across scroll) with a small pause/play control in the hero corner (inspired by Tarkso's motion toggle).
- **Section reveals:** Progressive enhancement using CSS `@supports (animation-timeline: view())` for a subtle `12px` upward settle + opacity fade (`0.88 → 1`)—content is **always visible at `opacity: 1` by default** if unsupported or JS is off.
- **Reduced motion (`@media (prefers-reduced-motion: reduce)` or `[data-motion="paused"]`):**
  - Sets `--oriv-dur-fast: 0ms`, `--oriv-dur-base: 0ms`, `--oriv-dur-slow: 0ms`.
  - Disables all ambient SVG keyframes, parallax transforms, and button `translateY` lifts.
  - Screenshot swaps use instant opacity cross-fade (`0ms`).

---

### 2.8 Focus & Interactive States

| State | Visual Recipe |
| --- | --- |
| **Default** | Clean border (`--oriv-border-default`) or solid brand fill (`--oriv-accent`). |
| **Hover** | Primary button darkens to `--oriv-accent-hover` + `translateY(-1px)` + `--oriv-shadow-md`. Secondary/ghost fills tint to `--oriv-accent-soft` and border strengthens. Links gain underline (`text-underline-offset: 0.28em; text-decoration-thickness: 1.5px`). |
| **Active / Pressed** | `translateY(0)` + subtle `scale(0.985)` (`scale(1)` under reduced motion). |
| **Focus-visible** | Double-ring halo visible on every background: `outline: 2.5px solid var(--oriv-focus-ring); outline-offset: 3px;`. Never remove outlines; only use `:focus-visible` so mouse clicks stay uncluttered. |
| **Selected / Current** | `aria-pressed="true"` / `aria-current="page"` / `aria-selected="true"` uses `--oriv-bg-surface` pill with `--oriv-shadow-xs` + `--oriv-accent` ink or active indicator dot. |
| **Disabled** | `opacity: 0.48; cursor: not-allowed; pointer-events: none;` with explanatory helper text nearby. |

---

## 3. Component Library

Every component below has a defined HTML anatomy, visual variants, states, and accessibility contract.

### 3.1 Sticky Navigation Bar & Mobile Menu
- **Anatomy:** Full-width sticky bar (`height: var(--oriv-header-h)`, `position: sticky; top: 0; z-index: 40`) using `--oriv-bg-glass` + bottom `1px solid var(--oriv-border-subtle)`.
  - **Left:** Brand link (32 px `Oriv-Icon-Default.png` + `Oriv` wordmark in sans `650` weight, `-0.035em` tracking).
  - **Center (`≥ 1024px`):** Single-row `<nav aria-label="Primary">` with 5 concise links: `Features`, `Privacy`, `Passwords`, `iPhone`, `Releases` (or `/features/` and `/passwords/` when subpages exist).
  - **Right:**
    1. Theme toggle button (`aria-label="Switch to dark theme"`, cycles Light / Dark, updates `data-theme`).
    2. GitHub icon+label link (`≥ 1024px`, icon-only or inside drawer below `1024px`).
    3. Primary `Download` pill button (`data-download`, opens `#dl-modal`).
    4. Mobile menu toggle (`< 1024px`, `44 × 44px`, `aria-expanded`, `aria-controls="mobile-nav"`).
- **Mobile Drawer (`< 1024px`):** Drops below header (`--oriv-bg-glass-strong`, `--oriv-radius-xl`, `--oriv-shadow-md`, `padding: 16px`), full-width `44px`-tall tap targets for links + GitHub + `Privacy policy` + `Support` + `Oriv Pulse`. Closes on `Escape`, outside click, or link activation; returns focus to toggle button.
- **Skip link:** First focusable element in `<body>`: `.skip-link` jumps straight to `#main-content`.

### 3.2 Buttons
- **Anatomy:** `.btn` (`display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; border-radius: var(--oriv-radius-pill); font-weight: 600; min-height: 2.875rem; padding: 0.625rem 1.375rem;`).
- **Variants:**
  - `.btn-primary`: `background: var(--oriv-accent); color: var(--oriv-ink-inverse); box-shadow: var(--oriv-shadow-sm);`
  - `.btn-secondary`: `background: var(--oriv-bg-surface); color: var(--oriv-ink-primary); border: 1px solid var(--oriv-border-default); box-shadow: var(--oriv-shadow-xs);`
  - `.btn-ghost`: `background: transparent; color: var(--oriv-ink-primary);` → hover `var(--oriv-accent-soft)`.
  - `.btn-spotlight` (for dark spotlight cards): `background: var(--oriv-spotlight-ink); color: var(--oriv-spotlight-bg);`.
- **Sizes:** `.btn-sm` (`min-height: 2.375rem`, header CTA), default (`2.875rem`), `.btn-lg` (`3.25rem`, hero primary CTA). Note: on touch viewports (`< 768px`), keep minimum tap target `44px` (`2.75rem`).

### 3.3 Chips & Status Badges
- **Anatomy:** `.badge` (`display: inline-flex; align-items: center; gap: 0.375rem; padding: 0.25rem 0.625rem; border-radius: var(--oriv-radius-pill); font-size: var(--oriv-text-xs); font-weight: 600; line-height: 1.25; border: 1px solid ...;`).
- **Standardised Badge Vocabulary (strictly consistent site-wide):**

| Badge Label | Class | Colours | When to Use |
| --- | --- | --- | --- |
| `Public beta` / `Beta` | `.badge-beta` | `--oriv-beta-bg` / `--oriv-beta-ink` | Oriv Mac beta, Oriv Passwords, AI agents |
| `Off by default` | `.badge-beta` | `--oriv-beta-bg` / `--oriv-beta-ink` | Opt-in features (Oriv Passwords, AI agents, Tab archive, Leak check, Web Inspector, iCloud sync) |
| `Mac` / `Mac only` | `.badge-info` | `--oriv-info-bg` / `--oriv-info-ink` | Mac-specific features (Split View, Command bar, Ctrl-Tab, AI agents, Oriv Pulse) |
| `iPhone · TestFlight next` | `.badge-neutral` | `--oriv-bg-sunken` / `--oriv-ink-secondary` | iPhone status — never claim "Available on App Store" |
| `Private` | `.badge-private` | `--oriv-private-bg` / `--oriv-private-ink` | Private windows, tab isolation, external-link privacy |
| `No telemetry` / `Local only` | `.badge-success` | `--oriv-success-bg` / `--oriv-success-ink` | Zero-server, on-device, privacy guarantees |

### 3.4 Section Headers
- **Anatomy:** `.section-header` (left-aligned `.section-header--left` for editorial grids, or centered `.section-header--center` for showcase bands).
  1. **Eyebrow row:** `.eyebrow` (`text-transform: uppercase; font-size: var(--oriv-text-xs); font-weight: 700; letter-spacing: var(--oriv-tracking-eyebrow); color: var(--oriv-accent);`) + optional inline status badges.
  2. **Display heading (`<h2>`):** `var(--oriv-font-display)`, `var(--oriv-text-h2)`, with one italic `<em>` phrase.
  3. **Lead paragraph:** `var(--oriv-text-lead)`, `color: var(--oriv-ink-secondary)`, `max-width: var(--oriv-measure-lead)`.

### 3.5 Feature Cards & Bento Grid
- **Bento Grid (`.bento`):** 12-column CSS Grid on `≥ 1024px`, 8-column on `≥ 768px`, 1-column on `< 768px`, `gap: var(--oriv-grid-gap)`.
  - Span utilities: `.span-12`, `.span-8`, `.span-7`, `.span-6`, `.span-5`, `.span-4`.
- **Card Variants:**
  - `.card` (Standard): `background: var(--oriv-bg-surface); border: 1px solid var(--oriv-border-default); border-radius: var(--oriv-radius-xl); padding: clamp(1.375rem, 2.5vw, 2rem); box-shadow: var(--oriv-shadow-xs);`
  - `.card-subtle`: `background: var(--oriv-bg-subtle); border: 1px solid var(--oriv-border-subtle);` (for secondary supporting items).
  - `.card-private`: Tinted with `--oriv-private-bg` border (`--oriv-private-border`) and amethyst icon pill.
  - `.card-spotlight`: Deep mulberry gradient (`linear-gradient(155deg, var(--oriv-spotlight-bg), var(--oriv-spotlight-bg-end))`) + subtle `grain.svg` overlay + light cream text — reserved exclusively for **AI agent sign-in** and **Oriv Passwords security callout** so it keeps visual punch.
- **Card Anatomy:** Top meta row (icon badge `36 × 36px` in tinted rounded square + optional status pill) → `<h3>` title → concise factual body (`2–4` lines) → optional concrete micro-visual (inline `<kbd>` strip, compact mini-diagram, or cropped screenshot).

### 3.6 Screenshot Frames (Mac & iPhone)
- **Mac Window Frame (`.frame-mac`):**
  - Outer stage mat (`.stage-mat`): `border-radius: var(--oriv-radius-xl); padding: clamp(0.75rem, 2.5vw, 2rem); background: linear-gradient(145deg, ...)` with subtle `grain.svg` texture, OR clean floating presentation over canvas with `--oriv-shadow-window`.
  - Actual image: `border-radius: var(--oriv-radius-lg); border: 1px solid var(--oriv-border-default); box-shadow: var(--oriv-shadow-window);`.
  - **Interactive View Switcher (`.segmented`):** Accessible tablist / button group (`role="group"`) above the Mac frame to switch between real screenshots (e.g. `Personal`, `Work`, `Study`, `Start page`, `Address bar`, `Private window`), each button showing its profile colour swatch dot (`10px`) or icon. Active button sits on `--oriv-bg-surface` pill with `--oriv-shadow-xs`.
- **iPhone Device Frame (`.frame-iphone`):**
  - Aspect ratio preserved (`804 / 1748` matching `docs/landing-v2/shots/iphone-*.webp`).
  - Hardware bezel: `padding: 7px; background: #18161C; border-radius: var(--oriv-radius-device); border: 1px solid rgba(255,255,255,0.16); box-shadow: var(--oriv-shadow-window);`
  - Inner screen image: `border-radius: calc(var(--oriv-radius-device) - 6px); display: block; width: 100%;`
  - **Dual-phone pairing:** Staggered pair (`gap: clamp(1rem, 3vw, 2rem)`, second phone offset `margin-top: 2.25rem` on `≥ 560px`) inside a cool slate/mist gradient stage mat.

### 3.7 Keyboard Shortcut Keys (`<kbd>`)
- **Anatomy:**
  ```css
  kbd {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 1.55em;
    padding: 0.12em 0.42em;
    font-family: var(--oriv-font-mono);
    font-size: 0.82em;
    font-weight: 500;
    line-height: 1.3;
    color: var(--oriv-ink-primary);
    background: var(--oriv-bg-surface);
    border: 1px solid var(--oriv-border-default);
    border-bottom-width: 2px;
    border-radius: var(--oriv-radius-xs);
    box-shadow: var(--oriv-shadow-xs);
    white-space: nowrap;
  }
  ```
- **Shortcut Row (`.shortcut-row`):** Two-column definition row inside a card or reference sheet: action label on the left, right-aligned `<kbd>` group (`gap: 4px`) with `border-bottom: 1px solid var(--oriv-border-subtle)`.

### 3.8 Comparison & Spec Tables
- **Anatomy:** `.table-wrap` (`overflow-x: auto; border: 1px solid var(--oriv-border-default); border-radius: var(--oriv-radius-lg); background: var(--oriv-bg-surface); -webkit-overflow-scrolling: touch;`).
- **Styling:**
  - `<thead>` tinted with `--oriv-bg-subtle`, `font-size: var(--oriv-text-xs)`, uppercase tracking, `font-weight: 700`, `color: var(--oriv-ink-tertiary)`.
  - `<tbody> tr` separated by `1px solid var(--oriv-border-subtle)`, cell padding `0.875rem 1.125rem`, `vertical-align: top`.
  - First column (`<th scope="row">`) uses `font-weight: 600; color: var(--oriv-ink-primary);`.
  - Used for: **Blocking Modes (Off / Balanced / Strict)**, **Sync Boundaries (What syncs vs. stays on device)**, **Password Manager Capabilities (Oriv vs. Apple Passwords vs. Safari/Apps)**, and **System Requirements**.

### 3.9 FAQ Accordion
- **Anatomy:** Native `<details class="faq-item">` + `<summary>` inside a bordered container (`.faq-list`, max-width `var(--oriv-container-sm)`).
- **States:**
  - Closed: `summary` (`padding: 1.25rem 0; font-size: var(--oriv-text-md); font-weight: 600; display: flex; justify-content: space-between; align-items: center; gap: 1rem;`) with a `+` SVG icon that rotates `45deg` (`×` or morphs to `−`) when `[open]`.
  - Open: Answer prose (`padding-bottom: 1.375rem; color: var(--oriv-ink-secondary); max-width: var(--oriv-measure-prose);`).
  - Zero JS required for core open/close; keyboard `Enter` / `Space` works natively.

### 3.10 Download Modal (`<dialog id="dl-modal" data-state="ready">`)
- **Required DOM Contract (Release Script Constraint):**
  - Must remain `<dialog id="dl-modal" data-state="ready" aria-labelledby="dl-modal-title">`.
  - Must contain the single authoritative DMG download link:
    `https://github.com/orivdev/browser/releases/download/v0.30.33/Oriv-0.30.33-macOS.dmg`
    (with class `.dl-ready` and clear HTML comment `<!-- The release script updates this URL in place. -->`).
  - All other "Download" CTAs across the page are `<button data-download aria-haspopup="dialog">` that call `dialog.showModal()`.
- **Visual Spec:** `width: min(30rem, 100% - 2rem); padding: 2rem; border-radius: var(--oriv-radius-xl); border: 1px solid var(--oriv-border-default); background: var(--oriv-bg-surface); box-shadow: var(--oriv-shadow-window);`. Includes app icon (`56px`), version badge (`v0.30.33 · Public beta`), requirements (`macOS 26+ · Apple silicon & Intel`), Sparkle auto-update note, primary `Download DMG` button, and secondary link to GitHub Releases & `.sha256` checksums.

### 3.11 Footer
- **Anatomy:** Top `1px solid var(--oriv-border-default)` divider, subtle canvas continuation, 4-column responsive grid (`grid-template-columns: 1.5fr repeat(3, 1fr)` on `≥ 768px`, stacked on mobile):
  - **Brand column:** Oriv icon (`28px`) + wordmark + one-line summary (`Free, open-source native browser for Mac and iPhone. MIT License.`) + zero personal names/emails.
  - **Product column:** Features, Oriv Passwords, Privacy, iPhone, Oriv Pulse (`pulse/`).
  - **Resources column:** Support (`support/`), Privacy Policy (`privacy/`), GitHub Releases, System Requirements.
  - **Open Source column:** Source Code (`https://github.com/orivdev/browser`), Report an Issue (`https://github.com/orivdev/browser/issues`), License (MIT).
  - **Bottom bar:** `MIT License · Built with SwiftUI & Apple WebKit · No cookies, analytics, or telemetry.`
