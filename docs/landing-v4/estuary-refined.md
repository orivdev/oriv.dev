# Estuary, a field guide to Oriv

[Option A](options/a-estuary/1440-light/full.webp) put the heron above a single line of Newsreader. That quiet opening is the part to keep. The question for the rest of the page was what someone might actually do with a field guide open in Oriv.

[![The estuary, the Mac download and the current release](estuary-final/1440-light/opening.webp)](estuary-final/1440-light/full.webp)

## Five plates

1. **The estuary.** The print can now spread to 736 CSS pixels across the page, up from 400. The heron stands in the shallows. Its legs break the tide line, the sail has a reflection, and the shoreline grows fainter behind the keeper’s cottage. The dark drawing brings out the lantern, a crescent moon and a few stars. The same hatching takes pale blue ink on navy paper.
2. **Two moorings.** The field guide is open in Personal. Switch to Work to see the print schedule and its own tabs and colour. Switch back and the boats are still there. Both views share the same space so the frame stays put. These are illustrations with example addresses.
3. **A tag in flight.** The heron carries away the tag from the guide’s address. Choose **Clean this link** to see which part goes away, then **Show original** to compare. The example runs locally and never reads or writes the clipboard.
4. **The keeper’s key.** The lighthouse appears again on the fob. A margin note alongside Oriv Passwords answers the question of bringing over existing logins. The main text puts the optional vault and its default setting first.
5. **Out to sea.** The boat passes the headland again after the questions. The second Mac download opens the same installation dialog as the first.

The browser window, address slip and marginal note give each section a different shape. A short ruled index covers Split View, Read Page Text, private tabs and optional iCloud sync. The iPhone answer is open on arrival so visitors can check availability without hunting through the guide.

## Shared details

- The [official woven mark](../../site/assets/Oriv-Mark.svg) has the same geometry as the Brand source. The masthead and footer use it as a mask in the drawing’s ink. A plum tile at those sizes would draw the eye away from the print. The original plum app icon remains in the download dialog so visitors can recognise the app they install.
- The [five drawings](../../site/assets/estuary.svg) share the same hatch patterns, boat and lighthouse. The guides reuse individual plates, the same type and the same navigation treatment. The text inside all five supporting pages is unchanged. The site’s share image uses the new opening.
- Newsreader and Hanken Grotesk are served locally with OFL notices. Both are preloaded with optional font display to prevent a late font swap. The page has no animation.
- The release script still owns one DMG address in the home page. Both current version labels follow that URL. Keep the release history in **What’s new** hand-edited. Both feeds, CNAME, robots.txt and the sitemap are unchanged.

## Review captures

| View | Opening | Full page |
| --- | --- | --- |
| 1440 × 900, light | [Opening](estuary-final/1440-light/opening.webp) | [Full](estuary-final/1440-light/full.webp) |
| 1440 × 900, dark | [Opening](estuary-final/1440-dark/opening.webp) | [Full](estuary-final/1440-dark/full.webp) |
| 390 × 844, light | [Opening](estuary-final/390-light/opening.webp) | [Full](estuary-final/390-light/full.webp) |
| 390 × 844, dark | [Opening](estuary-final/390-dark/opening.webp) | [Full](estuary-final/390-dark/full.webp) |

Supporting pages at 1440 in light mode include [Features](estuary-final/1440-light/features.webp), [Passwords](estuary-final/1440-light/passwords.webp), [Privacy](estuary-final/1440-light/privacy.webp), [Support](estuary-final/1440-light/support.webp) and [404](estuary-final/1440-light/404.webp).

## Local verification

Serve the site from the repository root with `python3 -m http.server 8000 --bind 127.0.0.1 --directory site` and open [the local home page](http://127.0.0.1:8000/).

- Checked Chromium at 320, 360, 390, 768, 1280, 1440 and 1600 CSS pixels in both themes. Checked all supporting pages at 320, 390, 768 and 1440. A separate sweep of every width from 320 through 1650 found no page overflow, including Work with the link cleaned and all answers open.
- Axe-core 4.14.1 reported zero violations in 72 runs covering the pages, example states and download dialogs. Checked rendered text colours against their backgrounds separately for cases flagged for manual review. The lowest ratio was 5.85 to 1.
- Tested keyboard focus, the skip link, menu, both examples, disclosures, dialog focus return, theme persistence, reduced motion and internal links. Simulating a new release by changing only the URL updated the two current labels and left the release entry alone.
- The local home page transferred 164,736 bytes including the fonts. Chromium reported zero layout shift, no console errors and no external requests.
- The checks cover Chromium viewports. Safari, physical devices, screen readers, external destinations and installing the DMG were outside this review.
