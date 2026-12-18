const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('is-open', !isOpen);
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      nav.classList.remove('is-open');
    }
  });
}

const cleanPath = (value) => value.replace(/index\.html$/, '').replace(/\/$/, '');
const path = cleanPath(window.location.pathname);
const navLinks = [...document.querySelectorAll('.site-nav a')];
const homeLink = navLinks.find((link) => link.textContent.trim().startsWith('Home'));
const homePath = homeLink ? cleanPath(new URL(homeLink.href, window.location.href).pathname) : '';
navLinks.forEach((link) => {
  const target = cleanPath(new URL(link.href, window.location.href).pathname);
  if (target === path || (target !== homePath && path.startsWith(`${target}/`))) {
    link.setAttribute('aria-current', 'page');
  }
});

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});
