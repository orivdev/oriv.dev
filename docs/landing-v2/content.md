# Oriv Website Content & Information Architecture (`landing-v2`)

> **Goal:** Present everything Oriv has actually shipped across its public beta (`0.30.0`–`0.30.33`) with clarity, honesty, and breathing room—never exaggerating, never hiding real capabilities, and citing the exact CHANGELOG version or feature doc for every claim.
>
> **Accuracy invariants (mandatory):**
> - iPhone is **not on the App Store yet**: always state *"TestFlight, then App Store."*
> - Passkeys inside Oriv's own tabs **wait on an Apple permission** (available in Safari and other apps via Oriv Passwords AutoFill today).
> - **Oriv Passwords** is **beta** and **off by default**.
> - **AI agent sign-in** is **Mac only**, **beta**, and **off by default**.
> - **No analytics or telemetry** in Oriv or on `oriv.dev`.
> - **No personal names, emails, or Apple team IDs** anywhere on the site.

---

## 1. Site Map & Page Recommendation

Keep the homepage (`site/index.html`) rich and self-contained—a visitor should understand every major capability without leaving it. Add **two optional deep-dive pages** so power users and security-minded evaluators can inspect full shortcut tables, vault cryptography, and developer-tool details without bloating the homepage:

| Route | Purpose | Priority |
| --- | --- | --- |
| `/` (`site/index.html`) | Complete product story: Hero + Interactive Mac showcase, What's New strip, Tabs & Sidebar, Profiles & Appearance, Command Bar / Control-Tab / Split View / Archive, Privacy & Ad Blocking, Oriv Passwords & AI Agents, iPhone & Continuity, Developer Tools / Reader / Media / Pulse, System Requirements & Download, FAQ, Open Source Finale. | **Required (Phase 1)** |
| `/passwords/` (`site/passwords/index.html`) | Deep dive into Oriv Passwords: AES-GCM vault architecture, 28-character recovery key, Credential Exchange import/export table, passkey & TOTP behaviour, Have I Been Pwned k-anonymity check, and Mac AI agent MCP workflow & security boundaries. | **Recommended (Phase 2)** |
| `/features/` (`site/features/index.html`) | Complete reference catalogue: full Mac keyboard shortcut directory, blocking mode matrix, sync allowlist, developer tools details, media compatibility notes, and Oriv Pulse integration. | **Recommended (Phase 2)** |
| `/privacy/` (`site/privacy/index.html`) | Existing privacy policy (preserved; upgrade footer to remove personal name and align tokens with `tokens.css`). | **Preserve** |
| `/support/` (`site/support/index.html`) | Existing support page (preserved; update password AutoFill note to mention optional Oriv Passwords alongside Apple Passwords, remove personal name from footer). | **Preserve** |
| `/pulse/` | Preserved external/companion link (`site/pulse/appcast.xml` must never move or change). | **Preserve** |

---

## 2. Homepage Section-by-Section Architecture & Final Copy (`site/index.html`)

### Navigation Header
- **Brand:** `[Oriv-Icon-Default.png]` `Oriv`
- **Links:** `Features` (`#browsing`) · `Privacy` (`#privacy`) · `Passwords` (`#passwords`) · `iPhone` (`#iphone`) · `FAQ` (`#faq`)
- **Right controls:** Theme toggle (`Light / Dark`) · `GitHub` (`https://github.com/orivdev/browser`) · `Download` button (`data-download`, opens `#dl-modal`).

---

### Section 1: Hero & Opening Showcase (`#opening`)
*Visual design specified in full in [`opening.md`](opening.md).*

- **Eyebrow pill:** `Public beta · v0.30.33 · macOS 26+`
  - *Source:* `CHANGELOG.md` (0.30.33), `docs/releasing.md`.
- **`<h1>`:** `A quiet browser,` *`built in the open.`*
  *(Alternative approved phrasing keeping v1 continuity: `Quiet by` *`design.`* — see `opening.md` for why `Quiet by design.` remains the primary `h1` with a sharper subtitle.)*
  - **Chosen `<h1>`:** `Quiet by` *`design.`*
- **Lead paragraph:**
  `Oriv is a free, open-source browser for Mac and iPhone—built natively with SwiftUI and Apple WebKit. Profiles, Split View, built-in ad and cookie-banner blocking, and an optional encrypted password manager, with zero telemetry.`
  - *Source:* `docs/design-direction.md`, `docs/ad-blocking.md`, `docs/tab-switching.md`, `docs/oriv-passwords.md`, `site/privacy/index.html`.
- **Actions:**
  - Primary CTA: `Download for Mac` (`data-download`, opens `#dl-modal`)
  - Secondary CTA: `Explore features` (`#browsing`)
- **Meta line below actions:**
  `Free & MIT open source · macOS 26+ (Apple silicon & Intel) · iPhone: TestFlight, then App Store`
  - *Source:* `docs/releasing.md`, `site/support/index.html`, `LICENSE`.
