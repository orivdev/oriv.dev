const root = document.documentElement;
const system = matchMedia("(prefers-color-scheme: dark)");
const theme = document.getElementById("theme");
const key = "oriv-option-b-theme";
try {
  const choice = localStorage.getItem(key);
  if (choice === "light" || choice === "dark") root.dataset.theme = choice;
} catch {
  /* The system preference still works when storage is disabled. */
}

function syncTheme() {
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : system.matches;
  theme.dataset.dark = String(dark);
  theme.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}
syncTheme();
theme.hidden = false;
system.addEventListener("change", syncTheme);
theme.addEventListener("click", () => {
  root.dataset.theme = theme.dataset.dark === "true" ? "light" : "dark";
  syncTheme();
  try {
    localStorage.setItem(key, root.dataset.theme);
  } catch {}
});

const choices = document.querySelector(".switch");
const buttons = choices.querySelectorAll("button");
choices.hidden = false;
buttons.forEach((button) =>
  button.addEventListener("click", () => {
    buttons.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
      document.getElementById(item.getAttribute("aria-controls")).hidden = item !== button;
    });
  }),
);

// A second click on the same anchor must also reopen a collapsed answer.
document.querySelector('a[href="#iphone"]').addEventListener("click", () => {
  document.getElementById("iphone").open = true;
});
