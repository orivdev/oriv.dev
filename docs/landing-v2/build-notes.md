# Build Notes for Astra (`landing-v2`)

> Implementation checklist, non-negotiable constraints, and engineering guardrails for building `oriv.dev` from [`design-system.md`](design-system.md), [`content.md`](content.md), and [`opening.md`](opening.md).

---

## 1. Non-Negotiable Preservation Rules

1. **Sparkle update feeds — NEVER touch or move:**
   - `site/appcast.xml` (`https://oriv.dev/appcast.xml`)
   - `site/pulse/appcast.xml` (`https://oriv.dev/pulse/appcast.xml`)
   - These URLs are compiled into shipped Oriv Browser and Oriv Pulse binaries.
2. **Release-script download URL & modal contract:**
   - The exact DMG URL:
     `https://github.com/orivdev/browser/releases/download/v0.30.33/Oriv-0.30.33-macOS.dmg`
     must exist in **one place only** inside `site/index.html`: on the `.dl-ready` anchor inside `<dialog id="dl-modal" data-state="ready">`, directly beneath `<!-- The release script updates this URL in place. -->`.
   - Keep `id="dl-modal"`, `data-state="ready"`, and `.dl-ready` intact so release automation and QA checks keep working without changes.
   - All Download buttons across the page must trigger `dialog.showModal()` via `[data-download]` (`aria-haspopup="dialog"`).
   - **Tip to prevent stale version badges:** Read the version string dynamically from `document.querySelector('#dl-modal a.dl-ready').href` (matching `/v(\d+\.\d+\.\d+)/`) in `landing.js` to populate any `.oriv-version` span (with `v0.30.33` as static HTML fallback). That way when the release script bumps the DMG URL via `sed`, every version badge on the page stays in sync automatically!
3. **Zero external network requests:**
   - No Google Fonts, CDN scripts, icon fonts, third-party analytics, embeds, or external images.
   - Keep `<meta http-equiv="x-dns-prefetch-control" content="off">` in `<head>`.
   - Inline SVG icons via a hidden `<svg class="symbols">` sprite (or inline SVG directly).
4. **Privacy hygiene (no PII):**
   - Include **no personal names, email addresses, or Apple developer team IDs** anywhere in HTML, CSS, JS, comments, or metadata.
   - *Note:* Existing `site/privacy/index.html` and `site/support/index.html` contain a personal name in their legacy `<footer>`; if Astra updates those shared footers during the redesign, replace it with `Oriv · MIT License` (confirm with the owner if unsure before editing `privacy/`).
5. **Preserved files & outbound links:**
   - Keep `site/CNAME`, `site/.nojekyll`, `site/robots.txt`, `site/sitemap.xml`, `site/404.html`.
   - Preserve navigation/footer links to `privacy/`, `support/`, `pulse/`, `https://github.com/orivdev/browser`, `https://github.com/orivdev/browser/releases`, and `https://github.com/orivdev/browser/issues`.
   - If Phase 2 subpages (`/features/`, `/passwords/`) are built, add them to `site/sitemap.xml`.

---

## 2. Backwards-Compatible Anchor IDs

Preserve existing fragment IDs (or attach alias `id`s on wrapper elements) so bookmarks and shared links from v1 keep scrolling to the right place:
- `#opening` — Hero top
- `#features` — Main features section (can wrap `#browsing`)
- `#profiles` — Profiles & Appearance section
- `#address` — Command bar / Address bar card
- `#passwords` — Oriv Passwords & AI Agents section
- `#privacy` and `#private` — Privacy & Private Windows section
- `#sync` — iPhone & Continuity section (alongside `#iphone`)
- `#open-source` — Open Source finale

---

## 3. Theme Switching Without Flash (FOUC)

