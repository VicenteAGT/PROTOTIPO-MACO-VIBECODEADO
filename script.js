// ==========================================================================
// Menú hamburguesa (solo mobile)
// ==========================================================================

const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primary-nav');

function closeMenu() {
  primaryNav.classList.remove('is-open');
  navToggle.classList.remove('is-active');
  navToggle.setAttribute('aria-expanded', 'false');
}

function toggleMenu() {
  const isOpen = primaryNav.classList.toggle('is-open');
  navToggle.classList.toggle('is-active', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
}

navToggle.addEventListener('click', toggleMenu);

// Cierra el menú al tocar un link (About Us / Insights)
primaryNav.querySelectorAll('.navbar__link').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// Cierra el menú si la pantalla vuelve a tamaño desktop
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    closeMenu();
  }
});