- **Docked Product Stage (immediately below the coastal horizon, bridging into Section 2):**
  Interactive Mac window showcase with a compact pill switcher:
  - `Personal` (`mac-page-personal.webp`)
  - `Work` (`mac-profile-work.webp`)
  - `Study` (`mac-profile-study.webp`)
  - `Start page` (`mac-start.webp`)
  - `Address bar` (`mac-address.webp`)
  - `Private` (`mac-private.webp`)
  - *Caption below window:* `Real screenshots of Oriv for Mac. Each profile keeps its own tabs, cookies, bookmarks, history, and window look.`
  - *Source:* `docs/profiles.md`, `docs/appearance.md`, `CHANGELOG.md` (0.30.0, 0.30.15).

---

### Section 2: What's New Release Strip (`#releases`)
*Compact horizontal band on `--oriv-bg-subtle` showing active engineering momentum without clutter.*

- **Label:** `What's new in the public beta` · **Link:** `All releases on GitHub →` (`https://github.com/orivdev/browser/releases`)
- **4 concise release highlight cards (horizontal 4-col grid on desktop, scrollable/stacked on mobile):**
  1. **`v0.30.33` · Dec 2026 — Direct import from Apple Passwords**
     `Choosing Oriv in Apple Passwords' Export Data to Another App now opens the Passwords window straight away on Mac to review what arrived.`
     - *Source:* `CHANGELOG.md` (0.30.33, 0.30.28).
  2. **`v0.30.30–32` — Passkeys & AI agent sign-in**
     `Save and use passkeys in Safari and other apps via Oriv Passwords, and optionally let Mac AI agents sign in on the exact front-tab site after Touch ID.`
     - *Source:* `CHANGELOG.md` (0.30.30, 0.30.32).
  3. **`v0.30.29` — Security warnings & verification codes**
     `Spot weak or reused passwords, opt into private Have I Been Pwned leak checks, fill TOTP codes (even across single-digit boxes), and recover deleted items for 30 days.`
     - *Source:* `CHANGELOG.md` (0.30.29).
  4. **`v0.30.16–22` — Command bar, Split View & streaming care**
     `Press ⌘T for the floating command bar, drag tabs into Split View, switch with Control-Tab, archive idle tabs, and keep streaming playback working cleanly.`
     - *Source:* `CHANGELOG.md` (0.30.16–0.30.22).

---

### Section 3: Tabs, Sidebar & Window Craft (`#browsing`)
*12-column Bento Grid highlighting how everyday browsing feels fast, calm, and predictable.*

- **Eyebrow:** `Browsing & tabs`
- **`<h2>`:** `Every tab,` *`where you left it.`*
- **Lead:** `A floating Liquid Glass sidebar, memory-aware live tabs, and smart tab placement that stays out of your way.`

**Bento Cards:**
1. **Floating Liquid Glass Sidebar & Icon Rail** *(span-7)* — Badge: `Mac`
   - `A resizable floating sidebar (220–360 pt) with adaptive favicons and a compact 4-column pinned grid. Collapse it to a 72 pt favicon rail with ⌥⌘S, or search tabs by title and host with ⇧⌘A.`
   - `Pinned tabs stay put—⌘W jumps back to your last tab instead of closing a pin, and pinned tiles have no stray close button. Mute any noisy tab right from its speaker icon or with ⌃⌘M.`
   - *Source:* `docs/design-system.md` (Mac sidebar and rail), `docs/keyboard-shortcuts.md`, `CHANGELOG.md` (0.28.0, 0.29.0, 0.30.1).
2. **Tabs Stay Loaded, Not Reloaded** *(span-5)* — Badge: `Mac`
   - `Each profile keeps pages loaded in memory based on your Mac's RAM (1 page per GB, from 8 to 32 live tabs; half for inactive profiles), preserving your scroll position, video playback, and typed text.`
   - `Links open right next to the page you clicked them from, and closing them returns you up the chain. Close confirmations appear only when a page holds unsent text you typed.`
   - *Source:* `CHANGELOG.md` (0.30.10, 0.30.11, 0.30.21), `docs/tab-switching.md`.
3. **Command Bar (`⌘T`)** *(span-4)* — Badge: `Mac`
   - `Press ⌘T for a floating bar instead of a blank tab—Escape closes it cleanly. Search recent tabs, open tabs, bookmarks, history, and Oriv commands entirely on your Mac.`
   - `Type a keyword like yt, wiki, gh, or maps and press Tab to search that site directly. Press ⌘Return to open in the background. Pages cannot steal keyboard focus while the bar is open.`
   - *Source:* `docs/keyboard-shortcuts.md#command-bar-mac`, `CHANGELOG.md` (0.30.16, 0.30.21).
4. **Control-Tab Recent Switcher** *(span-4)* — Badge: `Mac`
   - `Control-Tab switches tabs in the order you last used them, just like ⌘Tab for apps. Tap quickly to bounce between two tabs, or hold Control to browse your recent list with Tab or arrows.`
   - `Prefer sidebar order? Switch it in Settings → General → Tabs. ⌘⇧] and ⌘⇧[ always follow sidebar order.`
   - *Source:* `docs/keyboard-shortcuts.md#ctrltab-mac`, `CHANGELOG.md` (0.30.17, 0.30.18).
