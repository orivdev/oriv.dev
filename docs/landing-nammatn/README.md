# Oriv home page review

[Design system and adaptation notes](system.md) · [Home page source](../../site/index.html)

[![Oriv on a Mac with the Personal profile active](final/home-1440-light-opening.webp)](final/home-1440-light-full.webp)

## Compare with NammaTN

Each pair shows the live English welcome page on the left and the local Oriv build on the right at the same CSS scale. The NammaTN captures are review material only.

- [Opening](final/compare-opening.webp) pairs the interactive map with a Mac window that changes profile.
- [Worked example](final/compare-journey.webp) follows one report and one shared link.
- [Directory](final/compare-directory.webp) pairs the featured panel and grouped module links with Oriv Passwords.

## Screenshots

| View | 1440 light | 1440 dark | 390 light | 390 dark |
| --- | --- | --- | --- | --- |
| Opening | [View](final/home-1440-light-opening.webp) | [View](final/home-1440-dark-opening.webp) | [View](final/home-390-light-opening.webp) | [View](final/home-390-dark-opening.webp) |
| Full page | [View](final/home-1440-light-full.webp) | [View](final/home-1440-dark-full.webp) | [View](final/home-390-light-full.webp) | [View](final/home-390-dark-full.webp) |

[Features](final/features-1440-light.webp) · [Passwords](final/passwords-1440-light.webp) · [Privacy](final/privacy-1440-light.webp) · [Support](final/support-1440-light.webp) · [404](final/404-1440-light.webp)

The desktop opening is 1440 × 900 and the phone opening is 390 × 844. Full pages join successive browser viewports, retaining one copy of the sticky header and guide contents. All product images are existing Oriv WebPs or smaller derivatives. The opening background echoes the curves in the article shown in the Mac capture. The closing panel and footer are the only references to the mark’s kolam roots.

## Local checks

Serve the site with `python3 -m http.server 8173 --directory site --bind 127.0.0.1` from the repository root. Open [the home page](http://127.0.0.1:8173/). Try Work, Study and Enlarge. Tab through the preview, press Escape and try Download. The dialog contains the single Mac release URL. The release highlights stay hand-edited.

- Chromium, six pages, both colour schemes, widths 320, 360, 390, 768, 1280, 1440 and 1600. Axe-core 4.14.1 reported zero violations in 84 checks. Also checked the mobile menu, expanded questions and both dialogs. Axe leaves some background contrast for manual review. Foreground colours checked against sampled opening and closing backgrounds at 320, 390 and 1440 in both themes had at least 4.99∶1 contrast.
- Swept every integer width from 320 to 1650 in light and dark on each page. No document overflow. Narrow three-column tables preserve their headings and show the column labels beside each value.
- Tested keyboard focus, the skip link, profile arrow keys, dialogs in both tab directions, Escape and return focus, questions, the iPhone destination and theme persistence. Exercised reduced motion by emulating the media query in a local test frame for CSS and JavaScript. No reveal, count-up or transitions remained.
- No runtime errors, failed assets or external page requests were observed. Navigation and resource timing on a cold 1440 × 900 load with 2× pixel density totalled 548,388 bytes including the self-hosted font and screenshots. Measured layout shift was zero. The check used an uncompressed local server.
- Checked 280 local link and resource references. The five secondary pages retain their article text. Both appcasts, CNAME, robots.txt and sitemap.xml match the base byte for byte. Replacing just the release URL in memory updated all three current version labels and preserved the historical release number.

Physical devices, Safari, screen readers, external destinations, installation and the live updater remain outside this verification. No deployment was performed.