1. Default behaviour respects `@media (prefers-color-scheme: dark)` automatically when `data-theme` is unset on `<html>`.
2. Add a tiny (~200-byte) synchronous inline `<script>` in `<head>` (before stylesheets paint) to read `localStorage.getItem('oriv-theme')` and set `document.documentElement.dataset.theme` (`light` or `dark`) if previously chosen, avoiding any light→dark flash.
3. Mirror dark tokens under both:
   - `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`
   - `:root[data-theme="dark"] { ... }`
4. **Inline `hero-concept.svg`** directly inside `.hero-art` in `site/index.html` (rather than `<img src="assets/hero-concept.svg">`) so toggling `data-theme` updates the illustration's sky, sun/moon, stars, water, and beacon live with zero delay or extra fetch.

---

## 4. Asset & Screenshot Inventory

All real app screenshots are already present in `docs/landing-v2/shots/`:
- **Mac (2880 × 1696):** `mac-page-personal.webp`, `mac-profile-work.webp`, `mac-profile-study.webp`, `mac-start.webp`, `mac-address.webp`, `mac-private.webp`
- **Mac Popover (720 × 1118):** `mac-site-privacy.webp`
- **iPhone (804 × 1748):** `iphone-tabs.webp`, `iphone-page.webp`, `iphone-private.webp`, `iphone-bookmarks.webp`, `iphone-suggestions.webp`, `iphone-settings.webp`
- **Brand:** `site/assets/Oriv-Icon-Default.png`, `site/assets/Oriv-Mark.svg`, `site/assets/grain.svg`, `site/assets/favicon-32.png`, `site/assets/apple-touch-icon.png`, `site/assets/og.jpg`

### Future drop-in screenshot opportunities (not required to launch v2)
If the owner later captures new app screenshots, the layout already has natural slots for:
- `mac-split-view.webp` → Split View card or hero switcher tab
- `mac-command-bar.webp` → Command Bar (`⌘T`) card
- `mac-passwords.webp` → Oriv Passwords section

---

## 5. Performance & Accessibility Verification Checklist

Before merging `landing-v2` to `main`, Astra should verify:

- [ ] **Single `<h1>`** (`Quiet by design.`), valid heading nesting (`h1 → h2 → h3`), landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), working `.skip-link`.
- [ ] **Contrast:** All text/badge/button/focus pairs meet WCAG 2.1 AA in both Light and Dark themes (verified values in `design-system.md §2.2`).
- [ ] **Keyboard navigation:** Every interactive element (theme toggle, motion toggle, mobile drawer, 6-view Mac screenshot switcher, `<details>` FAQ items, `[data-download]` buttons, `#dl-modal` close button & Escape) is reachable by `Tab`, shows `:focus-visible`, and restores focus cleanly on close.
- [ ] **Responsive check:** No horizontal overflow at `360px`, `560px`, `768px`, `1024px`, `1280px`, and `1600px`. Spec tables scroll smoothly inside `.table-wrap` on narrow screens.
- [ ] **Reduced motion & high contrast:** Confirm `@media (prefers-reduced-motion: reduce)` freezes SVG animations, parallax, and hover transforms; confirm `@media (prefers-contrast: more)` replaces glass fills with opaque surfaces and strengthens borders.
- [ ] **LCP & lazy loading:** Hero Mac screenshot (`mac-page-personal.webp`) has `fetchpriority="high"` and explicit `width="2880" height="1696"`; every screenshot below the fold has `loading="lazy" decoding="async"`.
- [ ] **Zero external requests:** Verify in DevTools Network panel (or headless audit) that 100% of requests go to `oriv.dev` / `localhost` only.
- [ ] **No build step:** Everything serves cleanly from `site/` via `python3 -m http.server`.
- [ ] **Accuracy check:** Re-verify the five factual invariants from `content.md` (iPhone = "TestFlight, then App Store"; passkeys inside Oriv tabs wait on Apple permission; Oriv Passwords = beta & off by default; AI agents = Mac only, beta, off by default; zero analytics/telemetry).
