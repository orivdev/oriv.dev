# Oriv home page

The [home page](../../site/index.html) combines Current’s sea photograph and type with Plum’s product tour. The [desktop light](shots/1440-light.png), [desktop dark](shots/1440-dark.png), [phone light](shots/390-light.png) and [phone dark](shots/390-dark.png) captures show the default Personal profile.

The tour groups extensions with profiles, and tab recovery with the sidebar. [Reading](../../site/index.html#read) covers translation, questions and on-device summaries. [AI agents](../../site/index.html#agents) explains website permissions separately from sign-in approval. Check product wording against [Features](../../site/features/index.html) and [Privacy](../../site/privacy/index.html).

## Sources and licences

- The Oriv 1.7.7 captures use sample sites and accounts. The Personal profile and sidebar, Split View, link preview, translation and iPhone password screens use locally cropped and scaled WebP files. The light AutoFill strip appears in both themes because the dark capture has low-contrast text on grey buttons.
- [Sea photograph](https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=2400&q=88&fit=max&fm=jpg) from Unsplash, used under the [Unsplash License](https://unsplash.com/license).
- [Fontsource](https://fontsource.org/) Latin variable WOFF2 files, licensed under the SIL Open Font License 1.1. The repository includes the licences for [Manrope](../../site/assets/current/manrope-OFL.txt) and [DM Sans](../../site/assets/current/dm-sans-OFL.txt).

## Cold first load

Each cell shows the original page at `bc7f925` → the extended tour in decimal KB. Each run used an empty cache, the system theme and JavaScript enabled. Values count distinct local files requested before scrolling, without HTTP compression or headers.

| Viewport | Chromium light | Chromium dark | WebKit light | WebKit dark |
| --- | ---: | ---: | ---: | ---: |
| 390 × 844 at 1× | 238 → 228 | 241 → 229 | 192 → 195 | 194 → 196 |
| 390 × 844 at 3× | 430 → 386 | 435 → 387 | 303 → 304 | 307 → 305 |
| 1440 × 900 at 1× | 367 → 361 | 370 → 361 | 293 → 293 | 295 → 294 |
| 1440 × 900 at 2× | 624 → 607 | 619 → 599 | 500 → 495 | 497 → 490 |

## Checks

Chromium and WebKit were tested at 320, 390, 768, 1024, 1440 and 1920 CSS pixels in both themes, with and without JavaScript. Checks included keyboard controls, reduced motion, dialogs and focus, responsive image loading, local links, horizontal overflow and console errors. Chromium also recorded layout shifts and checked contrast, including the text over the sea photograph.

The existing [404 page](../../site/404.html) uses JavaScript to route `/pulse/` to the [Oriv Pulse section](../../site/features/index.html#pulse). A directory-listing server bypasses that redirect.
