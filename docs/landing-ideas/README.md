# Four ways into Oriv

[Full-resolution contact sheet](contact-sheet.webp) · [Research and 92 reference images](research.md)

![The profile fan, keyboard shortcut, article landscape and private window in an envelope. Each light desktop opening is paired with a dark phone opening.](contact-sheet.webp)

## Recommendation

**Start with [Switch hats](1-switch/index.html).** It answers three questions at once. This is a Mac browser. The different parts of a day can have separate tabs and sign-ins. The way to learn more is to pick a sidebar. The actual handbook, music and research tabs make it feel used. Their colour and shape hold up even at phone width. The hand-drawn artwork and simulated controls of earlier studies are unnecessary here.

The best alternative is [Post](4-post/index.html) if the aim is to lead on privacy. A link from Mail is the most surprising single behaviour in this set. It takes longer to establish the browser as a whole. I’d keep the two openings separate and test whether people can describe the product and name a default after five seconds.

| Concept and notes | Try locally | 1440 light | 1440 dark | 390 light | 390 dark |
| --- | --- | --- | --- | --- | --- |
| [01 · Switch hats](1-switch/README.md) | [Open a sidebar](1-switch/index.html) | [Full](1-switch/1440-light-full.webp) | [Full](1-switch/1440-dark-full.webp) | [Full](1-switch/390-light-full.webp) | [Full](1-switch/390-dark-full.webp) |
| [02 · Shortcut](2-shortcut/README.md) | [Change the key guide](2-shortcut/index.html) | [Full](2-shortcut/1440-light-full.webp) | [Full](2-shortcut/1440-dark-full.webp) | [Full](2-shortcut/390-light-full.webp) | [Full](2-shortcut/390-dark-full.webp) |
| [03 · Fieldnotes](3-fieldnotes/README.md) | [Follow the landscape](3-fieldnotes/index.html) | [Full](3-fieldnotes/1440-light-full.webp) | [Full](3-fieldnotes/1440-dark-full.webp) | [Full](3-fieldnotes/390-light-full.webp) | [Full](3-fieldnotes/390-dark-full.webp) |
| [04 · Post](4-post/README.md) | [Open the envelope](4-post/index.html) | [Full](4-post/1440-light-full.webp) | [Full](4-post/1440-dark-full.webp) | [Full](4-post/390-light-full.webp) | [Full](4-post/390-dark-full.webp) |

Each concept README also links the four openings. Open any local `index.html` directly, keeping this directory together. No build, network, account or server is required. The top control switches light and dark. Get Oriv for Mac explains installation in a local dialog. Downloads, external navigation and installation are deliberately inactive.

## Review details

The pages are static HTML, CSS and small local scripts. Each has its own layout. Shared files cover local type, basic controls, theme choice and native dialogs. The screenshots, icon and mark in [assets](assets/) are unmodified copies from the base site. [Fonts](fonts/) contains the Latin variable cuts of DM Sans, Bricolage Grotesque, Manrope and Archivo from Fontsource with their OFL notices. The separate [reference captures](captures/) are for research only.

The desktop and narrow Chromium openings measure 1440 × 900 and 390 × 844 CSS pixels. Full pages combine successive 2× viewport captures at the same widths, reduced to 1× WebP. The screenshots reflect the initial state. The phone layout is a narrow browser viewport, separate from the screenshots of Oriv for iPhone within it.

### Verification

- Opened the four local files offline in Chromium and Playwright WebKit. Tested 320, 360, 390, 600, 760, 768, 978, 1024, 1280, 1440 and 1920 pixels in both themes. Images and fonts loaded, anchors resolved, and the pages made no non-file requests.
- Ran axe-core 4.14.1 with WCAG A / AA and best-practice rules at those sizes. No violations were reported. The automated checks marked some contrast and keycap labelling for review. Sampled text against rendered backgrounds including gradients in both modes at 320, 390, 765, 1024, 1440 and 1920. The lightest large key legend reached 3.11 to 1. The key pair has the accessible name “Command T”.
- Swept every integer width from 320 to 1920 in Chromium with loaded fonts and images, in both themes. No horizontal document overflow.
- Checked dialog opening and Escape, keyboard focus return, disclosure controls, shortcut selection and appearance changes at 320 and 1440. Emulated reduced motion and checked that transitions and animations were disabled.
- Physical devices, installed Safari, actual screen readers, external downloads and the applications themselves were outside this review. WebKit is browser-engine coverage only.

All work is under this study directory. There are no changes to the published pages or either update feed.
