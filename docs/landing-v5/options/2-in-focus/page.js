const views = [
  [
    "mac-page-personal",
    "iphone-page",
    "A design article and the Personal sidebar on Mac.",
    "An article open in Oriv on iPhone.",
  ],
  [
    "mac-start",
    "iphone-tabs",
    "The Mac start page with bookmarks and frequently visited pages.",
    "A grid of open tabs on iPhone.",
  ],
  ["mac-private", "iphone-private", "The separate private window on Mac.", "Private browsing on iPhone."],
];
const choices = document.querySelectorAll("button");
choices.forEach((button, i) =>
  button.addEventListener("click", () => {
    choices.forEach((el) => el.setAttribute("aria-pressed", el === button));
    document.querySelector(".stage").dataset.view = i;
    document.querySelectorAll("figure img").forEach((img, j) => {
      img.src = views[i][j] + ".webp";
      img.alt = views[i][j + 2];
    });
  }),
);
