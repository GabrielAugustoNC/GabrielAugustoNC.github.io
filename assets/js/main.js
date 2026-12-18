/**
 * main.js — Bootstrap da aplicação.
 * Ordem: tema → i18n (carrega JSON e constrói DOM) → nav → animações → contato.
 */

import { initTheme }           from './theme.js';
import { initI18n, getCurrentLang } from './i18n.js';
import { initNav }             from './nav.js';
import {
  initReveal,
  initCounters,
  initTimeline,
  initHeroAnimation,
} from './animations.js';

async function boot() {
  // 1. Tema (síncrono, antes de qualquer render)
  initTheme();

  // 2. i18n: carrega JSON, constrói seções dinâmicas
  await initI18n();

  // 3. Navegação
  initNav();

  // 4. Animações (depois do DOM dinâmico estar pronto)
  initHeroAnimation();
  initReveal();
  initCounters();
  initTimeline();

  // 5. Botão "Copiar e-mail"
  initCopyEmail();

  // 6. Ano do rodapé
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function initCopyEmail() {
  const btn = document.getElementById('copy-email-btn');
  if (!btn) return;

  // E-mail montado em runtime — nunca no HTML estático
  const parts = ['gabrielaugustonc98', '@', 'gmail.com'];
  const email = parts.join('');

  btn.addEventListener('click', async () => {
    const originalText = btn.querySelector('[data-copy-label]')?.textContent;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        // Fallback para ambientes sem Clipboard API (ex.: HTTP)
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }

      showCopiedFeedback(btn, originalText);
    } catch (err) {
      console.warn('Clipboard copy failed:', err);
    }
  });
}

function showCopiedFeedback(btn, originalText) {
  const label = btn.querySelector('[data-copy-label]');
  if (!label) return;

  // "Copiado!" / "Copied!" — detecta o idioma atual em vez de string fixa
  const copiedText = getCurrentLang() === 'en' ? 'Copied!' : 'Copiado!';

  label.textContent = copiedText;
  btn.disabled = true;

  setTimeout(() => {
    label.textContent = originalText;
    btn.disabled = false;
  }, 2000);
}

// Inicia ao carregar o DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
