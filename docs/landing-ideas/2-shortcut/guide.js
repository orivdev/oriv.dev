const options = document.querySelectorAll(".picker button");
options.forEach((option) =>
  option.addEventListener("click", () => {
    for (const button of options) {
      const selected = button === option;
      button.setAttribute("aria-pressed", selected);
      document.getElementById(button.getAttribute("aria-controls")).hidden = !selected;
    }
  }),
);
