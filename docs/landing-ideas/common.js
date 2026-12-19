const root = document.documentElement;
const system = matchMedia("(prefers-color-scheme: dark)");
function appearance(dark) {
  root.toggleAttribute("data-dark", dark);
  document.querySelectorAll(".mode").forEach((button) => {
    button.setAttribute("aria-label", dark ? "Use light appearance" : "Use dark appearance");
    button.title = button.getAttribute("aria-label");
  });
}
appearance(system.matches);
system.onchange = () => appearance(system.matches);
document.addEventListener("DOMContentLoaded", () => {
  appearance(root.hasAttribute("data-dark"));
  document.querySelectorAll(".mode").forEach(
    (button) =>
      (button.onclick = () => {
        appearance(!root.hasAttribute("data-dark"));
        system.onchange = null;
      }),
  );
  document.querySelectorAll("[data-show]").forEach((button) => {
    button.addEventListener("click", () => document.getElementById(button.dataset.show).showModal());
  });
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.querySelector(".close").onclick = () => dialog.close();
    dialog.addEventListener("click", (e) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        dialog.close();
    });
  });
});
