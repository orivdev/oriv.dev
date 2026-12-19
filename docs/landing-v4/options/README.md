# Three quieter home pages for Oriv

**I’d choose B, Pine Lake.** You can switch from Personal to Work and back before scrolling, including on a 390px phone. The change in tabs shows what a profile does. The same lake gives the clean-link example a purpose later on. If the main priority is a quieter first impression, start with A. C has the most personal voice.

| [A · Estuary](a-estuary/) | [B · Pine Lake](b-pine-lake/) | [C · Postscript](c-postscript/) |
| --- | --- | --- |
| [![Estuary opens with a blue drawing of a heron](a-estuary/1440-light/opening.webp)](a-estuary/1440-light/full.webp) | [![Pine Lake opens with the Personal profile in Oriv](b-pine-lake/1440-light/opening.webp)](b-pine-lake/1440-light/full.webp) | [![Postscript opens with a handwritten greeting and a kingfisher stamp](c-postscript/1440-light/opening.webp)](c-postscript/1440-light/full.webp) |
| [![Estuary on a phone at night](a-estuary/390-dark/opening.webp)](a-estuary/390-dark/full.webp) | [![Pine Lake on a phone at night](b-pine-lake/390-dark/opening.webp)](b-pine-lake/390-dark/full.webp) | [![Postscript on a phone at night](c-postscript/390-dark/opening.webp)](c-postscript/390-dark/full.webp) |

Select a picture for the full page. Compare with the [previous opening](../final/1440-light/opening.webp) and [full design](../final/1440-light/full.webp) in PR #35.

## A · Estuary

A small heron print sits above the original line about minding your own business. Newsreader sets it in a single line at desktop width. Blue ink, fine rules and small drawings carry the reader down the page without the big shifts in colour and type size in PR #35. Profile tabs and a before-and-after link sit in the margin like notes in a field guide. This is the quietest option. It takes a scroll to get to the first interactive example, and you never see the full browser window.

| View | 1440 light | 1440 dark | 390 light | 390 dark |
| --- | --- | --- | --- | --- |
| First screen | [Open](a-estuary/1440-light/opening.webp) | [Open](a-estuary/1440-dark/opening.webp) | [Open](a-estuary/390-light/opening.webp) | [Open](a-estuary/390-dark/opening.webp) |
| Full page | [Full](a-estuary/1440-light/full.webp) | [Full](a-estuary/1440-dark/full.webp) | [Full](a-estuary/390-light/full.webp) | [Full](a-estuary/390-dark/full.webp) |

## B · Pine Lake

A canoe crosses a lake inside an illustrated Oriv window. Switch to Work and the print schedule replaces the lake, along with the sidebar colour and open tabs. A pale sage background, Hanken Grotesk and a moonlit version of the lake keep the scene contained. The lower half gives more space to practical details, with a short explanation of what switching to Oriv Passwords involves. The window takes up more of the phone opening than A’s drawing, so the release detail sits a little farther down.

| View | 1440 light | 1440 dark | 390 light | 390 dark |
| --- | --- | --- | --- | --- |
| First screen | [Open](b-pine-lake/1440-light/opening.webp) | [Open](b-pine-lake/1440-dark/opening.webp) | [Open](b-pine-lake/390-light/opening.webp) | [Open](b-pine-lake/390-dark/opening.webp) |
| Full page | [Full](b-pine-lake/1440-light/full.webp) | [Full](b-pine-lake/1440-dark/full.webp) | [Full](b-pine-lake/390-light/full.webp) | [Full](b-pine-lake/390-dark/full.webp) |

## C · Postscript

A personal note starts with a hand-lettered hello. The kingfisher from the earlier idea fits on a postage stamp, then turns up in the address you share and the tab you leave open. Pencil marks, small drawings and a lightly textured sheet replace the plum band and oversized key. The page has the closest connection to the original bird and the most conversational copy. It gives up some room for the paper margin, and the profile example shows a list of tabs with no browser chrome.

| View | 1440 light | 1440 dark | 390 light | 390 dark |
| --- | --- | --- | --- | --- |
| First screen | [Open](c-postscript/1440-light/opening.webp) | [Open](c-postscript/1440-dark/opening.webp) | [Open](c-postscript/390-light/opening.webp) | [Open](c-postscript/390-dark/opening.webp) |
| Full page | [Full](c-postscript/1440-light/full.webp) | [Full](c-postscript/1440-dark/full.webp) | [Full](c-postscript/390-light/full.webp) | [Full](c-postscript/390-dark/full.webp) |

## Try the pages locally

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [Estuary](http://127.0.0.1:8000/docs/landing-v4/options/a-estuary/), [Pine Lake](http://127.0.0.1:8000/docs/landing-v4/options/b-pine-lake/) or [Postscript](http://127.0.0.1:8000/docs/landing-v4/options/c-postscript/). Each page follows the system theme until you choose one. Theme choices are stored separately so you can compare the pages independently.

All page assets are local. The guide links lead to the existing files in `site/`. Download goes straight to the v0.30.33 Mac disk image. The installation instructions are in the FAQ. The browser illustrations, tabs and `.example` addresses are illustrative. Each option includes OFL notices alongside its fonts.

## Review notes

- Opening views are 1440 × 900 and 390 × 844. The full captures use the same widths and the measured page heights. All start on Personal with the iPhone answer open.
- Checked horizontal overflow at every CSS pixel width from 320 to 1650 in both themes. Also checked Work with all answers expanded in dark mode. No horizontal overflow appeared.
- Axe-core 4.14.1 reported no violations across 24 Chromium checks at 320, 390, 768 and 1440 in both themes. The gradient and paper backgrounds needed a separate contrast calculation. The lowest checked text contrast was 5.33 to 1, allowing for the full opacity range of the paper grain.
- Verified keyboard access to the skip link, profile buttons, FAQ and iPhone link. Checked theme persistence, local resources, internal destinations and the exact download address. The pages have no animations or transitions, including with the reduced-motion rule active.
- These are local design studies. Physical devices, Safari, screen readers, external destinations and installation of the disk image were outside this review.
