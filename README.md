# oriv.dev

The website for [Oriv](https://oriv.dev) apps, published with GitHub Pages from `site/` by `.github/workflows/pages.yml` on every push to `main`.

It also hosts the Sparkle update feeds that installed apps check. **These URLs are built into shipped apps and must never move:**

| App | Feed |
| --- | --- |
| Oriv Browser | `https://oriv.dev/appcast.xml` (`site/appcast.xml`) |
| Oriv Pulse | `https://oriv.dev/pulse/appcast.xml` (`site/pulse/appcast.xml`) |

A release adds its entry to the app's feed here, by pull request, only after the DMG it points to is published on the app's GitHub releases page.

Moved from the Oriv Browser repository (`site/` at 987532f) on 2026-12-01. Earlier history is there.

MIT License; see [LICENSE](LICENSE).
