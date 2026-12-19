# Oriv home page review

[Browser study and sources](../research.md) · [Work profile selected](work-1440.webp) · [Sign-in exception](sign-in-390.webp)

| Home | Light | Dark |
| --- | --- | --- |
| 1440 | [Opening](home-1440-light-opening.webp) · [Full page](home-1440-light-full.webp) | [Opening](home-1440-dark-opening.webp) · [Full page](home-1440-dark-full.webp) |
| 390 | [Opening](home-390-light-opening.webp) · [Full page](home-390-light-full.webp) | [Opening](home-390-dark-opening.webp) · [Full page](home-390-dark-full.webp) |

| Changes since 79b72bb | Desktop | Mobile |
| --- | --- | --- |
| Opening and profiles | [1440](compare-opening-1440.webp) | [390](compare-opening-390.webp) |
| Privacy and source links | [1440](compare-privacy-1440.webp) | [390](compare-privacy-390.webp) |
| Clean links | [1440](compare-clean-links-1440.webp) | [390](compare-clean-links-390.webp) |
| Mac and iPhone | [1440](compare-iphone-1440.webp) | [390](compare-iphone-390.webp) |
| Passkey FAQ and release notes | [1440](compare-help-1440.webp) | [390](compare-help-390.webp) |

I served the site from the current branch and a separate archive of `79b72bb` on loopback. The openings are 1440 × 900 and 390 × 844. Full captures join successive viewports after the entrance motion settles, retaining the sticky navigation once. In each pair the older build is on the left. Both show the same CSS scale and theme. The passkey answer is expanded for the last pair.

## Local verification

- Chromium at 2× density with Axe-core 4.14.1 reported zero violations on all six pages at 320, 360, 390, 768, 1280, 1440 and 1600px, in both light and dark. Extra checks covered the menu, dialogs, all profiles, both link types and copy actions, and open questions.
- No horizontal document overflow at any integer width from 320 to 1650px in either theme. Also checked the link demo in all four states at 320, 360, 390, 768, 1280 and 1600px. The panel height stayed constant within each width.
- Sampled text against rendered backgrounds in all three profile states and the closing panel with the glyphs hidden at 320, 390 and 1440px. The lowest sampled ratio was 4.56 to 1.
- Tested keyboard focus, skip navigation, profile arrows, section search, dialog cycling and return, copy choices, the iPhone anchor, expanded questions and theme persistence. Emulated reduced motion in a local frame for both CSS and JavaScript. Transitions were disabled and the entrance class stayed off.
- Cold 1440 × 900 home views transferred at most 556,799 bytes on the uncompressed server. No layout shifts, external page requests, broken assets or runtime errors were observed. Verified 311 internal links and asset references.
- The home page still has one Mac disk image URL. Replacing its release tag only in a local test frame updated all three current labels and preserved the hand-edited history. Secondary page main text and the two appcasts, CNAME, robots.txt and sitemap.xml match main at `f83dff2`.

These are local browser checks. Physical devices, Safari, screen readers, software installation, external download destinations and the updater remain untested.