5. **Split View** *(span-4)* — Badge: `Mac`
   - `Drag any sidebar tab onto the left or right half of the page, press ⌥⌘\, or right-click a link to read two sites side by side.`
   - `Click either pane to focus it—the address bar, navigation, and Find follow automatically. Drag the divider to resize, double-click to equalize, or swap panes from the toolbar. Regular pairs are saved with your session.`
   - *Source:* `docs/tab-switching.md#split-view-mac`, `CHANGELOG.md` (0.30.19, 0.30.20).
6. **Auto-Archive Unused Tabs** *(span-6)* — Badges: `Mac` · `Off by default`
   - `Optionally close unused tabs automatically after 12 hours, 1 day, 1 week, or 30 days in Settings → General → Tabs.`
   - `Oriv never archives your current tab, pinned or private tabs, split views, downloads, media or camera/mic tabs, or pages with unsent text. Reopen up to 200 archived tabs from ⌘T or Library → Archived Tabs. Stays on your Mac and clears with your history.`
   - *Source:* `docs/tab-switching.md#auto-archive-mac`, `CHANGELOG.md` (0.30.18).
7. **Resumable Downloads & Reader / Find** *(span-6)*
   - `Downloads show a live progress ring, resume automatically after network drops or app quits, and save cleanly to external drives.`
   - `Floating Find in Page (⌘F) highlights every match as you type ("3 of 12"), supports ⌘G / ⇧⌘G and ⌘E, and cleans up on Escape. On Mac, Read Page Text extracts articles into a clean, temporary reading sheet with adjustable text size.`
   - *Source:* `CHANGELOG.md` (0.30.1, 0.30.6, 0.30.7, 0.30.8, 0.30.13), `docs/keyboard-shortcuts.md`, `Apps/macOS/Views/ReaderTextView.swift`.

---

### Section 4: Profiles & Appearance (`#profiles`)
*Two-column editorial spread with interactive swatch preview & key shortcuts.*

- **Eyebrow:** `Profiles & themes`
- **`<h2>`:** `Separate spaces,` *`styled to match.`*
- **Lead:** `Keep Personal, Work, Study, and side projects completely apart—each with its own cookies, bookmarks, history, downloads, and window look.`

**Left column — Profiles:**
- **Complete separation:** Every profile gets its own tabs, named WebKit cookie and storage store, bookmarks, browsing history, downloads, and preferences. Switching happens in place without rebuilding the window or losing form text.
  - *Source:* `docs/profiles.md`, `CHANGELOG.md` (0.23.0).
- **Fast switching on Mac:** Click emoji or symbol tiles at the bottom of the sidebar (45 symbols + any emoji), swipe with two fingers on the trackpad, or press `⌃1…9` and `⌥⌘←` / `⌥⌘→`.
  - *Source:* `docs/profiles.md`, `docs/keyboard-shortcuts.md`, `CHANGELOG.md` (0.21.0, 0.21.2, 0.30.6, 0.30.14, 0.30.20).
- **Archive or delete cleanly:** Archive inactive profiles to tuck them away safely (refusing if downloads or unsent forms are active), or permanently delete additional profiles—removing their local data store and syncing deletion across devices.
  - *Source:* `docs/profiles.md`, `docs/browser-continuity.md`.

**Right column — Appearance & Mac Profile Look:**
- **Four appearances (Mac & iPhone):** `System` (Graphite following OS light/dark), `Light`, `Dark`, and `Black` (true dark canvas). Appearance syncs per profile when Continuity is enabled.
  - *Source:* `docs/appearance.md`.
- **Per-profile Mac Look:** Pick `Glass` (Liquid Glass) or `Flat` (opaque), choose from Graphite, Profile color, 12 built-in tints (Mulberry, Ocean, Fern, Amber, Slate, Rose, Peach, Butter, Mint, Sage, Sky, Lavender), or any custom macOS color—plus an optional diagonal second color and a 0–100% see-through slider. Contrast guards keep text legible at every hue.
  - *Source:* `docs/appearance.md#mac-profile-look`, `CHANGELOG.md` (0.30.15).
- **Page-adaptive chrome & Accessibility:** The Liquid Glass toolbar adapts to a website's pinned header or background color. Full support for macOS/iOS Reduce Motion, Reduce Transparency, and Increase Contrast.
  - *Source:* `CHANGELOG.md` (0.9.0, 0.30.1), `docs/design-system.md`.

---

### Section 5: Privacy, Ad Blocking & Private Windows (`#privacy`)
*Structured around real screenshots (`mac-site-privacy.webp` and `mac-private.webp`), a clear blocking-mode table, and concrete technical specifics.*

- **Eyebrow:** `Privacy & protection` · Badge: `No telemetry`
- **`<h2>`:** `Protected by default,` *`site by site.`*
- **Lead:** `Bundled ad, tracker, and cookie-banner rules compiled natively in WebKit—no background list downloads, no remote suggestion servers, and no analytics.`

