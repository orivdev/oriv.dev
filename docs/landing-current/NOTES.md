# Home page handoff

Work in progress on landing-current. Do not publish this snapshot.

- The home page HTML combines Plum’s order and copy with a single switchable window. Current’s type, sea photograph, palette and section layouts are in the first CSS pass. Local responsive WebP files and licensed fonts are in place. The original download dialog is retained because secondary pages fetch it from the home page.
- The script at site/assets/current/home.js has **not been written yet**. Wire up the shared download dialog, theme preference and picture sources, responsive disclosures, and the screenshot viewer. Profile, translation and link examples use native inputs and CSS. Check the non-scripted download fallback.
- Verify the HTML and CSS in a browser. No rendering, performance or accessibility tests have run yet. Complete the full round-three test matrix and four shots. Recheck matched iPhone captures before finalizing. Update privacy cropping and use the matched tab grid if they arrive. Check release markers and anchors, format files and record final weights.
- The untracked .check directory holds temporary generation scripts, browser dependencies and the original HTML for resuming work. Never publish it. No server or browser was started.

The sea photo is a sized derivative of [this Unsplash photograph](https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=2400&q=88&fit=max&fm=jpg) under the [Unsplash License](https://unsplash.com/license). The product images use the supplied Oriv captures. Manrope and DM Sans are local Fontsource files under the SIL Open Font License 1.1, with licences beside them.
