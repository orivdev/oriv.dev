const dialog = document.querySelector('#dl-modal');
const menu = document.querySelector('#menu');
const nav = document.querySelector('#links');

function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => {
  toggleMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
  if (event.target.closest('[data-download]')) dialog.showModal();
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});

const profiles = document.querySelectorAll('[data-shot]');
const preview = document.querySelector('#preview');
for (const profile of profiles) {
  profile.addEventListener('click', () => {
    for (const button of profiles) button.setAttribute('aria-pressed', String(button === profile));
    preview.src = 'assets/shots/mac-' + profile.dataset.shot + '.webp';
    preview.alt = 'Oriv on Mac with the ' + profile.textContent + ' profile selected';
  });
}

document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && event.target !== menu) toggleMenu(false);
});
