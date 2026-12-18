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
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root)
    .getPropertyValue("--oriv-bg-canvas")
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
matchMedia("(min-width: 64rem)").addEventListener("change", () => setMenu(false));

const motion = document.querySelector("#motion-toggle");
motion?.addEventListener("click", () => {
  const pause = root.dataset.motion !== "paused";
  root.dataset.motion = pause ? "paused" : "playing";
  motion.setAttribute("aria-pressed", String(pause));
  motion.textContent = pause ? "Play motion" : "Pause motion";
});

function switcher(selector, select) {
  const buttons = [...document.querySelectorAll(selector)];
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      select(button);
    });
    button.addEventListener("keydown", (event) => {
      const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: buttons.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const target = buttons[(next + buttons.length) % buttons.length];
      target.focus();
      target.click();
    });
  });
}
switcher("[data-shot]", (button) => {
  const shot = document.querySelector("#hero-shot");
  shot.src = "/assets/shots/" + button.dataset.shot;
  shot.alt = "Oriv for Mac · " + button.textContent.trim() + " view";
});
switcher(".swatches button", (button) => {
  document.querySelector(".tint-preview").style.setProperty("--tone", button.style.getPropertyValue("--tone"));
  document.querySelector(".caption").textContent = "Frame tint · " + button.title;
});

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
