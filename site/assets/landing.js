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
      buttons.forEach((item) => {
        const active = item === button;
        if (item.getAttribute("role") === "tab") {
          item.setAttribute("aria-selected", String(active));
          item.tabIndex = active ? 0 : -1;
          document.getElementById(item.getAttribute("aria-controls")).hidden = !active;
        } else {
          item.setAttribute("aria-pressed", String(active));
        }
      });
      select(button);
    });
    button.addEventListener("keydown", (event) => {
      const vertical = button.hasAttribute("data-agent-step");
      const next = {
        ArrowLeft: index - 1,
        ArrowRight: index + 1,
        ArrowUp: vertical ? index - 1 : undefined,
        ArrowDown: vertical ? index + 1 : undefined,
        Home: 0,
        End: buttons.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const target = buttons[(next + buttons.length) % buttons.length];
      target.focus();
      target.click();
    });
  });
}
switcher(".hero-showcase [data-shot]", (button) => {
  const shot = document.querySelector("#hero-shot");
  shot.src = "/assets/shots/" + button.dataset.shot;
  shot.alt = "Oriv for Mac · " + button.textContent.trim() + " view";
});

const browsingCaptions = {
  "panel-rail": "Collapse the floating glass sidebar to a slim favicon rail anytime.",
  "panel-split": "Drag a sidebar tab onto a page edge to compare two pages side by side.",
  "panel-cmd": "Press ⌘T to jump to open tabs, commands, or site search without opening a blank tab.",
  "panel-hud": "Tap Control-Tab for your previous tab, or hold to browse recent tabs visually.",
};
switcher('#browsing [role="tab"]', (button) => {
  document.querySelector("#stage-caption").textContent = browsingCaptions[button.getAttribute("aria-controls")];
});
// The previous home page linked directly to the command bar section.
function showAddressPreview() {
  if (location.hash === "#address") document.querySelector("#browsing #address")?.click();
}
window.addEventListener("hashchange", showAddressPreview);
showAddressPreview();

switcher("[data-agent-step]", (button) => {
  document.querySelectorAll(".agent-flow > *").forEach((node, index) => {
    node.classList.toggle("is-active", index + 1 === Number(button.dataset.agentStep));
  });
});

const lookStage = document.querySelector("#look-stage");
const lookShot = document.querySelector("#look-shot");
const lookLabel = document.querySelector("#look-label");
function updateLook() {
  const profile = document.querySelector('.profile-pill[aria-pressed="true"]');
  const finish = document.querySelector('button[data-finish][aria-pressed="true"]');
  const tint = document.querySelector('.swatch-btn[aria-pressed="true"]');
  lookStage.style.setProperty("--tone", tint.style.getPropertyValue("--tone"));
  lookStage.dataset.finish = finish.dataset.finish;
  lookLabel.textContent = [profile.dataset.profile, finish.textContent, tint.title].join(" · ");
}
switcher(".profile-pill", (button) => {
  lookShot.src = "/assets/shots/" + button.dataset.shot;
  lookShot.alt = "Oriv for Mac " + button.dataset.profile + " profile window preview";
  document.querySelectorAll(".swatch-btn").forEach((tint) => {
    tint.setAttribute("aria-pressed", String(tint.title === button.dataset.toneName));
  });
  updateLook();
});
switcher("button[data-finish]", updateLook);
switcher(".swatch-btn", updateLook);

const modeCopy = {
  off: ["Blocking paused", "Ad and tracker blocking off · HTTPS and link cleaning are independent"],
  balanced: ["Balanced protection", "Filters ads and trackers, including YouTube ads"],
  strict: ["Strict protection", "Adds rules for first-party analytics and disguised trackers"],
};
switcher("button[data-mode]", (button) => {
  const mode = button.dataset.mode;
  document.querySelector("#shield-ring").dataset.mode = mode;
  const [title, detail] = modeCopy[mode];
  document.querySelector("#shield-title").textContent = title;
  document.querySelector("#shield-sub").textContent = detail;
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
