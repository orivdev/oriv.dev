# Oriv Home Page Revision Spec (`home-v3`)

> Design specification for revising `site/index.html` **below the hero** on branch `landing-v2`. Built for Astra to implement directly into `site/index.html`, `site/assets/tokens.css`, `site/assets/landing.css`, and `site/assets/landing.js` without modifying `/features/`, `/passwords/`, `/privacy/`, `/support/`, or `404.html`.

---

## 1. Design Direction & Guardrails

### What stays unchanged
- **Header:** Sticky glass header (`.site-header`), brand link, nav links, `#theme-toggle`, GitHub link, `[data-download]` button, and mobile menu drawer.
- **Opening view:** Coastal bay SVG illustration, `#motion-toggle`, `Public beta · v0.30.33 · macOS 26+` pill, `Quiet by design.`, intro lead, primary/secondary buttons, meta line, and the docked 6-view Mac screenshot switcher under it.
- **Footer & `#dl-modal`:** Preserve the exact footer structure and the `#dl-modal[data-state="ready"]` / `.dl-ready` release-script contract (single DMG URL, dynamic `.oriv-version` sync).
- **Detail pages untouched:** All fine specs (pt widths, RAM formulas, filter lists, full shortcut tables, sync tables, Passwords security internals) stay on `/features/` and `/passwords/`.

### Core shift in `home-v3`
- **Visual-first storytelling:** Every feature area is communicated through a calm, tactile HTML/CSS/SVG UI vignette or interactive real-screenshot stage instead of multi-paragraph spec cards or tables.
- **Strict text budget:** At most **one short editorial headline** (New York serif + italic mulberry accent) and **one crisp sentence** per feature area. No lists of specs, no standalone shortcut table, no Continuity matrix. Numbers appear only where they are the point (`v0.30.33`, `macOS 26+`, `iOS 26+`, `30 days`, `45 symbols`, or miniature live UI figures inside `aria-hidden` vignettes).
- **Quiet "Learn more" links:** Every section provides a restrained inline `→` link directly to the matching anchor on `/features/` or `/passwords/`.
- **Zero external requests:** System fonts, inline SVG icons, and existing local images in `site/assets/`.

