const tag = document.querySelector("code span");
const button = document.querySelector("button");
const note = document.querySelector("[role=status]");
button.addEventListener("click", () => {
  tag.hidden = !tag.hidden;
  button.firstChild.textContent = tag.hidden ? "Reset link " : "Clean link ";
  note.textContent = tag.hidden
    ? "Campaign tag removed. The link still opens the same walk."
    : "Follow the path to the greenhouse.";
});
