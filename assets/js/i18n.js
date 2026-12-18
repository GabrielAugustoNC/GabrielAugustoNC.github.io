/**
 * i18n.js — Internacionalização PT / EN
 * Carrega content/{lang}.json e atualiza todos os elementos data-i18n.
 */

let currentLang = 'pt';
let cache = {};

function getLang() {
  try {
    const stored = localStorage.getItem('lang');
    if (stored === 'pt' || stored === 'en') return stored;
  } catch { /* sem localStorage */ }

  const nav = (navigator.language || navigator.userLanguage || 'pt').toLowerCase();
  return nav.startsWith('pt') ? 'pt' : 'en';
}

function saveLang(lang) {
  try {
    localStorage.setItem('lang', lang);
  } catch { /* sem localStorage */ }
}

async function loadContent(lang) {
  if (cache[lang]) return cache[lang];
  const res  = await fetch(`content/${lang}.json`);
  const data = await res.json();
  cache[lang] = data;
  return data;
}

/** Navega num objeto por caminho "a.b.c" */
function getPath(obj, path) {
  return path.split('.').reduce((acc, key) => acc?.[key], obj);
}

/** Atualiza todos os [data-i18n] com texto e [data-i18n-attr] com atributos */
function applyTranslations(data) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = getPath(data, key);
    if (val !== undefined) el.textContent = val;
  });

  // Formato: data-i18n-attr="atributo=chave.json,atributo2=chave2.json"
  // Usa '=' como separador entre atributo e chave para evitar conflito com '.' nas chaves
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const pairs = el.getAttribute('data-i18n-attr').split(',');
    pairs.forEach(pair => {
      const idx  = pair.trim().indexOf('=');
      if (idx === -1) return;
      const attr = pair.trim().slice(0, idx).trim();
      const key  = pair.trim().slice(idx + 1).trim();
      const val  = getPath(data, key);
      if (val !== undefined) el.setAttribute(attr, val);
    });
  });
}

/** Reconstrói as seções dinâmicas a partir do JSON */
function buildDynamicSections(data) {
  buildStats(data.about?.stats);
  buildHighlights(data.highlights?.items);
  buildExperience(data.experience?.items);
  buildTech(data.tech?.groups);
  buildProjects(data.projects?.items);
  buildEducation(data.education?.items);
}

function buildStats(stats) {
  const container = document.getElementById('about-stats');
  if (!container || !stats) return;
  container.innerHTML = stats.map((s, i) => `
    <div class="stat-card reveal" data-delay="${i + 1}">
      <span class="stat-card__value"
            data-counter
            data-value="${s.value}"
            data-prefix="${s.prefix}"
            data-suffix="${s.suffix}"
      >${s.prefix}${s.value}${s.suffix}</span>
      <span class="stat-card__label">${s.label}</span>
    </div>
  `).join('');
}

function buildHighlights(items) {
  const container = document.getElementById('highlights-grid');
  if (!container || !items) return;

  const icons = {
    xml:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    db:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
    team: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  };

  container.innerHTML = items.map((item, i) => `
    <article class="highlight-card reveal" data-delay="${i + 1}">
      <div class="highlight-card__icon" aria-hidden="true">${icons[item.icon] || icons.xml}</div>
      <h3 class="highlight-card__title">${item.title}</h3>
      <p class="highlight-card__desc">${item.description}</p>
      <span class="highlight-card__metric">${item.metric}</span>
    </article>
  `).join('');
}

function buildExperience(items) {
  const container = document.getElementById('timeline');
  if (!container || !items) return;

  container.innerHTML = `<div class="timeline__progress" id="timeline-progress" aria-hidden="true"></div>` +
    items.map((item, i) => {
      const open = item.default_open ? 'open' : '';
      const bullets = item.bullets.map(b => `<li class="timeline__bullet">${b}</li>`).join('');
      return `
        <div class="timeline__item reveal" data-delay="${Math.min(i + 1, 6)}">
          <div class="timeline__dot" aria-hidden="true"></div>
          <details class="timeline__details" ${open}>
            <summary class="timeline__summary">
              <div class="timeline__summary-left">
                <span class="timeline__company">${item.company}</span>
                <span class="timeline__role">${item.role}</span>
                <span class="timeline__period">${item.period}</span>
              </div>
              <svg class="timeline__chevron" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </summary>
            <div class="timeline__body">
              <ul class="timeline__bullets">${bullets}</ul>
            </div>
          </details>
        </div>
      `;
    }).join('');
}

function buildTech(groups) {
  const container = document.getElementById('tech-groups');
  if (!container || !groups) return;

  container.innerHTML = groups.map((group, gi) => `
    <div class="tech__group reveal" data-delay="${Math.min(gi + 1, 6)}">
      <p class="tech__group-label">${group.label}</p>
      <div class="tech__chips">
        ${group.items.map(item => `
          <span class="chip ${item.primary ? 'chip--primary' : 'chip--secondary'}">${item.name}</span>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function buildProjects(items) {
  const container = document.getElementById('projects-grid');
  if (!container || !items) return;

  const projectIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;

  container.innerHTML = items.map((item, i) => `
    <article class="project-card reveal" data-delay="${i + 1}">
      <div class="project-card__icon" aria-hidden="true">${projectIcon}</div>
      <h3 class="project-card__name">${item.name}</h3>
      <p class="project-card__stack">${item.stack}</p>
      <p class="project-card__desc">${item.description}</p>
      <a href="${item.url}"
         target="_blank"
         rel="noopener noreferrer"
         class="btn btn--outline">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
        </svg>
        ${item.cta}
      </a>
    </article>
  `).join('');
}

function buildEducation(items) {
  const container = document.getElementById('education-list');
  if (!container || !items) return;

  const icons = {
    degree:    `<svg class="education-item__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    technical: `<svg class="education-item__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    award:     `<svg class="education-item__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  };

  container.innerHTML = items.map((item, i) => `
    <div class="education-item reveal" data-delay="${i + 1}">
      ${icons[item.type] || icons.degree}
      <div>
        <span class="education-item__institution">${item.institution}</span>
        <span class="education-item__course">${item.course}</span>
        <span class="education-item__period">${item.period}</span>
      </div>
    </div>
  `).join('');
}

/** Troca de idioma pública */
export async function setLang(lang) {
  currentLang = lang;
  saveLang(lang);
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

  // Atualiza botões do seletor
  document.querySelectorAll('.nav__lang-btn').forEach(btn => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  const data = await loadContent(lang);
  applyTranslations(data);
  buildDynamicSections(data);

  // Re-ativa scroll reveal nos novos elementos
  import('./animations.js').then(m => m.initReveal());
}

export async function initI18n() {
  const lang = getLang();
  await setLang(lang);

  // Clique nos botões de idioma
  document.querySelectorAll('.nav__lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.lang;
      if (target !== currentLang) setLang(target);
    });
  });
}

export function getCurrentLang() {
  return currentLang;
}