### Factual invariants (must never be contradicted)
1. **iPhone rollout:** TestFlight beta first, then the App Store — it is not out yet.
2. **Oriv Passwords:** Beta, off by default, zero Oriv servers (syncs via the user's own iCloud).
3. **AI agent sign-in:** Mac only, beta, off by default; Touch ID approves exact front-tab origin only; Oriv fills directly so the agent never sees passwords, codes, notes, or passkeys.
4. **Passkeys:** Work in Safari and other apps via Oriv Passwords AutoFill; passkeys inside Oriv's own browser tabs await an Apple browser permission.
5. **Telemetry:** Zero analytics, crash reporters, remote suggestion servers, or background filter fetches.

---

## 2. Design System Reuse & Token Extensions

Reuse `site/assets/tokens.css` as-is. Add **five** minimal vignette surface tokens (mirrored under `:root`, `:root[data-theme="dark"]`, and `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }`):

| Token | Light | Dark | Purpose |
| --- | --- | --- | --- |
| `--oriv-vignette-stage` | `#f4ece2` | `#19131e` | Recessed showcase well inside vignette cards |
| `--oriv-vignette-chrome` | `rgba(255, 253, 249, 0.92)` | `rgba(38, 29, 45, 0.94)` | Miniature macOS window frame surface |
| `--oriv-vignette-glass` | `rgba(255, 250, 244, 0.78)` | `rgba(52, 39, 62, 0.76)` | Miniature Liquid Glass sidebar fill |
| `--oriv-vignette-pill` | `rgba(56, 22, 42, 0.065)` | `rgba(255, 232, 240, 0.08)` | Hairline chip/pill fill inside vignettes |
| `--oriv-vignette-bar` | `rgba(56, 22, 42, 0.12)` | `rgba(255, 232, 240, 0.14)` | Skeleton article line bars inside miniature pages |

Under `@media (prefers-contrast: more), (prefers-reduced-transparency: reduce)`, map `--oriv-vignette-glass` to `var(--oriv-bg-surface)`.

---

## 3. Section Order & Preserved Anchors

| # | Anchor ID(s) | Band Surface | Visual Archetype |
| --- | --- | --- | --- |
| 0 | `#opening` | *(Preserved hero)* | Coastal bay + docked 6-view Mac showcase |
| 1 | `#features` > `#browsing`, `#address` | Canvas (`--oriv-bg-canvas`) | Interactive 4-tab macOS vignette stage + quiet 3-item capability strip |
| 2 | `#profiles` | Subtle (`--oriv-bg-subtle`) | Interactive Mac Window Look Studio (profile dock + Glass/Flat + tint swatches + real screenshot) |
| 3 | `#privacy` | Canvas | Real Site Privacy popover on warm mat + 3 visual protection vignettes |
| 4 | `#private` | Subtle | Real Amethyst Dusk window + cross-app link banner & per-tab memory vignettes |
| 5 | `#passwords` | Canvas | 3-column equal-height visual vault bento (Touch ID AutoFill, TOTP ring, Credential Exchange) |
| 6 | `#ai-agents` | Canvas (Dark Mulberry spotlight card) | Full-width dark velvet spotlight with interactive 3-step Touch ID blind-fill flow |
| 7 | `#sync` > `#iphone` | Subtle | Visual sync-vs-local boundary chips + dual iPhone frames & Handoff arc on cool mat |
| 8 | `#craft` | Canvas | 3-column craft vignette gallery (Developer tools, WebKit & media, Oriv Pulse) |
| 9 | `#releases` | Subtle (tight band) | Slim 4-milestone horizontal release ribbon |
| 10 | `#download` | Canvas | Asymmetric 7/5 Mac & iPhone platform cards |
| 11 | `#faq` | Subtle | Centered 7-question concise `<details>` accordion |
| 12 | `#open-source` | Canvas | Centered editorial closing band + footer + `#dl-modal` |

---

## 4. Detailed Section Specifications

### Section 1 — Browsing & tabs (`#features` / `#browsing`, `#address`)
- **Eyebrow & badge:** `Browsing & tabs` · `Mac` (`.badge-info`)
- **Headline:** `Every tab, ` *`where you left it.`*
- **One sentence:** `A floating Liquid Glass sidebar, side-by-side splits, and fast keyboard switching keep your focus unbroken.`
- **Visual concept & anatomy:**
  - Single elevated showcase container (`.stage-shell`) holding a 4-tab segmented control (`role="tablist"`) paired with a live `aria-live="polite"` one-line caption, above a recessed macOS canvas (`.stage-canvas`) displaying one pure HTML/CSS/SVG miniature browser window at a time (all miniature windows marked `aria-hidden="true"`):
    1. **Sidebar & rail (`⌥⌘S`)** — Miniature Mac window with traffic lights, 4-tile pinned cluster, 3 tabs (one with crisp inline SVG muted-speaker icon), bottom emoji profile dock, and article pane.
    2. **Split View (`⌥⌘\`)** — Dual-pane window with top mulberry focus bar on the active left pane, hairline draggable divider grip, and right reference/code pane.
    3. **Command bar (`⌘T`, `id="address"`)** — Softly frosted backdrop over an article with floating command bar showing typed query `field`, `+ New tab`, `→ Switch`, and `gh ⇥ Search GitHub`.
    4. **Control-Tab (`⌃Tab`)** — Frosted centered horizontal recent-tab HUD showing 4 miniature page cards.
  - Directly inside the bottom of `.stage-shell`, separated by a hairline border, a quiet **3-column icon-led strip** (no heavy cards):
    - **Memory-aware tabs:** `Recent pages keep your scroll, video time, and unsent text intact.`
    - **Auto-archive** (`Off by default` badge): `Quietly clears idle tabs on your schedule while sparing active work.`
    - **Downloads, Reader & Find:** `Resumable downloads, calm page reading, and floating in-page find.`
- **Motion & reduced-motion state:**
  - *Animated:* Sidebar smoothly breathes between expanded (`12.75rem`) and slim favicon rail (`3.5rem`) over `7.5s`; Split View slides the right pane in (`6.5s`); Command Bar alternates selection highlight between rows 1 and 2 (`6s`) with blinking caret; Control-Tab cycles focus highlight between card 2 and card 3 (`6s`).
  - *Reduced / paused motion (`prefers-reduced-motion: reduce` or `[data-motion="paused"]`):* Animations freeze cleanly at fully readable static frames — expanded sidebar showing all labels and pins, both split panes side by side, Command Bar open on row 1, Control-Tab HUD focused on card 2 (previous tab).
- **Responsive (360–1600 px):**
  - `≥ 1024 px`: 4 tabs on one pill row beside the live caption; 3-column quiet strip below.
  - `768–1023 px`: Caption wraps cleanly below tab bar; quiet strip becomes 2 columns with the 3rd item spanning full width.
  - `360–767 px`: Tab bar becomes a crisp `2×2` grid (`border-radius: var(--oriv-radius-lg)`) hiding `<kbd>` glyphs; miniature sidebar locks to its slim `3.5rem` icon rail; Control-Tab HUD shows `2×2` cards; quiet strip stacks 1 column. All buttons meet `≥ 44px` tap height.
- **Learn more links:** `Explore tabs & browsing →` (`/features/#tabs`) and `All Mac shortcuts →` (`/features/#shortcuts`).

---

### Section 2 — Profiles & looks (`#profiles`)
- **Eyebrow:** `Profiles & looks`
- **Headline:** `Separate spaces, ` *`styled to match.`*
- **One sentence:** `Keep Personal, Work, and Study isolated in place, each with its own cookies, emoji tile, and Mac window look.`
- **Visual concept & anatomy:**
  - Asymmetric **5 / 7 split**:
  - **Left (5 cols):** Two compact control panels:
    - *Profile dock panel:* 3 interactive profile tiles (`Personal`, `Work`, `Study`) with rounded-square emoji badges (`🌿`, `💼`, `📚`) and color rings, labeled `45 symbols or any emoji`, plus 3 tiny isolation chips (`Separate cookies & storage`, `Own tabs & bookmarks`, `Switch in place`).
    - *Mac window look panel:* `Glass` / `Flat` interactive segmented switch, 8 tactile tint swatches (Mulberry, Ocean, Fern, Amber, Slate, Rose, Sage, Lavender), and a visual 4-dot appearance strip (`System · Light · Dark · Black`).
  - **Right (7 cols):** Live `.look-stage` mat wrapping a real Mac screenshot (`mac-page-personal.webp`, swapping to `mac-profile-work.webp` / `mac-profile-study.webp` on profile click). Picking any swatch or toggling `Glass` vs `Flat` updates the live gradient/matte frame and `aria-live="polite"` status pill (`Personal · Glass · Mulberry`), beside `Adapts to page header`.
- **Motion & reduced-motion state:**
  - *Animated:* Smooth `420ms` background tint transition when switching profile, swatch, or Glass/Flat finish.
  - *Reduced / paused motion:* Instant state switch with zero transition delay; initial static frame (`Personal · Glass · Mulberry`) is completely self-explanatory.
- **Responsive (360–1600 px):**
  - `≥ 1024 px`: 5 / 7 side-by-side split.
  - `768–1023 px`: Stacks cleanly to 1 column (controls above live preview); profile dock stays 3-up.
  - `360–767 px`: Profile dock stacks cleanly to 1 column; swatch hit targets expand to `44×44 px`.
- **Learn more link:** `Profiles & appearance →` (`/features/#profiles`).

---

### Section 3 — Privacy & blocking (`#privacy`)
- **Eyebrow & badge:** `Privacy & blocking` · `No telemetry` (`.badge-success`)
- **Headline:** `Protected by default, ` *`site by site.`*
- **One sentence:** `Bundled WebKit rules block ads, trackers, and cookie banners locally, with zero analytics or remote filter fetches.`
- **Visual concept & anatomy:**
  - **5 / 7 split**:
  - **Left (5 cols):** Real `mac-site-privacy.webp` popover centered on `.stage-mat--warm`.
  - **Right (7 cols):** 3-tile visual bento (1 full-width top tile + 2 equal tiles below):
    1. **Per-site shields, never cloud lists:** Interactive `Off / Balanced / Strict` mode switcher updating a shield ring tint and single status line (`Balanced protection · Ads, trackers & YouTube filter on · Streaming auto-exempt`), plus 3 quiet chips (`Bundled EasyList & EasyPrivacy`, `YouTube filter`, `Streaming defaults stay playable`). Caption: `Dial blocking up, pause for a broken site, or forget a domain without losing bookmarks.`
    2. **Cookie banners handled:** Miniature article card with a consent bar that rejects and reveals a green `Banner rejected` badge. Caption: `Opts out automatically by default, with hide-only or off per site.`
    3. **Clean links & HTTPS:** Miniature lock + URL pill showing `example.com/post` crisp and `?utm_id=9x` struck through and trimmed, with `HTTPS upgrade` and `GPC signal` micro-chips. Caption: `Strips tracking parameters on navigation and share while leaving local addresses alone.`
- **Motion & reduced-motion state:**
  - *Animated:* Cookie bar slides down and fades out while `Banner rejected` pops in (`5.5s` loop); `?utm_id=9x` gently collapses and reappears (`5.5s` loop); shield ring color transitions on mode click.
  - *Reduced / paused motion:* Cookie bar stays dismissed with `Banner rejected` clearly visible; URL pill displays `example.com/post` beside struck-through `?utm_id=9x` statically at `0.45` opacity.
- **Responsive (360–1600 px):**
  - `≥ 1024 px`: 5 / 7 split with 2-up lower tiles.
  - `768–1023 px`: Stacks popover mat above the right bento; lower tiles stay 2-up.
  - `360–767 px`: Everything stacks 1 column; popover scales smoothly up to `17.5rem`.
- **Learn more link:** `Privacy & blocking details →` (`/features/#privacy`).

---

### Section 4 — Private browsing (`#private`)
- **Eyebrow & badge:** `Private browsing` · `Amethyst Dusk` (`.badge-private`)
- **Headline:** `Open privately, ` *`leave no trace.`*
- **One sentence:** `Each private tab starts with fresh memory-only storage, and links from other apps open signed out by default.`
- **Visual concept & anatomy:**
  - **7 / 5 split**:
  - **Left (7 cols):** Real `mac-private.webp` screenshot in an Amethyst Dusk-bordered `.mac-frame--private`.
  - **Right (5 cols):** Two stacked visual vignettes:
    1. **Links from other apps:** Miniature flow `Mail / Messages link → Signed out` above an Amethyst Dusk `"Opened privately"` bar with a crisp `Move to Work ↗` pill. Caption: `Move just the URL into a profile anytime — cookies stay behind.`
    2. **Isolated per tab:** Three dashed-lavender memory capsules (`Tab 1 · Own store`, `Tab 2 · Own store`, `Tab 3 · Own store`). Caption: `Memory-only cookies and caches clear the moment the tab closes.`
- **Motion & reduced-motion state:**
  - Calm static composition by design (no gratuitous looping motion); hover transitions respect reduced-motion pause.
- **Responsive (360–1600 px):**
  - `≥ 1024 px`: 7 / 5 split.
  - `≤ 1023 px`: Stacks screenshot above the two vignette tiles; memory bubbles remain 3-up down to `360px`.
- **Learn more link:** `How private browsing works →` (`/features/#privacy`).

---

### Section 5 — Oriv Passwords (`#passwords`)
- **Eyebrow & badges:** `Oriv Passwords` · `Beta` · `Off by default` · `Zero Oriv servers`
- **Headline:** `Save a login once. ` *`Fill it everywhere.`*
- **One sentence:** `An optional, end-to-end encrypted vault synced through your own iCloud, working right alongside Apple Passwords.`
- **Visual concept & anatomy:**
  - **3-column equal-height visual vault bento** (`.trio-grid`, consistent `min-height: 10rem` vignette wells so all titles align on one horizontal baseline):
    1. **Encrypted vault & AutoFill:** Miniature login fields (`alex@example.com · Saved` + green `•••••••••••• · Filled ✓`) above a concentric fingerprint `Touch ID · Face ID` pill. Caption: `Fill logins in Oriv, Safari, and other apps with biometric unlock and a recovery key.`
    2. **Verification codes & warnings:** Six split monospace OTP boxes (`4 8 2   9 1 6`) beside an animated SVG radial countdown ring, with `QR page scan` and `Private leak checks` chips. Caption: `AutoFill split-digit TOTP codes, spot weak passwords, and recover items for 30 days.`
    3. **Passkeys & direct import:** Miniature bidirectional bridge (`Apple Passwords ⇄ Oriv Vault`) with `File-free transfer` and `Passkeys · Safari & apps` chips. Caption: `Move logins without files. Passkeys in Oriv’s own tabs await an Apple browser permission.`
- **Motion & reduced-motion state:**
  - *Animated:* Subtle soft ring pulse on `Touch ID · Face ID` (`3.6s`) and continuous circular countdown sweep on the TOTP SVG ring (`12s`).
  - *Reduced / paused motion:* Both hold statically — crisp static biometric pill and TOTP arc paused cleanly at 75% progress (`stroke-dashoffset: 22`).
- **Responsive (360–1600 px):**
  - `≥ 1024 px`: 3 equal columns.
  - `768–1023 px`: 2 columns, 3rd card spans full width.
  - `360–767 px`: 1 column; OTP digit boxes scale down cleanly (`1.55rem`) so all 6 digits + countdown ring fit comfortably at `360px`.
- **Learn more link:** `Read the Passwords & security guide →` (`/passwords/`).

---

### Section 6 — AI agent sign-in (`#ai-agents`)
- **Surface:** Full-width `.card-spotlight` (deep mulberry-obsidian radial gradient with grain overlay) nested directly beneath Section 5.
- **Badges:** `AI agent sign-in` · `Mac only` · `Beta` · `Off by default`
- **Headline:** `You approve the site. ` *`Oriv fills the login.`*
- **One sentence:** `Approve a local Mac MCP agent on your front tab with Touch ID — Oriv enters the password or code directly so the agent never sees your credentials.`
- **Visual concept & anatomy:**
  - **5 / 7 split inside the dark spotlight card:**
  - **Left (5 cols):** Badges, serif headline, one sentence, warm peach `How AI agent sign-in stays safe →` link, and a hairline-separated single row of 3 concise guardrail chips (`✓ Exact site only`, `✓ Never private windows`, `✓ Revoke anytime`).
  - **Right (7 cols):** Dark translucent interactive stage (`.agent-stage`) with a keyboard-operable 3-step tab bar (`1 · Agent requests`, `2 · Touch ID approves` [initial active], `3 · Oriv fills blindly`), a 3-node visual diagram (`Local MCP · Claude (Unix socket)` → centered fingerprint `Touch ID` gate → `Front Tab · app.example.com · Filled by Oriv`), and an `aria-live="polite"` green confirmation strip (`Touch ID confirms exact origin app.example.com on your front tab · Secrets never leave Oriv`).
- **Motion & reduced-motion state:**
  - *Animated:* Smooth `220ms` border/surface highlight transitions as the user steps through 1 → 2 → 3 via click or Arrow keys.
  - *Reduced / paused motion:* Instant highlight switch; initial static Step 2 (`Touch ID approves`) tells the complete security story at a glance.
- **Responsive (360–1600 px):**
  - `≥ 1024 px`: 5 / 7 horizontal spotlight split; 3-column flow diagram.
  - `768–1023 px`: Stacks copy above interactive stage; 3-column diagram remains horizontal.
  - `360–767 px`: Step tabs and 3-node diagram stack vertically in reading order (Agent → Touch ID → Front Tab).
- **Learn more link:** `How AI agent sign-in stays safe →` (`/passwords/#agents`).

---

### Section 7 — iPhone & Continuity (`#sync` / `#iphone`)
- **Eyebrow & badge:** `iPhone & Continuity` · `TestFlight, then App Store` (`.badge-neutral`)
- **Headline:** `Pick up on ` *`iPhone.`*
- **One sentence:** `The same SwiftUI browser with bottom glass controls and opt-in iCloud Continuity — coming to TestFlight first, then the App Store.`
- **Visual concept & anatomy:**
  - **6 / 6 split**:
  - **Left (6 cols):** Replaces the old dense 5-row sync table with **two scannable visual boundary cards** using quiet chips:
    - *Syncs via your iCloud (opt-in)* (`Continuity` badge): `Profiles & icons`, `Regular tabs`, `Bookmarks`, `Recent history`, `Site rules`, `Handoff & Open on Device`.
    - *Stays on each device* (`Local only` badge): `Cookies & sessions`, `Private tabs`, `Downloads & forms`, `Mac window Look`, `Developer settings`.
  - **Right (6 cols):** `.stage-mat--cool` holding a floating **Handoff Arc pill** (`Mac · Work  ---•---  iPhone`) above the staggered real iPhone pair (`iphone-tabs.webp` + `iphone-page.webp`).
- **Motion & reduced-motion state:**
  - *Animated:* Warm mulberry glint travels gently left-to-right along the dashed Handoff track (`3.4s` ease-out loop).
  - *Reduced / paused motion:* Glint rests centered on the dashed line between `Mac · Work` and `iPhone`.
- **Responsive (360–1600 px):**
  - `≥ 1024 px`: 6 / 6 split.
  - `≤ 1023 px`: Stacks boundary cards above the iPhone stage; dual iPhones scale proportionally inside the cool mat down to `360px`.
- **Learn more link:** `Continuity & sync boundaries →` (`/features/#continuity`).

---

### Section 8 — Under the hood: Developer tools, WebKit & media, Oriv Pulse (`#craft`)
- **Eyebrow:** `Under the hood`
- **Headline:** `Native speed, ` *`honest tools.`*
- **One sentence:** `Apple’s system WebKit engine, opt-in inspection tools, and a local companion monitor for website processes.`
- **Visual concept & anatomy:**
  - **3-column equal-height craft bento** (`.trio-grid`, equal `min-height: 10rem` wells, bottom-pinned `Learn more` links):
    1. **Developer tools:** Miniature clean DOM snippet (`<main id="article"><h1>Quiet by design.</h1></main>`) + `<kbd>⌥⌘I</kbd>`, `Off by default`, and `Private excluded` pills. Caption: `Inspect regular Mac or iPhone tabs with Web Inspector or Safari’s Develop menu.` Link: `Developer tools →` (`/features/#developer`).
    2. **WebKit & media:** Miniature horizon-tinted video frame with frosted `System WKWebView` & `AirPlay · Fullscreen` overlay pills, plus `Apple security updates` and `No Widevine DRM` chips. Caption: `Native system video playback with AirPlay, fullscreen, and iPhone Picture in Picture.` Link: `Media compatibility →` (`/features/#media`).
    3. **Oriv Pulse:** Miniature translucent macOS monitor showing 3 tabular hostname rows with proportional bars (`github.com · 42 MB`, `docs.example.com · 28 MB`, `webkit.org · 19 MB`) and footer note `Private tabs never listed · Local to your Mac`. Caption: `Open-source Mac companion that labels Web Content processes by regular tab hostname.` Link: `Explore Oriv Pulse →` (`/features/#pulse`).
- **Motion & reduced-motion state:**
  - *Animated:* Subtle breathing scale (`0.92 → 1.0`) on Oriv Pulse resource bars (`5s` alternate).
  - *Reduced / paused motion:* Static bars at full width (`1.0`).
- **Responsive (360–1600 px):**
  - `≥ 1024 px`: 3 equal columns.
  - `768–1023 px`: 2 columns + full-width 3rd card.
  - `360–767 px`: 1 column stack.
- **Learn more links:** `/features/#developer`, `/features/#media`, `/features/#pulse`.

---

### Section 9 — What's new (`#releases`)
- **Band:** Subtle, tight vertical padding (`.band-subtle.band-tight`). Moved below the core feature story so the hero flows directly into product visuals rather than a changelog wall.
- **Eyebrow:** `What’s new`
- **Headline:** `Built in ` *`public beta.`*
- **Visual concept & anatomy:**
  - Slim **4-column horizontal milestone ribbon** (`.release-ribbon`). Each tile contains strictly: mono version pill + 3–4 word title + single concise line:
    1. `v0.30.33` — **Apple Passwords transfer:** `Direct file-free review in Oriv’s Mac Passwords window.`
    2. `v0.30.30–32` — **Passkeys & AI agents:** `Safari passkeys and Touch ID agent sign-in (beta, off by default).`
    3. `v0.30.29` — **TOTP & security checks:** `Verification codes, private leak warnings, and 30-day recovery.`
    4. `v0.30.16–22` — **Command bar & Split View:** `Floating ⌘T bar, drag-to-split panes, and Control-Tab recents.`
- **Motion & reduced-motion state:** Pure static editorial ribbon; no continuous motion.
- **Responsive (360–1600 px):** 4 columns (`≥ 1024 px`) → 2×2 grid (`768–1023 px`) → 1 column (`≤ 767 px`).
- **Learn more link:** `All releases on GitHub →` (`https://github.com/orivdev/browser/releases`).

---

### Section 10 — Download (`#download`)
- **Eyebrow:** `Get Oriv`
- **Headline:** `Ready on Mac. ` *`iPhone up next.`*
- **One sentence:** `Free and MIT open source for macOS 26+, with the iPhone app heading to TestFlight first.`
- **Visual concept & anatomy:**
  - **7 / 5 asymmetric split** (`align-items: stretch`):
  - **Left (7 cols, primary surface card):** Oriv app icon (`48×48`), `Public beta · v0.30.33` badge (dynamic `.oriv-version`), `Oriv for Mac`, one sentence (`Signed, notarized universal DMG for Apple silicon and Intel (macOS 26+), with optional background Sparkle updates.`), primary `Download for Mac` button (`[data-download]`, opens `#dl-modal`), and `Release notes & checksums →`.
  - **Right (5 cols, subtle recessed card):** Minimal iPhone SVG icon tile, `TestFlight, then App Store` badge, `Oriv for iPhone`, one concise line (`Targets iOS 26+ on iPhone. Not on the App Store yet — TestFlight beta opens first.`), and `Follow releases on GitHub →`.
- **Motion & reduced-motion state:** Standard button lift hover only; disabled under reduced motion.
- **Responsive (360–1600 px):** 7 / 5 split (`≥ 1024 px`) → stacked 1 column (`≤ 1023 px`); Download CTA goes full width below `768 px`.
- **Learn more link:** `Release notes & checksums →` & `Follow releases on GitHub →` (`https://github.com/orivdev/browser/releases`).

---

### Section 11 — FAQ (`#faq`)
- **Eyebrow:** `Questions`
- **Headline:** `Straight answers, ` *`no fine print.`*
- **Visual concept & anatomy:**
  - Centered single-column native `<details>` accordion (`max-width: 48rem`) with **7 concise questions** (1–2 sentence direct answers each, preserving every accuracy invariant):
    1. *Is Oriv really free and open source?*
    2. *Does Oriv collect any analytics or telemetry?*
    3. *When is the iPhone app coming out?*
    4. *How does Oriv Passwords work alongside Apple Passwords?*
    5. *Can I use passkeys in Oriv right now?*
    6. *How safe is AI agent sign-in on Mac?*
    7. *How do updates work on Mac?*
- **Motion & reduced-motion state:** `+` rotates `45deg` to `×` over `220ms` on open; instant under reduced motion.
- **Responsive (360–1600 px):** Centered `48rem` column across desktop, full container width with `≥ 44px` tap-height summaries on mobile.
- **Learn more links:** Visitors needing deeper specs use header/footer links to `/features/`, `/passwords/`, `/privacy/`, and `/support/`.

---

### Section 12 — Open source finale (`#open-source`)
- **Visual concept & anatomy:**
  - Centered calm closing band with Oriv icon (`64×64`), serif headline `Made in the ` *`open.`*, one sentence (`Built with SwiftUI and Apple WebKit. Free, inspectable, MIT-licensed, and zero telemetry.`), subtle 3-pill strip (`MIT License`, `SwiftUI & WebKit`, `Zero telemetry`), primary `Download for Mac` (`[data-download]`), and secondary `View source on GitHub`.
- **Motion & reduced-motion state:** Static composition with standard button hover lift (suppressed under reduced motion).
- **Responsive (360–1600 px):** Centered across all widths; action buttons stack full-width below `768 px`.
- **Learn more link:** `View source on GitHub` (`https://github.com/orivdev/browser`).

---

## 5. Accessibility & Implementation Notes for Astra

1. **Decorative visuals vs. interactive controls:**
   - Every miniature UI illustration (`.mini-mac`, `.cookie-page`, `.url-pill`, `.handoff-banner`, `.mem-bubbles`, `.mini-login`, `.otp-wrap`, `.exchange-row`, `.agent-flow`, `.handoff-arc`, `.craft-code`, `.craft-media`, `.pulse-rows`) carries `aria-hidden="true"`, paired directly with a visible heading, one-line caption, or `aria-live="polite"` readout.
   - All interactive controls (`#browsing [role="tablist"]`, `.profile-dock`, `[data-finish]`, `.swatch-row`, `#privacy [data-mode]`, `.agent-steps`) support `Tab`, `ArrowLeft`/`ArrowRight`, `Home`/`End`, and show `:focus-visible` rings.
2. **Global motion pause:** Connect the existing `#motion-toggle` button in the hero so setting `document.documentElement.dataset.motion = "paused"` freezes **both** the hero bay SVG animations and every `home-v3` vignette animation cleanly in its static resting frame.
3. **Contrast & High Contrast mode:** All text/badge/button pairs reuse verified AA/AAA contrast tokens from `site/assets/tokens.css` in both Light and Dark themes. High-contrast / reduced-transparency overrides replace translucent vignette glass with solid `--oriv-bg-surface`.
4. **Reference files in this folder:**
   - `mockup.html` — Complete self-contained below-the-hero HTML mockup (supports `?theme=light|dark` and `?motion=paused`).
   - `mockup.css` — Complete stylesheet reusing `site/assets/tokens.css` plus the 5 vignette tokens.
   - `mockup.js` — Minimal interactive controller (~115 lines).
   - `renders/` — Full-page PNG renders at `1280px` and `375px` in both light and dark themes (`home-v3-1280-light.png`, `home-v3-1280-dark.png`, `home-v3-375-light.png`, `home-v3-375-dark.png`).