**Top Split Showcase (Site Privacy screenshot + Per-layer Controls):**
- Real screenshot: `docs/landing-v2/shots/mac-site-privacy.webp`
- **Five independent layers, tunable per exact hostname:**
  1. **Ad & tracker blocking (`Off / Balanced / Strict`):** Built on bundled EasyList and EasyPrivacy rules. Strict adds broader cosmetics, a first-party analytics supplement, and AdGuard's list of disguised CNAME-cloaked trackers (~139 MiB compiled cache per device, automatically removed if no profile uses Strict).
     - *Source:* `docs/ad-blocking.md`, `docs/privacy.md`, `CHANGELOG.md` (0.22.0).
  2. **YouTube filtering:** On by default with an MIT-licensed filter that runs only on YouTube hosts, plus an opt-in **Skip ads that still start** switch.
     - *Source:* `docs/ad-blocking.md#youtube`, `CHANGELOG.md` (0.20.0, 0.30.4).
  3. **Cookie banners (`Reject / Hide / Off`):** Defaults to **Reject**, using bundled DuckDuckGo Autoconsent opt-out recipes with an EasyList Cookie cosmetic fallback when no recipe applies.
     - *Source:* `docs/privacy.md#cookie-banners`, `CHANGELOG.md` (0.20.0).
  4. **Clean tracking links:** Automatically strips `utm_*`, `fbclid`, `gclid`, `msclkid`, `mc_eid`, `twclid`, and over 25 other tracking parameters on navigation, Copy Link, and Share—and unwraps Google, Facebook, and Instagram link wrappers—while preserving signed, OAuth, and checkout URLs byte-for-byte. Use **Copy Original Link** whenever you need the raw address.
     - *Source:* `docs/privacy.md#clean-links`, `CHANGELOG.md` (0.12.0, 0.20.0).
  5. **HTTPS upgrades & Global Privacy Control:** Upgrades public HTTP visits to HTTPS with a clear confirmation before falling back (while exempting `localhost`, `.local`, and private LAN addresses so routers work). Sends native `Sec-GPC: 1` where macOS/iOS 27+ supports it.
     - *Source:* `docs/privacy.md#https-and-gpc`, `CHANGELOG.md` (0.30.8).

**Blocking Modes Spec Table:**

| Mode | What runs | Best for |
| --- | --- | --- |
| **Off** | Removes Oriv's content rules. | Debugging or sites you want completely untouched. |
| **Balanced** *(default)* | Supported network subset of EasyList & EasyPrivacy + light generic cosmetics. | Everyday browsing with minimal site breakage. |
| **Strict** | Adds broader cosmetics, first-party analytics rules, and AdGuard CNAME-cloaked tracker blocking (~139 MiB cache). | Maximum tracker reduction when you're happy toggling exceptions if needed. |

*Source:* `docs/ad-blocking.md`.

**Streaming Compatibility & Recovery Callout:**
- **Smart streaming defaults:** Some streaming services lock accounts or break playback when ad-blocking hits their players. Oriv leaves ad and tracker blocking off by default on a built-in list (JioHotstar, Netflix, Prime Video, Disney+, Hulu, Max, Peacock, Paramount+, Crunchyroll, SonyLIV, ZEE5, JioCinema, Sun NXT, aha, and Spotify) while keeping link cleaning, HTTPS, cookie-banner handling, and GPC active. Override any site in Site Privacy, or disable the whole list in Settings.
  - *Source:* `docs/ad-blocking.md#streaming-services`, `CHANGELOG.md` (0.30.22).
- **One-click recovery & Forget This Site:** Hit **Site broken? Turn protections off for this site** without losing unsaved form text until you reload. Use **Forget This Site** to erase a domain's cookies, website data, history, suggestions, cached icons, and snapshots in the current profile while keeping your bookmarks.
  - *Source:* `docs/privacy.md#forget-this-site`, `CHANGELOG.md` (0.22.0).

**Private Browsing Spread (`mac-private.webp` + 3 cards):**
- **Dedicated Amethyst Dusk Private Windows (`⌥⇧⌘N`):** Standalone private sessions separate from every profile, plus in-window private tabs (`⌘⇧N`).
  - *Source:* `docs/profiles.md`, `CHANGELOG.md` (0.19.0, 0.30.0).
- **Isolated per private tab (on by default):** Every new private tab starts with its own fresh, memory-only cookies, localStorage, IndexedDB, and cache, discarded when its group closes.
  - *Source:* `docs/privacy.md#private-tab-isolation`, `CHANGELOG.md` (0.19.0).
- **Links from other apps open privately (on by default):** Click a link in Mail, Slack, or Messages and Oriv opens it signed out in a profile-less private window with an **"Opened privately"** banner—click **Move to [Profile]** to open just the URL in a regular profile without copying cookies or session state.
  - *Source:* `docs/browser-continuity.md#links-from-other-apps`, `CHANGELOG.md` (0.7.0, 0.30.0).
