/**
 * animations.js — Scroll reveal, contadores e linha do tempo.
 * Nunca anima nada quando prefers-reduced-motion: reduce.
 */

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ----------------------------------------------------------------
   SCROLL REVEAL
   Adiciona .visible aos .reveal que entrarem na viewport.
   Desconecta o observer após disparar para não reanimar.
---------------------------------------------------------------- */
export function initReveal() {
  if (reducedMotion) {
    // Garante que tudo seja visível sem animação
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      el.classList.add('visible');
    });
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
        // Remove will-change após a animação terminar
        entry.target.addEventListener('transitionend', () => {
          entry.target.style.willChange = 'auto';
        }, { once: true });
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
    el.style.willChange = 'transform, opacity';
    observer.observe(el);
  });
}

/* ----------------------------------------------------------------
   CONTADORES
   Anima os .stat-card__value com data-counter do valor 0 até data-value.
---------------------------------------------------------------- */
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function animateCounter(el) {
  const target   = parseFloat(el.dataset.value);
  const prefix   = el.dataset.prefix  || '';
  const suffix   = el.dataset.suffix  || '';
  const duration = 1000;
  const start    = performance.now();

  function step(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = easeOutCubic(progress);
    const current  = Math.round(eased * target);

    el.textContent = `${prefix}${current}${suffix}`;

    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

export function initCounters() {
  if (reducedMotion) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-counter]').forEach(el => {
    observer.observe(el);
  });
}

/* ----------------------------------------------------------------
   LINHA DO TEMPO — anima a barra de progresso conforme scroll
---------------------------------------------------------------- */
export function initTimeline() {
  if (reducedMotion) {
    const bar = document.getElementById('timeline-progress');
    if (bar) bar.style.height = '100%';
    return;
  }

  function update() {
    const bar       = document.getElementById('timeline-progress');
    const container = document.getElementById('timeline');
    if (!bar || !container) return;

    const rect    = container.getBoundingClientRect();
    const winH    = window.innerHeight;
    const total   = rect.height;
    const visible = Math.min(winH - rect.top, total);
    const pct     = Math.max(0, Math.min(1, visible / total));

    bar.style.height = (pct * 100) + '%';
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ----------------------------------------------------------------
   HERO — entrada animada ao carregar
---------------------------------------------------------------- */
export function initHeroAnimation() {
  if (reducedMotion) {
    document.querySelectorAll(
      '.hero__name, .hero__role, .hero__tagline, .hero__ctas, .hero__photo-wrap'
    ).forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  const els = [
    { sel: '.hero__photo-wrap', delay: 0    },
    { sel: '.hero__name',       delay: 150  },
    { sel: '.hero__role',       delay: 300  },
    { sel: '.hero__tagline',    delay: 450  },
    { sel: '.hero__ctas',       delay: 600  },
  ];

  els.forEach(({ sel, delay }) => {
    const el = document.querySelector(sel);
    if (!el) return;
    setTimeout(() => el.classList.add('anim-in'), delay);
  });
}
