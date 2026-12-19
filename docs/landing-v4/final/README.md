# Homepage review

[Research and before views](../research.md) · [Art direction](../direction.md)

The captures join browser viewports at 1440 × 900 and 390 × 844. The section images follow the rendered element boundaries. The profile example opens on Personal and the iPhone question starts expanded.

| View | 1440 light | 1440 dark | 390 light | 390 dark |
| --- | --- | --- | --- | --- |
| Full | [View](1440-light/full.webp) | [View](1440-dark/full.webp) | [View](390-light/full.webp) | [View](390-dark/full.webp) |
| Header | [View](1440-light/header.webp) | [View](1440-dark/header.webp) | [View](390-light/header.webp) | [View](390-dark/header.webp) |
| Opening | [View](1440-light/opening.webp) | [View](1440-dark/opening.webp) | [View](390-light/opening.webp) | [View](390-dark/opening.webp) |
| Releases | [View](1440-light/releases.webp) | [View](1440-dark/releases.webp) | [View](390-light/releases.webp) | [View](390-dark/releases.webp) |
| Profiles | [View](1440-light/profiles.webp) | [View](1440-dark/profiles.webp) | [View](390-light/profiles.webp) | [View](390-dark/profiles.webp) |
| Privacy | [View](1440-light/privacy.webp) | [View](1440-dark/privacy.webp) | [View](390-light/privacy.webp) | [View](390-dark/privacy.webp) |
| Passwords | [View](1440-light/passwords.webp) | [View](1440-dark/passwords.webp) | [View](390-light/passwords.webp) | [View](390-dark/passwords.webp) |
| FAQ | [View](1440-light/faq.webp) | [View](1440-dark/faq.webp) | [View](390-light/faq.webp) | [View](390-dark/faq.webp) |
| Footer | [View](1440-light/footer.webp) | [View](1440-dark/footer.webp) | [View](390-light/footer.webp) | [View](390-dark/footer.webp) |

## Checks on the local build

- The home page loaded in both colour schemes at widths of 320, 360, 390, 768, 1024, 1280, 1440 and 1600 CSS pixels. A separate single-pixel width sweep from 320 through 1650 found no horizontal overflow. At 1280 the document went from 10,473 to 3,348 pixels high. At 360 it went from 15,491 to 4,086.
- The feature guide, password guide, privacy policy, support page and 404 document loaded in both colour schemes at 320, 390 and 1280. The only edits to their HTML are the two local font preloads. All measured loads reported zero cumulative layout shift after preloading.
- The browser network log showed only loopback requests and no failed resources. No console errors were recorded on the final pages. Navigation and resource timing on the local server totalled 213,216 bytes for home, including 102,684 bytes for both font transfers. This was measured before loading the local accessibility checker. Hosting, caching and compression may alter the transfer size.
- Axe-core 4.14.0 reported zero violations across the 46 page, theme and width combinations. Also checked the dialog, Work profile and expanded answers. Axe flagged non-text arrow glyphs for manual contrast review. Their link colours measured at least 8.98 to 1 against the page and 9.48 to 1 against the plum background.
- Keyboard checks covered the skip link, mobile navigation, Escape, profile selection, questions, the iPhone anchor, dialog focus wrapping in both directions and focus restoration. The theme choice persisted across a reload. The browser had no system motion toggle, so I activated the reduced-motion media rule in the page’s CSSOM. No animations or nonzero transition durations remained.
- Verified the homepage’s local links and fragments and the anchors used by the guides. The shared download dialog loaded from home on the support page. Changing only the download URL in an in-memory copy updated both current version spans and left the historical release entry alone. Neither appcast, the domain, robots file nor sitemap changed.
- Font binaries are the Latin variable WOFF2 builds from `@fontsource-variable/fraunces` 5.3.2 (standard axes) and `@fontsource-variable/hanken-grotesk` 5.3.1 (weight). The [Fraunces](../../../site/assets/fonts/fraunces-OFL.txt) and [Hanken Grotesk](../../../site/assets/fonts/hanken-grotesk-OFL.txt) licences are alongside them.

These checks used a Chromium-based browser with resized viewports. Physical devices, Safari, assistive technology and installation of the DMG were outside this run.
