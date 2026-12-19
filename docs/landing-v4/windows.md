# Oriv in five windows

The bird in the [earlier design](estuary-refined.md) had no connection to Oriv. The new [engraving](../../site/assets/windows.svg) shows what someone sees when they open the browser. The fine lines, hatching, type and numbered plates carry over. All pages, tabs, addresses and login details in the illustrations are fictional. The original artwork and the older mockups’ screenshots now live with their design notes.

[![Oriv on Mac and iPhone, open to the same recipe](windows-final/1440-light/opening.webp)](windows-final/1440-light/full.webp)

## Drawing references

The Mac v3 specification, Neon and Fable mockups, and Oriv’s design system informed the proportions. Where they differ, the drawings follow the current SwiftUI views. Small details are enlarged for the page.

| Plate | What to look for | Oriv source |
| --- | --- | --- |
| [I · Mac and iPhone](windows-final/1440-light/intro.webp) | Inset page, sidebar and three toolbar capsules on Mac. Back, Page Menu, host, Reload and Show All Tabs along the bottom on iPhone. | `BrowserWindow.swift`, `BrowserSidebar.swift`, `MobileBrowserView.swift` |
| [II · Personal](windows-final/1440-light/profiles.webp) and [Work](windows-final/1440-light/profiles-work.webp) | Switch profiles to change the selected tile above the five footer buttons, the sidebar tint, tabs and page. | `BrowserSidebar.swift`, `NativeSidebarTabs.swift`, `ProfileViews.swift` |
| [III · Original](windows-final/1440-light/link.webp) and [cleaned link](windows-final/1440-light/link-cleaned.webp) | The Share control sits between Site Privacy and Browser Actions. The local example removes the marked newsletter tag without using the clipboard. | `BrowserWindow.swift` |
| [IV · A saved login](windows-final/1440-light/passwords.webp) | The selected suggestion sits below the username field, with a key, Touch ID symbol and Open Passwords action. | `PasswordSuggestions.swift` |
| [V · A new tab](windows-final/1440-light/closing.webp) | The address field moves into the page under “Where to?” above the bookmark tiles. | `StartPage.swift`, `BrowserWindow.swift` |

The [feature index](windows-final/1440-light/features.webp) follows `SplitViewChrome.swift`, `ReaderTextView.swift`, private rows in `NativeSidebarTabs.swift` and the switch in `ContinuityViews.swift`. See also [What’s new](windows-final/1440-light/news.webp) and the [FAQ](windows-final/1440-light/faq.webp).

## Review captures

| View | Opening | Full page |
| --- | --- | --- |
| 1440 × 900 | [Light](windows-final/1440-light/opening.webp) · [Dark](windows-final/1440-dark/opening.webp) | [Light](windows-final/1440-light/full.webp) · [Dark](windows-final/1440-dark/full.webp) |
| 390 × 844 | [Light](windows-final/390-light/opening.webp) · [Dark](windows-final/390-dark/opening.webp) | [Light](windows-final/390-light/full.webp) · [Dark](windows-final/390-dark/full.webp) |

## Local checks

- Checked the home page at 320, 360, 390, 768, 1280, 1440 and 1600 CSS pixels in both themes. All five supporting pages rendered. No page overflow at any integer width from 320 through 1650, including Work with the cleaned link and expanded answers.
- Axe-core 4.14.1 reported zero violations in 72 runs. Separate text contrast checks, including the colours flagged for review, measured at least 5.85 to 1.
- Verified keyboard focus and operation, dialogs, theme persistence, internal links and the reduced-motion rules. Changing the DMG URL in memory updated both version labels and preserved the hand-edited release.
- The opening page transferred 165,490 bytes including both fonts. No external requests, console errors or layout shifts were observed.
- Checks used Chromium. The reduced-motion CSS was forced on in memory. Safari, physical devices, screen readers, system-level motion preferences and installation were outside this review.
