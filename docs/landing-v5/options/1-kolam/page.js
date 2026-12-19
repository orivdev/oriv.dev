const textile = document.querySelector("figure");
const examples = {
  Personal: "Weekend routes  /  Night Radio",
  Work: "Design review  /  Team handbook",
  Study: "WebKit reference  /  Research notes",
};
const choices = [...document.querySelectorAll("button")];
for (const button of choices) {
  button.addEventListener("click", () => {
    const name = button.textContent;
    textile.dataset.type = name.toLowerCase();
    textile.querySelector("img").src = textile.dataset.type + ".svg";
    textile.querySelector("p").textContent = examples[name];
    for (const other of choices) other.setAttribute("aria-pressed", other === button);
  });
}
