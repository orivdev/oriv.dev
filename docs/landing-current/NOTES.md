# Oriv home page

The [home page](../../site/index.html) combines Current’s sea photograph and type with Plum’s product tour. The [desktop light](shots/1440-light.png), [desktop dark](shots/1440-dark.png), [phone light](shots/390-light.png) and [phone dark](shots/390-dark.png) captures show the default Personal profile.

The tour groups extensions with profiles, and tab recovery with the sidebar. [Reading](../../site/index.html#read) covers translation, questions and on-device summaries. [AI agents](../../site/index.html#agents) explains website permissions separately from sign-in approval. Check product wording against [Features](../../site/features/index.html) and [Privacy](../../site/privacy/index.html).

## Sources and licences

- The Oriv 1.7.7 captures use sample sites and accounts. They cover the Personal profile and sidebar, Split View, link preview, translation, reading tools, agents, Passwords on both devices, and the iPhone tab grid and protection panel. The light AutoFill strip appears in both themes because the dark capture has low-contrast text on grey buttons.
- The assistant answer and summary come from Apple Intelligence reading the same walking guide. Both are cropped to the panel text. The agent example pairs the permission prompt with the marked tab. The Stop bar is a close-up from that window. At widths up to 1000 CSS pixels, only the sidebar tabs and Stop bar appear beside or below the prompt. Select the tabs to enlarge the full window.
- The Oriv Pulse pictures come from the real 1.3.0 Mac app in light and dark mode with made-up readings. Both pages use Processes with “WebContent” in the search field, which lists only website processes. The home page shows just the site names and usage columns. The Pulse page also uses the Apps table, History charts and the inspector for one minute, Power charts and the awake list, the menu bar panel, the medium Mac Status widget and the app icon. The WebPs crop away empty rows, empty title bars and the History tooltip. The readings are unchanged.
- The [Board](https://github.com/orivdev/board) and [Layer](https://github.com/orivdev/layer) icons come from the official 512 px Board PNG and 1024 px Layer light PNG. Both pages use the same 48, 96 and 144 px WebPs in light and dark mode.
- [Sea photograph](https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=2400&q=88&fit=max&fm=jpg) from Unsplash, used under the [Unsplash License](https://unsplash.com/license).
- [Fontsource](https://fontsource.org/) Latin variable WOFF2 files, licensed under the SIL Open Font License 1.1. The repository includes the licences for [Manrope](../../site/assets/current/manrope-OFL.txt) and [DM Sans](../../site/assets/current/dm-sans-OFL.txt).

## Cold first load

Each cell shows the original page at `bc7f925` → the extended tour in decimal KB. Each run used an empty cache, the system theme and JavaScript enabled. Values count distinct local files requested before scrolling, without HTTP compression or headers.

| Viewport | Chromium light | Chromium dark | WebKit light | WebKit dark |
| --- | ---: | ---: | ---: | ---: |
| 390 × 844 at 1× | 238 → 235 | 241 → 235 | 192 → 201 | 194 → 203 |
| 390 × 844 at 3× | 430 → 395 | 435 → 394 | 303 → 310 | 307 → 312 |
| 1440 × 900 at 1× | 367 → 369 | 370 → 367 | 293 → 299 | 295 → 300 |
| 1440 × 900 at 2× | 624 → 616 | 619 → 606 | 500 → 501 | 497 → 496 |

Screenshots below the fold use native lazy loading and local WebP sources. Neither browser requested the assistant, summary or agent pictures before scrolling. Chromium fetched the iPhone protection panel ahead of the viewport.

### After adding Pulse

The Pulse introduction added 2,135 uncompressed bytes to the home page. Before scrolling, both engines requested the same files with and without the section, including at higher pixel densities. The Pulse picture loads as you approach it.

Each cell gives the home page at `417edee` → the home page with Pulse, in bytes, using the same method as above.

| Viewport | Chromium light | Chromium dark | WebKit light | WebKit dark |
| --- | ---: | ---: | ---: | ---: |
| 390 × 844 at 1× | 235,252 → 237,387 | 235,148 → 237,283 | 201,390 → 203,525 | 202,748 → 204,883 |
| 390 × 844 at 3× | 395,280 → 397,415 | 393,516 → 395,651 | 309,942 → 312,077 | 311,648 → 313,783 |
| 1440 × 900 at 1× | 368,788 → 370,923 | 367,368 → 369,503 | 299,114 → 301,249 | 299,884 → 302,019 |
| 1440 × 900 at 2× | 615,864 → 617,999 | 605,560 → 607,695 | 501,446 → 503,581 | 495,878 → 498,013 |

## Checks

Chromium and WebKit were tested at 320, 390, 740, 741, 768, 840, 900, 1000, 1001, 1024, 1440 and 1920 CSS pixels in both themes, with and without JavaScript. Checks included keyboard controls, reduced motion, dialogs and focus, theme changes, responsive images, local links, horizontal overflow with details open and closed, and console errors. Chromium recorded zero layout shift on the cold loads and while scrolling through the new pictures. Contrast checks included sampling the sea photograph behind the text. The full-page captures use Chromium at 1×.

The [Pulse page](../../site/pulse/index.html) shares Current’s theme switch, local fonts, sea photograph and screenshot viewer. The [home page introduction](../../site/index.html#pulse) follows the Mac agent section. Both pages crop the table to Details, CPU and Memory on phones. Select the picture to enlarge it.

The Pulse page and home page were checked in Chromium and WebKit at 320, 390, 768, 1024, 1440 and 1920 CSS pixels in both themes, with and without JavaScript. The direct Pulse download links and version labels were checked against the real feed, malformed and older feeds, unexpected download addresses and a newer test release.
