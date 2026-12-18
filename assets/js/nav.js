/**
 * nav.js — Navegação: item ativo, hamburger, scroll suave.
 */

export function initNav() {
  highlightActiveSection();
  initHamburger();
}

/* ----------------------------------------------------------------
   DESTACA O LINK ATIVO conforme a seção visível
---------------------------------------------------------------- */
function highlightActiveSection() {
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav__link, .nav__mobile-link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          link.classList.toggle('active', href === `#${id}`);
        });
      }
    });
  }, {
    rootMargin: '-50% 0px -45% 0px',
    threshold: 0,
  });

  sections.forEach(s => observer.observe(s));
}

/* ----------------------------------------------------------------
   HAMBURGER MENU (mobile)
---------------------------------------------------------------- */
function initHamburger() {
  const btn    = document.getElementById('hamburger');
  const menu   = document.getElementById('mobile-menu');
  const links  = menu?.querySelectorAll('.nav__mobile-link');

  if (!btn || !menu) return;

  function openMenu() {
    menu.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    // Move foco para o primeiro link
    menu.querySelector('.nav__mobile-link')?.focus();
  }

  function closeMenu() {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    btn.focus();
  }

  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  });

  // Fecha ao clicar em um link
  links?.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Fecha com Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      closeMenu();
    }
  });

  // Prende foco dentro do menu enquanto aberto
  menu.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !menu.classList.contains('open')) return;

    const focusable = Array.from(
      menu.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])')
    ).filter(el => !el.hasAttribute('disabled'));

    if (!focusable.length) return;

    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}
