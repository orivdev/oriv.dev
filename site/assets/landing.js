const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const systemDark = matchMedia("(prefers-color-scheme: dark)");
function updateThemeControl() {
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches;
  themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  themeToggle
    .querySelector("path")
    .setAttribute(
      "d",
      dark
        ? "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
        : "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
    );
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(
    document.body,
  ).backgroundColor;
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

const menu = document.querySelector("#mobile-nav");
const menuToggle = document.querySelector("#menu-toggle");
function setMenu(open) {
  menu.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
}
menuToggle.addEventListener("click", () => setMenu(menu.hidden));
document.addEventListener("keydown", (event) => {
  if (!menu.hidden && event.key === "Escape") {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!menu.hidden && !menuToggle.contains(event.target)) {
    if (menu.contains(event.target)) menuToggle.focus();
    setMenu(false);
  }
});
document.addEventListener("focusin", (event) => {
  if (!menu.contains(event.target) && !menuToggle.contains(event.target)) setMenu(false);
});
matchMedia("(min-width: 54rem)").addEventListener("change", () => setMenu(false));

const profileButtons = document.querySelectorAll(".profile-choice button");
profileButtons.forEach((button) => {
  button.addEventListener("click", () => {
    profileButtons.forEach((option) => {
      option.setAttribute("aria-pressed", String(option === button));
      const panel = document.getElementById(option.getAttribute("aria-controls"));
      panel.setAttribute("aria-hidden", String(option !== button));
    });
    document.querySelector("#profiles .subject").textContent =
      button.getAttribute("aria-controls") === "work" ? "At the press" : "Two moorings";
  });
});

// A local illustration only. No clipboard access or navigation.
const clean = document.querySelector(".clean");
clean?.addEventListener("click", () => {
  const address = document.getElementById(clean.getAttribute("aria-controls"));
  const tag = address.querySelector("span");
  tag.hidden = !tag.hidden;
  clean.parentElement.querySelector("strong").textContent = tag.hidden
    ? "What you share"
    : "In the address bar";
  clean.textContent = tag.hidden ? "Show original" : "Clean this link";
});

// A deep link should reveal the answer even if the visitor collapsed it.
function revealAnswer(hash) {
  const target = document.getElementById(hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
window.addEventListener("hashchange", () => revealAnswer(location.hash));
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => revealAnswer(link.hash));
});
revealAnswer(location.hash);

// The release script edits only the home page. Reuse its dialog on demand.
let dialog = document.querySelector("#dl-modal");
function setupDialog() {
  const version = dialog.querySelector(".dl-ready").href.match(/\/download\/(v\d+\.\d+\.\d+)\//)?.[1];
  if (version) document.querySelectorAll(".oriv-version").forEach((node) => (node.textContent = version));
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
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const links = dialog.querySelectorAll("button, a[href]");
    const first = links[0],
      last = links[links.length - 1];
    if (
      (event.shiftKey && document.activeElement === first) ||
      (!event.shiftKey && document.activeElement === last)
    ) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  });
}
if (dialog) setupDialog();
document.querySelectorAll("[data-download]").forEach((button) => {
  button.addEventListener("click", async () => {
    if (!dialog) {
      if (button.hasAttribute("aria-busy")) return;
      button.setAttribute("aria-busy", "true");
      try {
        const response = await fetch("/", { cache: "no-cache" });
        if (!response.ok) throw new Error("Download information unavailable");
        const template = document.createElement("template");
        template.innerHTML = await response.text();
        dialog = template.content.querySelector('#dl-modal[data-state="ready"]');
        document.body.appendChild(dialog);
        setupDialog();
      } catch {
        location.assign("/#download");
        return;
      } finally {
        button.removeAttribute("aria-busy");
      }
    }
    button.focus({ preventScroll: true });
    dialog.showModal();
  });
});
