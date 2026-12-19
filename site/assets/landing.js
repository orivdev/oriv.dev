const root = document.documentElement;
const theme = document.querySelector("#theme-toggle");
const dark = matchMedia("(prefers-color-scheme: dark)");
const themes = ["system", "light", "dark"];

function refreshTheme() {
  const mode = root.dataset.theme || "system";
  const next = themes[(themes.indexOf(mode) + 1) % themes.length];
  const label = `Theme is ${mode}. Switch to ${next} theme`;
  theme.setAttribute("aria-label", label);
  theme.title = label;
  const icon = { system: "monitor", dark: "moon", light: "sun" }[mode];
  theme.querySelector("use").setAttribute("href", "/assets/icons.svg#" + icon);
  const isDark = mode === "system" ? dark.matches : mode === "dark";
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#0c0c0e" : "#fcfcfd";
}

theme.addEventListener("click", () => {
  const mode = root.dataset.theme || "system";
  const next = themes[(themes.indexOf(mode) + 1) % themes.length];
  if (next === "system") delete root.dataset.theme;
  else root.dataset.theme = next;
  try {
    localStorage.setItem("oriv-theme", next);
  } catch {}
  refreshTheme();
});
dark.addEventListener("change", refreshTheme);
refreshTheme();

const nav = document.querySelector("#navigation");
const toggle = document.querySelector("#menu-toggle");
function menu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.querySelector("use").setAttribute("href", "/assets/icons.svg#" + (open ? "x" : "menu"));
  if (open) nav.querySelector("a").focus();
}
toggle.addEventListener("click", () => menu(!nav.classList.contains("open")));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    menu(false);
    toggle.focus();
  }
});
for (const type of ["click", "focusin"]) {
  document.addEventListener(type, (event) => {
    if (nav.classList.contains("open") && !toggle.contains(event.target) && !nav.contains(event.target))
      menu(false);
  });
}
matchMedia("(max-width: 920px)").addEventListener("change", () => menu(false));

// Read the current version from the one URL the release script rewrites.
let download = document.querySelector("#dl-modal");
function updateVersion() {
  const version = download.querySelector(".dl-ready").href.match(/\/download\/(v[\d.]+)\//)?.[1];
  if (version) document.querySelectorAll(".oriv-version").forEach((node) => (node.textContent = version));
}
if (download) updateVersion();
document.querySelectorAll("[data-download]").forEach((button) => {
  button.addEventListener("click", async () => {
    if (!download) {
      if (button.hasAttribute("aria-busy")) return;
      button.setAttribute("aria-busy", "true");
      try {
        const response = await fetch("/", { cache: "no-cache" });
        if (!response.ok) throw new Error("Download information unavailable");
        const template = document.createElement("template");
        template.innerHTML = await response.text();
        const modal = template.content.querySelector("#dl-modal");
        if (!modal) throw new Error("Missing download dialog");
        if (!download) download = document.body.appendChild(modal);
      } catch {
        location.assign("/#download");
        return;
      } finally {
        button.removeAttribute("aria-busy");
      }
    }
    button.focus({ preventScroll: true });
    download.showModal();
  });
});

function profilePreview() {
  const controls = document.querySelector(".segments");
  const shot = document.querySelector("#hero-shot");
  const link = shot.parentElement;
  const caption = document.querySelector("figcaption span");
  const viewer = document.querySelector("#viewer");
  const enlarge = document.querySelector(".enlarge");
  const buttons = [...controls.querySelectorAll("button")];
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      const name = button.textContent.trim();
      const { shot: file, caption: title } = button.dataset;
      const path = "/assets/shots/mac-" + file;
      shot.srcset = path + "-1080.webp 1080w, " + path + ".webp 2880w";
      link.href = shot.src = path + ".webp";
      shot.alt = `Oriv on Mac, ${name} profile with ${title} open and tabs in the sidebar`;
      const label = document.createElement("b");
      label.textContent = name;
      caption.replaceChildren(label, " · " + title);
    });
    button.addEventListener("keydown", (event) => {
      if (!["ArrowRight", "ArrowLeft"].includes(event.key)) return;
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      const target = buttons[(index + step + buttons.length) % buttons.length];
      target.focus();
      target.click();
    });
  });
  function showPreview() {
    const image = viewer.querySelector("img");
    image.src = link.href;
    image.alt = shot.alt;
    viewer.querySelector("h2").textContent = caption.querySelector("b").textContent + " · Oriv on Mac";
    viewer.showModal();
    image.parentElement.scrollTo(0, 0);
  }
  enlarge.addEventListener("click", showPreview);
  link.setAttribute("aria-haspopup", "dialog");
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showPreview();
  });
}
if (document.querySelector("#hero-shot")) profilePreview();

// Keep keyboard navigation within either modal, including the one loaded by the guides.
document.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const modal = document.querySelector("dialog[open]");
  if (!modal) return;
  const stops = modal.querySelectorAll("button, a[href], [tabindex='0']");
  const first = stops[0],
    last = stops[stops.length - 1];
  if ((event.shiftKey && event.target === first) || (!event.shiftKey && event.target === last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
});

document.addEventListener("click", (event) => {
  if (!(event.target instanceof HTMLDialogElement)) return;
  const rect = event.target.getBoundingClientRect();
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  ) {
    event.target.close();
  }
});

// Animate once on entry. The authored value reserves its width throughout.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function onceVisible(selector, threshold, enter) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < threshold) continue;
        observer.unobserve(entry.target);
        if (!reduced.matches) enter(entry.target);
      }
    },
    { threshold },
  );
  document.querySelectorAll(selector).forEach((node) => observer.observe(node));
}
if (!reduced.matches && "IntersectionObserver" in window) {
  onceVisible("[data-reveal]", 0.15, (node) => node.classList.add("arrive"));
  onceVisible(".count", 0.2, (node) => {
    const start = performance.now();
    const final = Number(node.textContent);
    function tick(now) {
      const t = Math.max(0, (now - start) / 900);
      if (t >= 1 || reduced.matches) {
        delete node.dataset.frame;
        return;
      }
      node.dataset.frame = Math.round(final * (1 - (1 - t) ** 3));
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}
