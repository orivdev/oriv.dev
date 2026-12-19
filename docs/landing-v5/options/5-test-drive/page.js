const q = (s) => document.querySelector(s);
const profiles = [...document.querySelectorAll(".choose button")];
const examples = [
  {
    name: "personal",
    tabs: ["Citrus season", "Market list", "Night Radio"],
    host: "peel.example/fruit",
    mast: "Peel",
    label: "Seasonal journal",
    title: ["Citrus", "season"],
    kicker: "From the grove",
  },
  {
    name: "work",
    tabs: ["Cover review", "Print proofs", "Team handbook"],
    host: "studio.example/proof",
    mast: "Studio",
    label: "Cover review",
    title: ["Print", "proof"],
    kicker: "Artwork review",
  },
];
const initial = q("[role=status]").textContent;
const resetState = () => examples.map(() => ({ blocked: false, clean: false }));
let current = 0;
let states = resetState();
function render(message) {
  const data = examples[current];
  const { blocked, clean } = states[current];
  q(".browser").dataset.profile = data.name;
  profiles.forEach((button, i) => button.setAttribute("aria-pressed", i === current));
  document.querySelectorAll(".tabs p").forEach((p, i) => (p.textContent = data.tabs[i]));
  q("code span").textContent = data.host;
  q("mark").hidden = clean;
  q(".mast strong").textContent = data.mast;
  q(".mast span").textContent = data.label;
  q(".mag small").textContent = data.kicker;
  q(".mag h2").replaceChildren(data.title[0] + " ", document.createElement("br"), data.title[1]);
  q(".tracker").classList.toggle("blocked", blocked);
  q(".tracker span").textContent = blocked ? "Sample tracker blocked" : "Sample tracker allowed";
  q("#block").classList.toggle("active", blocked);
  q("#clean").classList.toggle("active", clean);
  q("#block b").textContent = blocked ? "Allow tracker" : "Block tracker";
  q("#clean b").textContent = clean ? "Restore link" : "Clean link";
  q("[role=status]").textContent = message;
}
profiles.forEach((el, i) =>
  el.addEventListener("click", () => {
    current = i;
    render(
      "Now in " +
        el.textContent.trim() +
        ". This profile has its own tabs and privacy settings. Switch back to pick up where you left off.",
    );
  }),
);
q("#block").addEventListener("click", () => {
  const state = states[current];
  state.blocked = !state.blocked;
  render(
    state.blocked
      ? "The sample request to pixel.example was blocked. The page is still here."
      : "Blocking is off for this sample site again.",
  );
});
q("#clean").addEventListener("click", () => {
  const state = states[current];
  state.clean = !state.clean;
  render(
    state.clean
      ? "Removed utm_source=mail. This shows the address Copy Link would give you. Your clipboard hasn’t changed."
      : "The original address includes the mail campaign tag.",
  );
});
q("#reset").addEventListener("click", () => {
  current = 0;
  states = resetState();
  render(initial);
});