- **Zero-leak plumbing:** Address suggestions stay 100% local; site icons are fetched directly from the page's own site over a cookieless session (never a third-party icon proxy); blocking lists ship inside the app and never phone home.
  - *Source:* `docs/privacy.md#site-icons-and-address-suggestions`, `CHANGELOG.md` (0.30.8).

---

### Section 6: Oriv Passwords & AI Agent Sign-In (`#passwords`)
*Banded section on `--oriv-bg-subtle`, giving Oriv Passwords the depth it earned across `0.30.23`–`0.30.33` plus the high-craft dark spotlight card for AI agents.*

- **Eyebrow:** `Oriv Passwords` · Badges: `Beta` · `Off by default`
- **`<h2>`:** `Save a login once.` *`Fill it everywhere.`*
- **Lead:** `Oriv's built-in, end-to-end encrypted password manager for Mac and iPhone—syncing through your own iCloud with zero Oriv servers. Apple Passwords AutoFill keeps working alongside it.`
  - *Source:* `docs/oriv-passwords.md`, `docs/passwords.md`.

**Feature Grid (6 crisp cards on the left/top, covering every built capability):**
1. **Encrypted Vault & Recovery Key**
   - `Every login, secure note, verification code, and passkey is padded and sealed on your device with AES-GCM (256-bit key). Syncs through your private iCloud database with an end-to-end encrypted key copy plus a one-time 28-character recovery key and 7 daily local backups.`
   - *Source:* `docs/oriv-passwords.md#how-the-vault-works`, `CHANGELOG.md` (0.30.23).
2. **Passwords Window & AutoFill Everywhere**
   - `Unlock with Touch ID or Face ID; auto-locks on close, sleep, screen lock, or 5 minutes idle. Copied passwords clear from the clipboard after 90 seconds. Turn on Use in Safari and other apps to fill Oriv logins and verification codes across macOS and iOS.`
   - *Source:* `docs/oriv-passwords.md`, `CHANGELOG.md` (0.30.24, 0.30.25, 0.30.27, 0.30.28).
3. **Passkeys (Safari & Other Apps)**
   - `Create, save, and sync passkeys in Safari and other apps on Mac and iPhone, and move them via Credential Exchange. Inside Oriv's own browser tabs, passkeys wait on a browser entitlement from Apple.`
   - *Source:* `docs/oriv-passwords.md#known-limits-in-this-stage`, `CHANGELOG.md` (0.30.30).
4. **Verification Codes & QR Scanning**
   - `Store TOTP codes alongside logins—or scan a setup QR code directly from the current page in Oriv with Scan QR Code on Current Page. Fills automatically after Touch ID or Face ID, even across one-box-per-digit inputs.`
   - *Source:* `docs/oriv-passwords.md`, `CHANGELOG.md` (0.30.29, 0.30.30, 0.30.31).
5. **Import & Export Without Leaving Files Behind**
   - `Transfer directly to or from Apple Passwords, Bitwarden, 1Password, or Dashlane via Credential Exchange—no file written to disk. Or import CSV/JSON exports from Chrome, Edge, Brave, Firefox, and Bitwarden with a full pre-save review and Trash cleanup.`
   - *Source:* `docs/oriv-passwords.md#importing`, `CHANGELOG.md` (0.30.24, 0.30.28, 0.30.33).
6. **Security Warnings, Leak Check & Recently Deleted**
   - `Spot weak or reused passwords locally and jump straight to each site's password page. Optionally turn on Detect Compromised Passwords (sends only the first 5 characters of a SHA-1 hash to Have I Been Pwned, matched locally). Deleted items wait 30 days in Recently Deleted; replaced passwords stay in Password History (last 20).`
   - *Source:* `docs/oriv-passwords.md`, `CHANGELOG.md` (0.30.24, 0.30.29).

**Spotlight Card (Dark Mulberry `--oriv-spotlight-bg`) — AI Agent Sign-In:**
- **Badges:** `AI agents` · `Mac only` · `Beta` · `Off by default`
- **`<h3>`:** `You approve the site.` *`Oriv fills the login.`*
- **Body:**
  `Turn on Let AI agents sign in for you in Settings → Passwords → AI agents and connect any MCP-compatible agent (such as Claude) over a local Unix socket readable only by your macOS user.`
  `When an agent requests access, Touch ID asks you to approve that specific agent on the exact website in your front tab—for 5 minutes up to 8 hours. Oriv fills the username, password, or verification code directly. The agent never sees your password, code, notes, or passkeys.`
- **Safety rail bullets (4 compact pills/lines):**
  - `Exact origin only (no subdomains, ports, or private windows)`
  - `Revoke anytime in Settings; grants clear on lock or quit`
  - `Automatic cooldown after you decline (1–10 min)`
  - `Encrypted local activity log you can inspect and clear`
- *Source:* `docs/oriv-passwords.md#agent-access-stage-4`, `CHANGELOG.md` (0.30.30, 0.30.32).

