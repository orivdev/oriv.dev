# Opening View & Illustration Specification (`landing-v2`)

> **Draft illustration asset:** [`hero-concept.svg`](hero-concept.svg) (original, hand-built vector SVG, zero external assets, ~11 KB uncompressed / ~4 KB gzipped).

---

## 1. Why v2 Improves on v1

The first Oriv redesign (`site/assets/lake.svg`) established a warm mulberry-and-porcelain mood, but had four structural issues:
1. **`preserveAspectRatio="none"` stretched the artwork** at narrow and ultra-wide viewports, turning circles into ellipses and distorting pine trees and sails.
2. **External CSS overlays drifted:** the sun was a CSS `::before` circle and the Oriv emblem on the sail was an absolutely positioned `<i>` mask—brittle under responsive cropping.
3. **Noisy polyline silhouettes:** 400-point jagged mountain paths and ~90 cloned tree instances created visual clutter behind crisp UI controls.
4. **Disconnected product reveal:** the lake ended in a hard edge far above the Mac browser screenshot, delaying proof of the real product.

### Inspiration synthesis (NammaTN & Tarkso — inspiration only, 100% original art)
- From **NammaTN**: a sticky translucent glass header over an editorial heritage backdrop that dissolves gently into the page surface via a soft bottom fade, keeping the headline effortless to read.
- From **Tarkso**: generous open sky negative space around the display typography, calm pausable ambient motion, and a fast visual handoff from atmospheric scenery straight into an interactive, tabbed real-product showcase.

---

## 2. Composition & Layer Stack

The opening view is composed as two seamlessly joined bands inside `<section class="hero">`:

1. **Atmospheric Horizon Stage (`hero-stage`):** Full-bleed panoramic coastal bay (`hero-concept.svg`, `viewBox="0 0 1600 900"`, `preserveAspectRatio="xMidYMax slice"`).
   - **Upper 48% (`y = 0–430`):** Intentionally unobstructed open sky gradient so the sticky header, eyebrow badge, `<h1>Quiet by <em>design.</em></h1>`, lede paragraph, and CTA buttons sit in serene negative space with AAA contrast (> 14:1 in both themes).
   - **Mid horizon (`y = 380–640`):** Three smooth Bézier receding headlands separated by atmospheric mist veils, a right-of-centre sun/moon disc (`cx = 1196, cy = 426`) clear of centered copy, sparse soaring seabirds, and a quiet headland beacon (`x = 1267`).
   - **Lower bay (`y = 634–900`):** Calm reflective bay water with hand-spaced specular light bars, a centered-right sailboat (`x = 960, y = 676`) carrying an integrated geometric Oriv woven mark on its cream mainsail, framing cypress coves at the far left/right edges, and a bottom fade (`y = 742–900`) into `--oriv-bg-canvas`.
2. **Docked Real-Product Showcase (`hero-product`):**
   - Overlaps the calm lower bay fade (`margin-top: clamp(-6.5rem, -7vw, -2.5rem)` on `≥ 1024px`, `margin-top: -1.5rem` on mobile) so the **actual Oriv for Mac window** rises cleanly out of the horizon.
   - Directly above the Mac window sits a floating **Liquid Glass segmented view switcher** (`Personal`, `Work`, `Study`, `Start page`, `Address bar`, `Private`) with coloured profile dots—letting visitors click through 6 real app screenshots immediately above/at the fold.

### Layer z-index stack
| Layer | `z-index` | Element | Notes |
| --- | ---: | --- | --- |
| Base sky + SVG | `0` | `.hero-art` (`hero-concept.svg`) | Inline SVG (preferred so theme toggle `[data-theme]` updates SVG CSS vars live!) or `<img>` fallback. |
| Archival paper grain | `1` | `.hero-grain` (`grain.svg`) | `opacity: var(--oriv-grain-opacity)` (`0.045` light / `0.035` dark), `pointer-events: none`. |
| Copy & CTA stack | `2` | `.hero-intro` | Centered container (`max-width: 44rem`), generous top/bottom air. |
| Motion control | `3` | `#motion-toggle` | Quiet glass pill (`Pause motion` / `Play motion`) in bottom-right of `.hero-stage` (`≥ 768px`, hidden when `prefers-reduced-motion: reduce`). |
| Docked Mac Showcase | `4` | `.hero-showcase` | Segmented glass switcher + framed Mac window (`mac-page-personal.webp`, `fetchpriority="high"`). |
| Sticky Navigation | `40` | `<header class="site-header">` | Sticky glass bar spanning the full page. |

> **Implementation note for Astra:** Inlining `hero-concept.svg` directly inside `.hero-art` (instead of `<img src="...">`) allows a single `:root[data-theme="dark"]` attribute toggle on `<html>` to switch the entire illustration from **First Light** to **Twilight Moonrise** instantaneously with zero extra HTTP requests and zero layout shift!

---

## 3. Dual-Theme Palette

