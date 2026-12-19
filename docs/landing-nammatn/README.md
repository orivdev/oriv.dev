# Oriv home page review

[What changed for Oriv](customisation.md) · [Original NammaTN design study](system.md) · [Home page source](../../site/index.html)

[![Switch between three real Oriv profiles on Mac](final-v2/home-1440-light-opening.webp)](final-v2/home-1440-light-full.webp)

## Compare with NammaTN

[Opening](final-v2/compare-opening.webp) · [Worked example and Clean links](final-v2/compare-journey.webp) · [Directory and Passwords](final-v2/compare-directory.webp)

Each pair uses the original English NammaTN reference capture on the left and the new local Oriv build on the right. Both sides use the same CSS scale. The reference images are review material only.

## Current screenshots

| View | 1440 light | 1440 dark | 390 light | 390 dark |
| --- | --- | --- | --- | --- |
| Opening | [View](final-v2/home-1440-light-opening.webp) | [View](final-v2/home-1440-dark-opening.webp) | [View](final-v2/home-390-light-opening.webp) | [View](final-v2/home-390-dark-opening.webp) |
| Full page | [View](final-v2/home-1440-light-full.webp) | [View](final-v2/home-1440-dark-full.webp) | [View](final-v2/home-390-light-full.webp) | [View](final-v2/home-390-dark-full.webp) |

The opening viewports are 1440 × 900 and 390 × 844. Full pages join successive viewports with a single sticky header. The [first review](final/) preserves the earlier split opening and guide captures.

## Local checks

Serve the site from the repository root with `python3 -m http.server 8173 --directory site --bind 127.0.0.1`. Open [the home page](http://127.0.0.1:8173/), switch profiles, enlarge the window and try Jump to a section. Search for “clean links” and compare the two copy previews.

- Chromium and Axe-core 4.14.1 reported zero violations across six pages in both colour schemes at 320, 360, 390, 768, 1280, 1440 and 1600px. No document overflow in an additional sweep of every integer width from 320 to 1650px in both themes.
- Checked text contrast separately against rendered backgrounds at 320, 390 and 1440px in both themes. The lowest sampled ratio was 4.55∶1. Checked visible focus, keyboard navigation, menu, dialogs, profile changes, link preview, FAQs, theme persistence and the iPhone destination. Emulated reduced motion for CSS and JavaScript in an isolated local frame.
- A cold 1440 × 900 load at 2× pixel density transferred 545,316 bytes on an uncompressed local server. Measured layout shift was zero. No external page requests, failed assets or runtime errors were observed.
- Verified 297 local links and references. Compared the five secondary pages’ article text and both appcasts, CNAME, robots.txt and sitemap.xml with the base branch. Changing only the release URL in memory updated all three current version labels. The hand-edited release notes stayed unchanged.

Physical devices, Safari, screen readers, external destinations, installation and live updates remain untested. No deployment was performed.