- **Optional subpage CTA:** `Read the full Oriv Passwords & security guide →` (`/passwords/` if built).

---

### Section 7: iPhone & Continuity (`#iphone`)
*Two-column showcase pairing staggered iPhone frames (`iphone-tabs.webp`, `iphone-page.webp`, plus optional toggle to `iphone-private.webp` / `iphone-suggestions.webp`) with a crystal-clear Sync Boundaries table.*

- **Eyebrow:** `iPhone & Continuity` · Badge: `TestFlight, then App Store`
- **`<h2>`:** `Pick up on` *`iPhone.`*
- **Lead:** `Built with the same native SwiftUI and WebKit core—focused bottom controls, swipe-up tab grid, and opt-in iCloud Continuity with your Mac. Coming to TestFlight first, then the App Store.`
  - *Source:* `docs/design-system.md`, `docs/releasing.md`, `docs/browser-continuity.md`.

**Continuity Highlights:**
- **Handoff & Open on Device:** Continue your current regular page between Mac and iPhone with Apple Handoff, or send a tab directly with **Open on iPhone** / **Open on Mac** from the page menu.
  - *Source:* `docs/browser-continuity.md`, `CHANGELOG.md` (0.7.0, 0.30.8).
- **Privacy-first iPhone browsing:** Bottom glass address capsule, per-tab private isolation, safe link previews that never load the destination until you tap **Load Preview**, Request Desktop Website, and Oriv Passwords AutoFill across iOS.
  - *Source:* `docs/privacy.md#previews`, `docs/design-system.md`, `CHANGELOG.md` (0.30.9, 0.30.25, 0.30.27).

**Sync Boundaries Table (Opt-in via your private iCloud database):**

| Syncs across your devices *(opt-in)* | Always stays on each device |
| --- | --- |
| Profiles (identity, name, colour, icon) | Website cookies & active login sessions |
| Regular tabs (in Library → Other devices) | Private tabs & private site exceptions |
| Bookmarks & up to 500 recent history pages/profile | Downloads, form inputs & archived tabs |
| Profile preferences (appearance, search engine, zoom, blocking mode, regular site rules) | Mac profile Look & Allow Web Inspector setting |
| Oriv Passwords *(separate opt-in, E2E encrypted)* | Apple Passwords *(handled by macOS/iOS)* |

*Source:* `docs/browser-continuity.md#what-moves-between-devices`, `docs/profiles.md`, `docs/oriv-passwords.md`.

---

### Section 8: Built for Craft — Developer Tools, Media & Oriv Pulse (`#craft`)
*3-column feature row giving real space to technical features often buried or omitted.*

- **Eyebrow:** `Under the hood`
- **`<h2>`:** `Native speed,` *`honest tools.`*
- **Lead:** `No Electron wrapper, no bundled Chromium fork—just Apple's system WebKit engine, native developer inspection, and a companion monitor when you want to see every process.`

**3 Feature Cards:**
1. **Developer Tools** — Badges: `Off by default` · `Private tabs excluded`
   - `Turn on Allow Web Inspector in Settings to unlock a Safari-compatible Develop menu on Mac: in-app Web Inspector (⌥⌘I), JavaScript Console (⌥⌘C), Element Selection (⇧⌘C), Inspect Element, Show Page Source (⌥⌘U), Empty Caches (⌥⌘E), Disable JavaScript, and per-tab User Agent—plus Safari Web Inspector attachment on Mac and iPhone.`
   - `Private tabs are never inspectable. Because the in-app Mac inspector uses undocumented WebKit hooks, if a macOS update ever removes them Oriv hides those items cleanly while Safari's Develop menu keeps working.`
   - *Source:* `docs/developer-tools.md`, `docs/privacy.md#developer-tools`, `CHANGELOG.md` (0.30.9, 0.30.12).
2. **System WebKit & Media Compatibility**
   - `Oriv uses macOS and iOS's own WKWebView—so engine security patches arrive directly through Apple system updates. Webpage Fullscreen API, AirPlay, H.264/AAC, HEVC, and HLS playback work natively, audio requires user action, and a desktop Safari compatibility token keeps sites like YouTube live chat working.`
   - `Honest limits: Oriv does not ship Widevine DRM, and Picture in Picture is supported on iPhone (not currently claimed on Mac).`
   - *Source:* `docs/media-compatibility.md`, `CHANGELOG.md` (0.2.0, 0.3.0).
3. **Oriv Pulse Companion** — Badges: `Mac` · `Open source`
   - `macOS labels every browser process "Oriv Web Content", making it hard to tell which tab is using CPU or memory. Run Oriv Pulse alongside Oriv and it labels each regular tab process with its hostname (like github.com)—locally on your Mac.`
   - `Private tabs, page titles, paths, and history are never listed, and nothing leaves your Mac.`
   - **Link:** `Explore Oriv Pulse →` (`pulse/`)
   - *Source:* `docs/privacy.md#oriv-pulse-mac`, `CHANGELOG.md` (0.30.5), `site/pulse/appcast.xml`.