| Scene Element | Light — *"First Light Over Still Water"* | Dark — *"Twilight Moonrise Over Aubergine Bay"* |
| --- | --- | --- |
| Sky top → mid → horizon | `#FCF8F2` → `#FBEAD6` → `#F4C3A0` | `#140F17` → `#24162B` → `#693554` |
| Celestial disc & halo | Apricot sun `#FFB87A` / `#FFCF99` | Warm ivory moon `#FBE9C8` / `#C7798E` |
| Stars | Hidden (`opacity: 0`) | 12 subtle stars (`opacity: 0.82`) |
| Far → mid → near ridges | `#E5A594` → `#BC757B` → `#82465B` | `#5B324E` → `#44243E` → `#311A30` |
| Headland & near coves | `#4E283D` / `#2D1626` | `#221224` / `#140B17` |
| Bay water top → mid → deep | `#EFA691` → `#B76677` → `#5E2F47` | `#613350` → `#381D34` → `#1B0F1E` |
| Water specular glints | `#FFF0D4` | `#FCE4C4` |
| Sailboat mainsail / jib | `#FFF7EA` / `#8F2E46` | `#F2DEC8` / `#B84962` |
| Distant headland beacon | Faint daylight glint (`0.35`) | Warm lantern glow `#FFE1A8` (`0.92`) |
| Bottom merge fade | `#FCF8F2` (`--oriv-bg-canvas`) | `#140F17` (`--oriv-bg-canvas`) |

---

## 4. Subtle Motion, Parallax & Reduced Motion

- **Ambient SVG motion (CSS keyframes inside SVG, zero JS overhead):**
  - `.cloud-drift-slow` / `.cloud-drift-fast`: slow horizontal drift (`28s` / `22s`, `±14–18px`).
  - `.boat-bob`: gentle vertical buoyancy (`7.5s`, `0 → -2.5px`, `-0.45deg` pitch around `960px 676px`).
  - `.glint-pulse`: slow water-reflection breathing (`9s`, opacity `0.62 → 0.94`).
  - `.beacon-glow`: headland lantern pulse (`6s`, opacity `0.55 → 1`).
- **Scroll parallax (optional progressive enhancement):**
  - On desktop (`≥ 1024px`) when motion is not paused/reduced, a single passive `requestAnimationFrame` scroll listener (or CSS `animation-timeline: scroll()`) shifts `.hero-art` vertically by `min(scrollY * 0.16, 48px)` so the horizon recedes subtly as the Mac window glides upward.
- **Pausing & `prefers-reduced-motion: reduce`:**
  - Clicking `#motion-toggle` sets `data-motion="paused"` on `<html>`, stopping every SVG keyframe and parallax transform immediately (`aria-pressed="true"`).
  - Under `@media (prefers-reduced-motion: reduce)`, all keyframes are disabled (`animation: none !important`), parallax never attaches, and `#motion-toggle` stays hidden.

---

## 5. Responsive Cropping Spec (`360`, `768`, `1280`, `1600 px`)

Because `hero-concept.svg` uses `preserveAspectRatio="xMidYMax slice"`, cropping happens cleanly from the left/right edges while keeping the bottom horizon, calm bay, and centered-right sailboat intact—never distorting geometry.

| Viewport Width | `.hero-stage` Min-Height | Horizontal Crop Behaviour | Focal Elements Visible | Product Window Position |
| --- | --- | --- | --- | --- |
| **360 px** (Compact phone) | `34rem` (`544px`) | Shows centre `~640` SVG units (`x ≈ 480–1120`); near cypress coves crop off naturally so the open bay stays uncluttered. | Full headline & stacked CTAs in clear sky; sailboat (`x=960`) visible on right side of bay; soft fade into canvas. | Sits immediately below bay fade (`margin-top: -1.25rem`), full-width minus `16px` gutters; switcher scrolls/wraps cleanly. |
| **768 px** (Tablet) | `40rem` (`640px`) | Shows `~1080` SVG units (`x ≈ 260–1340`). | Sun/moon (`x=1196`), headland beacon (`x=1267`), sailboat (`x=960`), and birds all visible; side-by-side CTAs. | Overlaps lower bay fade (`margin-top: -3.5rem`) with full 6-option pill switcher. |
| **1280 px** (Desktop) | `46rem` (`736px`) | Shows `~1420` SVG units (`x ≈ 90–1510`). | Full panorama: left/right cypress tips, both mountain tiers, sun/moon + reflection column, sailboat + wake, birds. | Overlaps lower bay (`margin-top: -5.5rem`); top half of Mac window is visible right at the fold on `1280×800`/`900`. |
| **1600+ px** (Wide desktop) | `49rem` (`784px`) | Full `1600` SVG width visible (above `1600px`, SVG spans up to `100vw` centred seamlessly on matching sky/canvas gradients). | Complete edge-to-edge composition with generous framing coves and deep breathing room around centered `1184px` content measure. | Overlaps lower bay (`margin-top: -6.5rem`); dramatic floating elevation over still water. |
