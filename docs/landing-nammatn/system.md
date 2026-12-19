# From NammaTN to Oriv

> This study records the first, split-layout version. See [Oriv customisation](customisation.md) for the current window, navigation, sections and motion, and [the review](README.md) for the latest captures.

I read the Angular source at `db0b1877` and compared the live [welcome page](https://nammatn.in/welcome) at 1440 × 900 and 390 × 844. The reference is the English landing page, including its defaults before interaction. Product details come from the [home page](https://github.com/orivdev/oriv.dev/blob/f83dff2/site/index.html), [feature guide](../../site/features/index.html), [password guide](../../site/passwords/index.html), [support](../../site/support/index.html) and [privacy policy](../../site/privacy/index.html) at `f83dff2`.

## What defines the system

NammaTN’s welcome page gives you something to do straight away. The map is the largest object. You can change what it shows, pick a category or go straight to the two main actions. Below it, one example teaches the interface. The same compact controls, status colours and spacing turn up inside the actual service. A lot fits without looking like a collection of unrelated promotions.

The earlier Oriv studies ranged from illustrated field guides to product galleries, posters and simulations. Here the product has the job the map does. Switching from Personal to Work changes the real window, including the open page and sidebar. The opening label names the product category and both platforms. The second path explains availability before anyone goes looking for an iPhone download.

### Sources and boundaries

- In NammaTN, `design-tokens/tokens.json` feeds `scripts/design-tokens/generate.mjs` (CSS, Swift and Kotlin). `check.sh` regenerates and checks for drift. `src/styles.css` imports Fontsource, tokens, theme overrides and the Tailwind/Spartan layer. `src/styles/{design-tokens,spartan-theme,theme-overrides}.css` connect primitives to roles to controls.
- `CLAUDE.md`, `src/styles/rules.md`, `docs/design-system/README.md` and its step 3b, dashboard and directory notes explain the exception for the larger welcome hero and the common controls below. The reference implementations include `src/app/ui/helm`, `ui/stat-tile.component.ts`, `shared/theme` and `shared/charts`.
- `src/app/pages/landing/landing.component.{html,css,ts}` compose those controls. The map component fits the state, merges overlapping bubbles and loads heritage on demand. The live summaries drive the tiles, charts and ticker. Map data and public assets under `public/`, the brand and artwork under `src/assets/`, the Angular code and civic content stay in NammaTN. Oriv uses independent static HTML, semantic CSS variables and a small progressive enhancement script. No API, Angular runtime or external font service is needed.

## Type

The Latin face is **Plus Jakarta Sans** at 400, 500, 600, 700 and 800, with 400 italic for the verse translation. Noto Sans Tamil 400–700 supplies Tamil. Oriv uses the Latin variable weight build of Plus Jakarta Sans from Fontsource 5.3.1, locally served with its [OFL](../../site/assets/fonts/plus-jakarta-sans-OFL.txt). No translation, bilingual lockup, verse or italic font is needed here.

| NammaTN role | Size in rem / leading | Weight and tracking | Oriv use |
| --- | --- | --- | --- |
| Welcome headline | clamp(2rem, 4.2vw, 3.15rem) / 1.05 | 800, −.03em | Two lines, gradient on the outcome |
| Welcome section | clamp(1.5rem, 3vw, 2rem) / 1.15 | 800, −.025em | Centred question or action |
| Lead | clamp(.95rem, 1.2vw, 1.08rem) / 1.5 | 400 | Up to 34rem, left aligned |
| App headline / page | 1.5 / 1.5 and 1.25 / 1.5 | 700 | Guide hierarchy below the marketing title |
| Section / card | 1 / 1.3 | 700 / 650 | Card heads, guide subheads |
| Stat | 1.3 / 1.05 | 700 | Fixed product limits |
| Body | .86 / 1.4 | 400 | Compact cards, roomier long reads |
| Label / meta / tagline / micro | .82 / .78 / .75 / .72, leading 1.5 | 600 / 500 / 600 / 600 | Nav, chips, captions and badges |
| Eyebrow and footer label | .72 / 1.5 | 800, +.08em, uppercase | Small, often with a 14px icon |

Other type uses normal tracking, apart from the 800 wordmark at −.01em. Keeping the title tight and the labels generous matters as much as the choice of face.

## Colour and geometry

| Role | NammaTN | Oriv |
| --- | --- | --- |
| Page / muted / card | HSL 222 24% 99%, 216 24% 98%, white | Retain the cool canvas and white cards. Dark surfaces follow #0c0c0e, #232327 and #1b1b1e. |
| Ink / secondary | Stone 900 and 600, HSL 220 9% 16% and 220 6% 44%. Dark #f2f2f4 and #a8aaaf | Keep near-black ink, deepen secondary text over the opening and lighten it in dark mode. |
| Active / action | Crimson 700 #A00000 and 800 #7A0000 with white type, 900 on hover | Replace these small accents with berry and the icon’s #652A3A plum. Use rose for dark text accents. |
| Secondary accent | Slate 500 #a7b5c8 and 800 #475569 | Keep the soft dot, cool end of the headline and quiet icon wells. |
| Status | Blue, teal, amber, orange, green and red, independent of brand | Darken small text for contrast. Pair each tone with words or an icon. Hover stays neutral, selection is explicit. |

The spacing steps from 2xs through 2xl are .25, .45, .6, .8, 1, 1.5 and 2rem. Radius steps are .5, .7, .9rem and 9999px. At a 16px root that means 8px controls, 11.2px tiles and 14.4px panels. A 1px cool divider (soft #eff1f4, default #e4e7ec, stronger stone 300) does most of the work. Shadows use RGB 17 18 22 at low opacity. XS is 0 1px 2px at 5%. Small and medium layer a 4% contact shadow with 0 4px 8px −2px at 8% or 0 8px 24px −8px at 11%. The deeper shadow belongs to the floating app window.

## Component decisions

| Welcome page | Oriv |
| --- | --- |
| 4rem sticky nav, translucent page fill, 12px blur, 36px badge, active link, theme, compact action | Use the woven mark, single English wordmark, real page links, theme control and download. Collapse links into a keyboard menu. |
| 1280px hero, roughly 45/55 split, 24px inset. At 1440 × 900 it occupies 680px below the nav. A pale image continues behind the next heading. | A soft landscape of overlapping colours takes its curves from the article shown in the Mac capture. Keep the edges stronger and the reading area quiet. Use a product label, direct benefit, starter chips, two actions and a trust line. |
| Segmented map control and short local ticker. Visual first below 920px. | Select actual Personal, Work or Study screenshots. The caption names what changed. An expanded view makes the sidebar legible. No live ticker or cycling. |
| 1180px sections, 42rem centred introductions, four stat tiles above the journey, slim fact ribbon with icon/value pairs | Bring the facts forward. Let the tile row serve as the ribbon. Every value is a documented limit, interval or default. |
| Example badge, title, metadata, connected coloured stops in a wide card, vertical on small screens | Follow one article link. Show the campaign parameter leaving and the article identifier staying. Use a reserved example address and make no network or clipboard request. |
| Three dashboard cards, donut with legend, category bars and a disclosure | Give the same space to real views of browser tools. Drop quantitative charts and progress bars because there is no measured distribution to plot. Explain data flows in words with a policy link. |
| Feature lead beside one card of two-column directory rows, 32px tinted icons, label and helper text | Oriv Passwords and its linked guide sections. Use the same compact language for release notes, FAQs and the guides. |
| Image-backed closing CTA with two actions, four-column footer, ruled base | Place the mark on a dark panel with a restrained kolam motif. Keep the grouped links and a single line about the mark. Omit mural, visitor count and civic identity. |

## Motion, voice and finish

The Angular count-up directive paints the final value first, observes at 20%, then eases from zero for 900ms with 1 − (1 − t)³. The reveal directive observes at 15% and eases through 14px over 550ms once. Oriv uses the same timings for numeric facts and incoming sections. The count is decorative and the final text stays in place. Content stays visible until the first intersection. Reduced motion, no script or missing observer support leave the final content readable. Small hover changes take about 120ms. There is no continuous pulse for static facts.

NammaTN speaks in verbs, names the next step and says what happens afterwards. Oriv uses everyday situations, names the actual control and explains the exception near the claim. A visitor can see what stays on the device, when something is sent and which options start off. The iPhone release is qualified at the point of choice. No invented activity, quotes or personal backstory.

The polish comes from the alignment of related things. Icons share a stroke and sit on the text baseline. A button and its alternate have equal visual height. Captions stay with their images. Hairlines, muted bands and a few precise changes of weight separate the dense parts. The artwork recedes wherever the reader needs contrast. The reusable [Lucide symbols](../../site/assets/icons.svg) are local and ship with their [licence](../../site/assets/lucide-LICENSE.txt).
