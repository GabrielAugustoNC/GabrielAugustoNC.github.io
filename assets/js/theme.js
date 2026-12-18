/**
 * theme.js — Alternância claro / escuro
 * Lê localStorage, aplica data-theme no <html>, atualiza aria-label do botão.
 */

export function initTheme() {
  const root = document.documentElement;
  const btn  = document.getElementById('theme-toggle');

  // Resolve o tema inicial: localStorage > prefers-color-scheme > 'light'
  function getStoredTheme() {
    try {
      return localStorage.getItem('theme');
    } catch {
      return null;
    }
  }

  function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    updateButton(theme);
  }

  function updateButton(theme) {
    if (!btn) return;
    const isDark = theme === 'dark';
    btn.setAttribute('aria-label', isDark ? btn.dataset.labelLight : btn.dataset.labelDark);
    btn.querySelector('.theme-icon').textContent = isDark ? '☀️' : '🌙';
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // localStorage indisponível — sem erro silencioso
    }
  }

  // Aplica tema inicial
  const stored = getStoredTheme();
  const initial = stored || getSystemTheme();
  applyTheme(initial);

  // Escuta mudanças do sistema apenas quando não há preferência salva
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  mq.addEventListener('change', (e) => {
    if (!getStoredTheme()) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  // Clique no botão
  if (btn) {
    btn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'light';
      const next    = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      saveTheme(next);
    });
  }
}