---

### Section 9: Keyboard Shortcuts Quick Reference (`#shortcuts`)
*Compact 2-column scannable card grid (Mac) with optional link to full list on `/features/`.*

- **Eyebrow:** `Keyboard first`
- **`<h2>`:** `Fast without` *`lifting your hands.`*
- **Compact 2-column shortcut table (12 essential Mac shortcuts, verified from `docs/keyboard-shortcuts.md`):**
  - `⌘T` — Command bar (tabs, bookmarks, history, commands, site search)
  - `Ctrl+Tab` — Switch tabs by most recently used (hold for list)
  - `⌥⌘\` — Open Split View with New Tab / separate split
  - `⇧⌘A` — Search tabs in active profile
  - `⌥⌘S` — Toggle expanded sidebar / 72 pt favicon rail
  - `⌥⌘←` / `⌥⌘→` — Switch previous / next profile (or `⌃1…9`)
  - `⌘⇧N` / `⌥⇧⌘N` — New Private Tab / New Private Window
  - `⌘F` / `⌘G` / `⌘E` — Find in Page / Next match / Find selection
  - `⌥⇧⌘P` — AutoFill Password (Oriv Passwords or Apple Passwords)
  - `⌃⌘M` — Mute or unmute selected tab
  - `⌘1…9` — Jump to tab 1–8 or last tab
  - `⌥⌘I` / `⌥⌘U` — Web Inspector / Page Source *(when Developer is on)*

---

### Section 10: System Requirements & Download (`#download`)
*Clean two-column summary box for clarity before opening `#dl-modal`.*

- **Eyebrow:** `Get Oriv`
- **`<h2>`:** `Ready on Mac.` *`iPhone up next.`*
- **Two platform cards:**
  1. **Oriv for Mac** — Badge: `Public beta · v0.30.33`
     - **Requirements:** macOS 26 or later (Apple silicon and Intel universal build).
     - **Distribution:** Signed, notarized DMG from GitHub Releases with `.sha256` checksums.
     - **Updates:** Automatic background updates via Sparkle (`oriv.dev/appcast.xml`), configurable or turn-off-able in `Settings → About`.
     - **CTA:** `Download for Mac` (`data-download`, opens `#dl-modal`) + `Release notes` link.
     - *Source:* `docs/releasing.md`, `site/support/index.html`, `CHANGELOG.md` (0.30.2).
  2. **Oriv for iPhone** — Badge: `TestFlight, then App Store`
     - **Requirements:** iOS 26 or later (iPhone).
     - **Status:** Built and tested alongside Mac with Apple's default-browser entitlement; launching via TestFlight first, followed by the App Store.
     - **CTA:** `Follow releases on GitHub →` (`https://github.com/orivdev/browser/releases`).
     - *Source:* `docs/releasing.md`, `site/support/index.html`.

---

### Section 11: FAQ Accordion (`#faq`)
*Native `<details>`/`<summary>` list answering real questions candidly.*

1. **Is Oriv really free and open source?**
   Yes. Oriv is released under the MIT license—the browser code, privacy list converter, and documentation are public on GitHub. There are no subscriptions, accounts, ads, or sponsored tiles. *(Source: `LICENSE`, `docs/privacy.md`, `site/privacy/index.html`)*
2. **Does Oriv collect any analytics or telemetry?**
   No. Neither Oriv nor `oriv.dev` includes analytics, crash reporters, tracking pixels, or telemetry. Address bar suggestions stay on your device, and blocking lists ship inside the app rather than phoning home. *(Source: `site/privacy/index.html`, `docs/privacy.md`)*
3. **When is the iPhone app coming out?**
   The iPhone app is built alongside the Mac browser and targets iOS 26+. It is not on the App Store yet—it will launch through a TestFlight beta first, then the App Store. *(Source: `docs/releasing.md`, `site/support/index.html`)*
4. **How does Oriv Passwords relate to Apple Passwords?**
   Oriv Passwords is in beta and off by default. Until you turn it on, Oriv uses Apple Passwords AutoFill as usual—and even after you turn it on, Apple Passwords still works for sites where Oriv has nothing saved. You can also move logins, verification codes, and passkeys directly between Apple Passwords and Oriv using Credential Exchange without creating a file on disk. *(Source: `docs/oriv-passwords.md`, `docs/passwords.md`)*
5. **Can I use passkeys in Oriv right now?**
   Yes in Safari and other apps via Oriv Passwords AutoFill on Mac and iPhone. Websites inside Oriv's own browser tabs cannot use passkeys yet—WebKit requires a browser-specific entitlement from Apple that Oriv is still waiting for. *(Source: `docs/oriv-passwords.md`, `CHANGELOG.md` 0.30.30)*
