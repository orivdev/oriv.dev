# Six openings for Oriv

[Compare the six openings at full resolution](contact-sheet.webp) · [Read the ten reference studies](../research.md)

![Six numbered desktop views in two rows, from Kolam to Night Radio](contact-sheet.webp)

Each study stops after two sections beyond its opening. They use local assets, in-page navigation and sample actions. None will download software, contact a sample site, change real browser settings or write to the clipboard. The two strongest candidates answer different questions. **Garden Path** shows how a visitor might feel about Oriv. **Test Drive** shows what they can do with it.

## 1 · Kolam

A single line threads a field of dots beside the profile story. Choose Personal, Work or Study to change the thread, palette and sample tabs together.

- **Why Oriv** — The paths repeat the over-and-under crossings of the shipping mark. The changing weave gives each profile a distinct appearance while the browser stays in place.
- **Risk** — The pattern could overshadow the profile switcher, particularly on a phone. This is a visual study only. Is the kolam connection something the owner wants to make public, keep implicit or leave out?
- [Desktop opening](1-kolam/1440-light-opening.webp) · [Full prototype](1-kolam/1440-light-full.webp) · [Phone opening](1-kolam/390-light-opening.webp) · [Source](1-kolam/index.html)

## 2 · In Focus

Oriv’s Mac window and iPhone screen share a single stage. Switch between browsing, the start page and tab overview, and private browsing, then inspect the real address suggestions and private window.

- **Why Oriv** — The profile sidebar, the grouping of local results and the deep violet private session are Oriv’s own UI. The article and phone content are visible at reading size.
- **Risk** — The available screenshots show dark app chrome even on the light page. The Mac and iPhone show different articles, and the pairing needs a clear iPhone release qualification.
- [Desktop opening](2-in-focus/1440-light-opening.webp) · [Full prototype](2-in-focus/1440-light-full.webp) · [Phone opening](2-in-focus/390-light-opening.webp) · [Source](2-in-focus/index.html)
- [Dark desktop](2-in-focus/1440-dark-opening.webp) · [Dark full](2-in-focus/1440-dark-full.webp) · [Dark phone](2-in-focus/390-dark-opening.webp)

## 3 · Garden Path

A path through a painted garden ends in a sample address bar. Trim the campaign tag, then follow the same address through copying a link and opening it from Messages.

- **Why Oriv** — The example pairs two specific defaults, removing known campaign tags locally and opening links from other apps signed out. Copy Original Link and the “Opened privately” banner give the reader a way to change course.
- **Risk** — A garden can read as a travel site. Keep the interactive link in the first view and treat the painting as a concept pending art direction.
- [Desktop opening](3-garden-path/1440-light-opening.webp) · [Full prototype](3-garden-path/1440-light-full.webp) · [Phone opening](3-garden-path/390-light-opening.webp) · [Source](3-garden-path/index.html)

## 4 · On the Record

Three statements in variable-width type fill the opening like a printed poster. Below, compare what happens before and after Return, then switch sync on and off in a local example.

- **Why Oriv** — The text distinguishes suggestions on the device from submitted searches, and separates browser sync from the opt-in Passwords vault. The privacy policy supplies the headlines.
- **Risk** — The fluorescent colour and density are deliberately emphatic. There’s no preview of the interface, and the type will need refitting for longer translations.
- [Desktop opening](4-on-the-record/1440-light-opening.webp) · [Full prototype](4-on-the-record/1440-light-full.webp) · [Phone opening](4-on-the-record/390-light-opening.webp) · [Source](4-on-the-record/index.html)

## 5 · Test Drive

In Personal, open a sample magazine about citrus. Switch to Work to see its cover proof, block the example tracker, clean the link and switch back to check which changes stayed behind.

- **Why Oriv** — Profile-specific settings, Site Privacy and the removal of a known tracking key are things the visitor can test in one sitting. The example starts with blocking off to make its effect visible and states that Balanced is the usual default.
- **Risk** — This is an abbreviated simulation. The actions, feedback and tab list are teaching devices. A real network filter never runs, and the demo shows the address Copy Link would produce without changing the system clipboard.
- [Desktop opening](5-test-drive/1440-light-opening.webp) · [Full prototype](5-test-drive/1440-light-full.webp) · [Phone opening](5-test-drive/390-light-opening.webp) · [Source](5-test-drive/index.html)

## 6 · Night Radio

Give a small tab in Oriv’s existing screenshot a whole record player. Start a locally synthesised loop, mute it while the record turns, then learn the Mac shortcut and why playing tabs stay out of the automatic archive.

- **Why Oriv** — Night Radio already appears in the Personal sidebar. The audio example brings together two less obvious details of Oriv’s tab handling.
- **Risk** — The opening can look like a music app. The radio is a fictional page, and the player demonstrates the effect of muting. Oriv doesn’t ship this turntable.
- [Desktop opening](6-night-radio/1440-light-opening.webp) · [Full prototype](6-night-radio/1440-light-full.webp) · [Phone opening](6-night-radio/390-light-opening.webp) · [Source](6-night-radio/index.html)

## Local review

Run `python3 -m http.server 8000 --bind 127.0.0.1` at the repository root. Open [Kolam](http://127.0.0.1:8000/docs/landing-v5/options/1-kolam/), [In Focus](http://127.0.0.1:8000/docs/landing-v5/options/2-in-focus/), [Garden Path](http://127.0.0.1:8000/docs/landing-v5/options/3-garden-path/), [On the Record](http://127.0.0.1:8000/docs/landing-v5/options/4-on-the-record/), [Test Drive](http://127.0.0.1:8000/docs/landing-v5/options/5-test-drive/) or [Night Radio](http://127.0.0.1:8000/docs/landing-v5/options/6-night-radio/).

- Product claims come from [Features](../../../site/features/index.html), [Privacy](../../../site/privacy/index.html) and [Oriv Passwords](../../../site/passwords/index.html) at `58957fb`. The garden, magazine, proof and audio are examples. Addresses use the reserved `.example` domain.
- The second study uses byte-identical [published screenshots](../../../site/assets/shots/) from main at `f83dff2` with CSS framing. No app design mocks or personal browser captures were used. [Garden painting and prompt](../research.md#garden-painting). The weaves, citrus print, record and tonearm use original SVG and CSS. Each folder includes the OFL notices for its local fonts.
- The captures use Chromium at 1440 × 900 and 390 × 844, plus the full measured desktop height. Only In Focus changes with system appearance. Night Radio is always dark over the turntable, starts silent and respects reduced motion.
- Checked the interactions and keyboard access at both capture sizes, including profile isolation, reset, the audio graph and the sample link. Tested layout at selected widths from 320 to 1920 CSS pixels. Axe reported no WCAG 2.0 A/AA or 2.1 AA violations in the initial light views at the two capture sizes. I also sampled text contrast over the painting and product backdrop, including the latter in dark mode. Physical devices, Safari and screen readers remain untested.

## Ranking

1. **Garden Path** — Closest to the richness of the two references. The route and the example address give the visitor a reason to look twice.
2. **Test Drive** — Best evidence that Oriv behaves differently. Choose this if trying the product before downloading matters most.
3. **Kolam** — Strongest visual identity to carry into other pages, subject to the owner’s view on the pattern.
4. **In Focus** — Clearest picture of what the owner is shipping. The surrounding design is less distinctive.
5. **Night Radio** — Most surprising and personal, but it takes longer to recognise the product category.
6. **On the Record** — Most direct on privacy. The volume of the typography may repeat the concern about drama.
