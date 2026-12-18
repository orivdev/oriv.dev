const root = document.documentElement;

// Theme toggle
const themeToggle = document.querySelector("#theme-toggle");
const systemDark = matchMedia("(prefers-color-scheme: dark)");
function syncThemeIcon() {
  if (!themeToggle) return;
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
}
themeToggle?.addEventListener("click", () => {
  root.dataset.theme = getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
  syncThemeIcon();
});
systemDark.addEventListener("change", syncThemeIcon);
syncThemeIcon();

// Motion toggle
const motionToggle = document.querySelector("#motion-toggle");
motionToggle?.addEventListener("click", () => {
  const paused = root.dataset.motion !== "paused";
  root.dataset.motion = paused ? "paused" : "playing";
  motionToggle.setAttribute("aria-pressed", String(paused));
  motionToggle.textContent = paused ? "Play motion" : "Pause motion";
});

// Keyboard arrow helper for tablists and pressed-button groups
function wireGroup(selector, attr, onSelect) {
  const items = [...document.querySelectorAll(selector)];
  items.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      items.forEach((el) => el.setAttribute(attr, String(el === btn)));
      onSelect(btn);
    });
    btn.addEventListener("keydown", (e) => {
      const next = { ArrowLeft: idx - 1, ArrowRight: idx + 1, Home: 0, End: items.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      const target = items[(next + items.length) % items.length];
      target.focus();
      target.click();
    });
  });
}

// 1. Browsing & Tabs interactive stage
const browsingCaptions = {
  "panel-rail": "Collapse the floating glass sidebar to a slim favicon rail anytime.",
  "panel-split": "Drag any sidebar tab onto a page edge to read or compare side by side.",
  "panel-cmd": "Press ⌘T to jump to open tabs, commands, or site search without leaving a blank tab.",
  "panel-hud": "Tap Control-Tab for your previous tab, or hold to browse recent tabs visually.",
};
wireGroup('#browsing [role="tab"]', "aria-selected", (btn) => {
  const targetId = btn.getAttribute("aria-controls");
  document.querySelectorAll('#browsing [role="tabpanel"]').forEach((panel) => {
    panel.hidden = panel.id !== targetId;
  });
  const cap = document.querySelector("#stage-caption");
  if (cap && browsingCaptions[targetId]) cap.textContent = browsingCaptions[targetId];
});

// 2. Profiles & Looks studio
const lookStage = document.querySelector("#look-stage");
const lookShot = document.querySelector("#look-shot");
const lookLabel = document.querySelector("#look-label");
const lookState = { profile: "Personal", finish: "Glass", tone: "Mulberry" };

function updateLookLabel() {
  if (lookLabel) lookLabel.textContent = `${lookState.profile} · ${lookState.finish} · ${lookState.tone}`;
}

wireGroup(".profile-pill", "aria-pressed", (btn) => {
  lookState.profile = btn.dataset.profile;
  lookState.tone = btn.dataset.toneName;
  if (lookShot) {
    lookShot.src = "../../../site/assets/shots/" + btn.dataset.shot;
    lookShot.alt = `Oriv for Mac ${lookState.profile} profile window preview`;
  }
  lookStage?.style.setProperty("--tone", btn.dataset.tone);
  document.querySelectorAll(".swatch-btn").forEach((sw) => {
    sw.setAttribute("aria-pressed", String(sw.title === lookState.tone));
  });
  updateLookLabel();
});

wireGroup("[data-finish]", "aria-pressed", (btn) => {
  const finish = btn.dataset.finish;
  lookState.finish = finish === "flat" ? "Flat" : "Glass";
  if (lookStage) lookStage.dataset.finish = finish;
  updateLookLabel();
});

wireGroup(".swatch-btn", "aria-pressed", (btn) => {
  lookState.tone = btn.title;
  lookStage?.style.setProperty("--tone", btn.style.getPropertyValue("--tone"));
  updateLookLabel();
});

// 3. Privacy blocking mode dial preview
const modeCopy = {
  off: ["Blocking paused", "Ads & trackers off for this site · HTTPS & clean links stay on"],
  balanced: ["Balanced protection", "Ads, trackers & YouTube filter on · Streaming auto-exempt"],
  strict: ["Strict protection", "Broader cosmetics, first-party analytics & CNAME trackers blocked"],
};
wireGroup("#privacy [data-mode]", "aria-pressed", (btn) => {
  const mode = btn.dataset.mode;
  const ring = document.querySelector("#shield-ring");
  if (ring) ring.dataset.mode = mode;
  const [title, sub] = modeCopy[mode] || modeCopy.balanced;
  const titleEl = document.querySelector("#shield-title");
  const subEl = document.querySelector("#shield-sub");
  if (titleEl) titleEl.textContent = title;
  if (subEl) subEl.textContent = sub;
});

// 4. AI Agent 3-step blind-fill interactive walkthrough
const agentCopy = {
  1: "Local MCP agent asks to sign in on your front tab — never subdomains or private windows.",
  2: "Touch ID confirms exact origin app.example.com on your front tab.",
  3: "Oriv fills the password or code directly and returns only confirmation to the agent.",
};
wireGroup("[data-agent-step]", "aria-selected", (btn) => {
  const step = Number(btn.dataset.agentStep);
  ["#agent-n1", "#agent-n2", "#agent-n3"].forEach((sel, idx) => {
    document.querySelector(sel)?.classList.toggle("is-active", idx + 1 === step);
  });
  const status = document.querySelector("#agent-status span:first-child");
  if (status && agentCopy[step]) status.textContent = agentCopy[step];
});

// 5. Preserved #dl-modal triggers
const dialog = document.querySelector("#dl-modal");
document.querySelectorAll("[data-download]").forEach((btn) => {
  btn.addEventListener("click", () => dialog?.showModal());
});
dialog?.addEventListener("click", (e) => {
  if (e.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) {
    dialog.close();
  }
});