6. **How safe is AI agent sign-in on Mac?**
   It is Mac-only, beta, and off by default. When enabled, a local MCP agent can ask to sign in on the exact website open in your front tab (never subdomains, other ports, or private windows). You must approve each grant with Touch ID for up to 8 hours; Oriv fills the login or verification code itself, so the agent never sees your password, code, notes, or passkeys. You can revoke access or inspect the encrypted local log anytime in Settings. *(Source: `docs/oriv-passwords.md#agent-access-stage-4`, `CHANGELOG.md` 0.30.30, 0.30.32)*
7. **Why is ad blocking off by default on Netflix, JioHotstar, or Spotify?**
   Some streaming and music services lock accounts or stop playback when their players detect blocked ads or missing playback pings. Oriv leaves ad and tracker blocking off on a built-in list of those services while keeping link cleaning, HTTPS upgrades, cookie-banner handling, and GPC active. You can override any site in Site Privacy or disable the entire list in Settings. *(Source: `docs/ad-blocking.md#streaming-services`, `CHANGELOG.md` 0.30.22)*
8. **How do updates work on Mac?**
   Oriv checks `oriv.dev/appcast.xml` about once a day via Sparkle, downloads signed updates from GitHub Releases in the background, and installs them the next time you quit—or when you click **Relaunch to Update** in the sidebar. You can turn off automatic checks or installs anytime in Settings → About. *(Source: `site/privacy/index.html`, `CHANGELOG.md` 0.30.2, 0.30.3)*

---

### Section 12: Open Source Finale (`#open-source`)
- **App icon:** `Oriv-Icon-Default.png` (`64 × 64`)
- **`<h2>`:** `Made in the` *`open.`*
- **Subtitle:** `Built with SwiftUI and Apple WebKit. Free, inspectable, and MIT-licensed.`
- **Actions:** `Download for Mac` (`data-download`) · `View source on GitHub` (`https://github.com/orivdev/browser`)

---

## 3. Specification for Recommended Deep-Dive Subpages (Phase 2)

Both subpages share `tokens.css`, the sticky glass header, `#dl-modal`, and the 4-column footer so they feel native to `oriv.dev`.

### 3.1 `/passwords/` (`site/passwords/index.html`)
- **Title:** `Oriv Passwords — Encrypted vault, AutoFill & AI agent sign-in`
- **Sections:**
  1. **Overview & Status Banner:** `Beta · Off by default · Zero Oriv servers`. Explains relationship with Apple Passwords.
  2. **Vault & Cryptography Architecture:** Plain-English breakdown of 256-bit AES-GCM per-item encryption with 256-byte padding, bound associated data, E2E CloudKit key zone (`OrivVaultKeyV1`) vs. ciphertext zone (`OrivVaultItemV1`), 28-character Crockford base32 recovery key, Public Suffix List origin matching (`alice.github.io` never matches `mallory.github.io`, HTTPS logins never offered on HTTP), and 7 daily local backups. *(Source: `docs/oriv-passwords.md#how-the-vault-works`)*
  3. **Everyday Vault Features:** Save/update (including two-step sign-ins), strong password generator (`20 chars`, ~70 bits), Passwords window/screen auto-lock rules, 90-second clipboard clear, Password History (last 20), Recently Deleted (30 days), Verification Codes (TOTP RFC 6238 + QR scanning on current page), Security warnings & k-anonymity HIBP leak check.
  4. **AutoFill & Passkeys Matrix:** Clear table comparing Oriv tabs vs. Safari & other apps on Mac and iPhone, explicitly highlighting the pending Apple browser passkey entitlement.
  5. **Import & Export Table:** Credential Exchange (file-free with Apple Passwords, Bitwarden, 1Password, Dashlane) + CSV/JSON table (Apple Passwords, Chrome, Edge, Brave, Firefox, Bitwarden) + post-import Trash cleanup.
  6. **AI Agent Sign-In (Mac, Beta, Off by Default):** Step-by-step flow (`current_site`, `request_sign_in_access`, `list_logins`, `fill_login`, `fill_verification_code`), Unix socket isolation, Touch ID grant rules, exact-origin scoping, decline cooldown, and encrypted `agent-log.sealed`.

### 3.2 `/features/` (`site/features/index.html`)
- **Title:** `Features — Oriv for Mac & iPhone`
- **Sections:**
  1. **Sticky In-Page Section Index:** Tabs · Profiles · Privacy · Shortcuts · Continuity · Developer Tools · Media · Oriv Pulse.
  2. **Full Mac Keyboard Shortcuts Table:** Complete reference from `docs/keyboard-shortcuts.md` (Navigation, Command bar, Control-Tab, Split View, Sidebar & Rail, Profiles, Find in Page, Passwords, Develop menu).
  3. **Privacy & Link-Cleaning Reference:** Blocking modes table, streaming compatibility list, cookie-banner Reject vs. Hide vs. Off behaviour, cleaned parameter categories & preserved auth/payment exemptions.
  4. **Developer Tools & Media Compatibility:** Complete breakdown of Phase 1–3 developer tools (with honest SPI fallback note) and WebKit media capabilities/limits.
  5. **Continuity & Oriv Pulse:** Full sync table + how Oriv Pulse reads `web-processes.json` locally without touching private tabs.
