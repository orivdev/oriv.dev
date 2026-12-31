const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const systemDark = matchMedia("(prefers-color-scheme: dark)");
function updateThemeControl() {
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches;
  if (root.dataset.theme) {
    for (const source of document.querySelectorAll("picture source")) {
      source.media = dark ? "all" : "not all";
    }
  }
  themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  themeToggle
    .querySelector("path")
    .setAttribute(
      "d",
      dark
        ? "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
        : "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
    );
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root)
    .getPropertyValue("--sky")
    .trim();
}
themeToggle.addEventListener("click", () => {
  root.dataset.theme = getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
  updateThemeControl();
  try {
    localStorage.setItem("oriv-theme", root.dataset.theme);
  } catch {}
});
systemDark.addEventListener("change", updateThemeControl);
updateThemeControl();
themeToggle.hidden = false;

// Secondary pages also import this dialog from the home page.
const download = document.querySelector("#dl-modal");
for (const link of document.querySelectorAll("[data-download]")) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    link.focus({ preventScroll: true });
    download.showModal();
  });
}
root.classList.add("ready");

const desktop = matchMedia("(min-width: 741px)");
function fitNotes() {
  for (const item of document.querySelectorAll("details.wide-open")) {
    item.open = desktop.matches;
  }
}
fitNotes();
desktop.addEventListener("change", fitNotes);

const viewer = document.createElement("dialog");
viewer.className = "viewer";
viewer.setAttribute("aria-label", "Screenshot detail");
viewer.innerHTML =
  '<form method="dialog"><button autofocus>Close</button></form><div tabindex="0" role="region" aria-label="Scroll to inspect the screenshot"></div>';
document.body.append(viewer);
const frame = viewer.querySelector("div");
for (const dialog of document.querySelectorAll("dialog")) {
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    )
      dialog.close();
  });
}

// Use the largest matching source only when the reader asks for a closer look.
for (const picture of document.querySelectorAll(
  ".split,.preview,.aligned picture,.reading picture,.vault,.panel,.slip,.agent-demo picture,.privacy-shot,.preview-phone,picture[data-enlarge]",
)) {
  const image = picture.querySelector("img");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "inspect " + picture.className;
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-label", "Enlarge screenshot. " + image.alt);
  picture.removeAttribute("class");
  picture.replaceWith(button);
  button.append(picture);
  button.addEventListener("click", () => {
    const source = picture.querySelector("source");
    const full = new Image();
    full.alt = image.alt;
    full.sizes = "2304px";
    full.srcset = source && matchMedia(source.media).matches ? source.srcset : image.srcset;
    full.width = Number(image.getAttribute("width"));
    if (button.matches(".shot")) full.width = 1440;
    if (button.matches(".vault")) full.width = 860;
    if (button.matches(".privacy-shot")) full.width = 520;
    full.height = Math.round((full.width * image.getAttribute("height")) / image.getAttribute("width"));
    frame.replaceChildren(full);
    button.focus({ preventScroll: true });
    viewer.showModal();
    let x = 0;
    if (button.matches(".vault")) x = 0.3;
    if (button.matches(".split,.preview,.aligned .shot")) x = 0.54;
    if (button.matches(".websites")) x = 0.56;
    if (button.matches(".agent-stop")) x = 1;
    frame.scrollTo(x * (frame.scrollWidth - frame.clientWidth), 0);
  });
}
