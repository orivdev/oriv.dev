const buttons = document.querySelectorAll("button");
const heading = document.querySelector("#sync h3");
const message = document.querySelector("#sync .answer p");
const initial = [heading.textContent, message.textContent];
buttons.forEach((button, i) =>
  button.addEventListener("click", () => {
    buttons.forEach((el) => el.setAttribute("aria-pressed", el === button));
    heading.textContent = i ? "In your private iCloud database" : initial[0];
    message.textContent = i
      ? "Regular tab snapshots, bookmarks, recent history and profile settings can sync. Cookies, active sessions and private tabs stay on this device."
      : initial[1];
  }),
);
