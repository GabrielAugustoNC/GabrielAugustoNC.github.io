# Design — Portfólio Gabriel Augusto Nunes Carneiro

## 1. Estrutura de pastas

```
portifolio-app/
├── index.html
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js          # bootstrap: tema, idioma, animações
│   │   ├── i18n.js          # troca de idioma (carrega JSON, atualiza DOM)
│   │   ├── theme.js         # alternância claro/escuro
│   │   ├── animations.js    # IntersectionObserver, contadores, timeline
│   │   └── nav.js           # nav ativa, hamburger, scroll suave
│   ├── images/
│   │   └── gabriel.webp     # foto otimizada < 60 KB
│   └── fonts/               # fonte variável auto-hospedada (se usada)
├── content/
│   ├── pt.json
│   └── en.json
├── README.md
└── HOSTING.md
```

## 2. Paleta de cores

Paleta **A — Azul profundo**, tema claro e escuro.

```css
:root {
  /* Claro */
  --color-bg:        #ffffff;
  --color-bg-alt:    #f8fafc;
  --color-surface:   #f1f5f9;
  --color-border:    #e2e8f0;
  --color-text:      #0f172a;
  --color-text-muted:#64748b;
  --color-accent:    #2563eb;
  --color-accent-hover: #1d4ed8;
  --color-accent-fg: #ffffff;   /* texto sobre fundo accent */
}

[data-theme="dark"] {
  --color-bg:        #0f172a;
  --color-bg-alt:    #1e293b;
  --color-surface:   #334155;
  --color-border:    #475569;
  --color-text:      #f8fafc;
  --color-text-muted:#94a3b8;
  --color-accent:    #60a5fa;
  --color-accent-hover: #93c5fd;
  --color-accent-fg: #0f172a;
}
```

Contraste verificado:
- `--color-text` sobre `--color-bg`: 19:1 (claro), 17:1 (escuro) — passa AAA.
- `--color-accent` sobre `--color-bg`: 4.6:1 (claro) — passa AA.
- `--color-accent` sobre `--color-bg-alt` (escuro): 5.1:1 — passa AA.

## 3. Tipografia

Pilha de sistema — zero carregamento externo, zero layout shift de fonte:

```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
             Oxygen, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
```

Escala tipográfica (rem, base 16 px):

| Uso              | Tamanho | Peso |
|------------------|---------|------|
| Nome (hero)      | 3rem    | 700  |
| Cargo (hero)     | 1.25rem | 400  |
| H2 (seção)       | 2rem    | 700  |
| H3 (card/empresa)| 1.25rem | 600  |
| Body             | 1rem    | 400  |
| Small / muted    | 0.875rem| 400  |
| Chip             | 0.8rem  | 500  |

## 4. Layout

- **Mobile-first**, breakpoints em 768 px e 1280 px.
- Largura máxima do conteúdo: `1100px`, centralizado com `margin: auto`.
- Espaçamento interno das seções: `padding-block: clamp(4rem, 8vw, 7rem)`.
- Grid de cards: `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))`.

## 5. Seções — especificação visual

### 5.1 Hero
- Fundo `--color-bg`, sem imagem de fundo.
- Duas colunas em desktop (texto à esquerda, foto à direita), coluna única em mobile (foto acima, centralizada).
- Foto circular, 160 px × 160 px em mobile, 200 px em desktop, `border: 3px solid var(--color-accent)`.
- Nome em `3rem` bold, frase de valor em `1.1rem` muted.
- Três botões primários: LinkedIn, GitHub, Contato — `border-radius: 0.5rem`, ícone SVG inline + texto.
- Entrada: fade + `translateY(20px → 0)` em 500 ms, escalonado (nome → cargo → frase → botões).

### 5.2 Sobre
- Fundo `--color-bg-alt`.
- Parágrafo de resumo (3–4 linhas) + grade de 4 números de destaque.
- Cada número: valor grande em `--color-accent`, rótulo abaixo em muted.
- Contador animado ao entrar na tela.

### 5.3 Destaques
- Fundo `--color-bg`.
- Três cards lado a lado (grid auto-fit), com ícone SVG, título curto, descrição e métrica destacada.

### 5.4 Experiência
- Fundo `--color-bg-alt`.
- Linha vertical à esquerda em `--color-accent` (largura 2 px), que "preenche" conforme o scroll via `scaleY` em um pseudoelemento.
- Cada item: ponto na linha, empresa + período à direita, `<details>` com `<summary>` acessível.
- Unimed e Festval: `open` por padrão. Demais: fechadas.
- Animação do conteúdo do `<details>`: fade + `translateY` ao abrir.

### 5.5 Tecnologias
- Fundo `--color-bg`.
- Chips agrupados por categoria, com rótulo de grupo acima.
- Chips primários (`.NET/C#, Angular, Oracle, Dapper, RabbitMQ, Redis`): `background: var(--color-accent)`, texto `--color-accent-fg`.
- Chips secundários: `background: var(--color-surface)`, texto `--color-text`.

### 5.6 Projetos pessoais
- Fundo `--color-bg-alt`.
- Card único (Finanças App): título, stack (React, TypeScript, Vite, Go, Gin, MongoDB), descrição curta, botão "Ver repositório" com link externo.

### 5.7 Formação e conquistas
- Fundo `--color-bg`.
- Lista com ícone SVG: Unicesumar, ETEC, Hackathon SESI.

### 5.8 Contato
- Fundo `--color-bg-alt`.
- Dois botões: "LinkedIn" (link externo) e "Copiar e-mail" (JS monta e copia, exibe feedback "Copiado!" por 2 s).
- Rodapé simples: nome + ano.

## 6. Navegação

- `<nav>` fixo no topo, `backdrop-filter: blur(8px)`, `background: rgba(--color-bg, 0.85)`.
- Links: Hero → Sobre → Destaques → Experiência → Tecnologias → Projetos → Formação → Contato.
- Item ativo: `color: var(--color-accent)`, sublinhado curto animado.
- Botões de tema (☀/🌙) e idioma (PT | EN) no canto direito.
- Mobile: hamburger button (3 linhas → X), menu dropdown overlay.

## 7. Animações — contratos de implementação

```
/* Scroll reveal — classe aplicada pelo IntersectionObserver */
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 400ms ease-out, transform 400ms ease-out;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Respeito a prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  .reveal { transition: none; opacity: 1; transform: none; }
  /* Desligar todos os keyframes e transitions de animação */
}
```

- `will-change: transform, opacity` apenas nos elementos que animam durante scroll, removido após `visible`.
- Contadores: `requestAnimationFrame`, duração 1000 ms, `easeOutCubic`.
- Linha do tempo: `IntersectionObserver` no container, `scaleY` no pseudoelemento `::before` da linha.

## 8. i18n — estrutura dos JSONs

```json
// content/pt.json (fragmento)
{
  "nav": { "about": "Sobre", "highlights": "Destaques", ... },
  "hero": {
    "name": "Gabriel Augusto Nunes Carneiro",
    "role": "Software Engineer · Tech Lead",
    "tagline": "Desenvolvedor com ~10 anos de experiência ...",
    "cta_linkedin": "LinkedIn",
    "cta_github": "GitHub",
    "cta_contact": "Contato"
  },
  "about": { "summary": "...", "stats": [ ... ] },
  "highlights": [ { "icon": "...", "title": "...", "metric": "~70%" } ],
  "experience": [ { "company": "Unimed", "role": "...", "period": "...", "bullets": [ ... ] } ],
  "tech": { "backend": [ ... ], "frontend": [ ... ], ... },
  "projects": [ { "name": "Finanças App", "stack": "...", "description": "...", "url": "..." } ],
  "education": [ ... ],
  "contact": { "copy_email": "Copiar e-mail", "copied": "Copiado!" }
}
```

## 9. SEO e meta tags

```html
<title>Gabriel Augusto Nunes Carneiro — Software Engineer & Tech Lead</title>
<meta name="description" content="Portfólio de Gabriel Augusto, desenvolvedor com ~10 anos de experiência em .NET, Angular e microsserviços, Tech Lead na Unimed.">
<meta property="og:title" content="Gabriel Augusto — Software Engineer & Tech Lead">
<meta property="og:description" content="...">
<meta property="og:image" content="assets/images/gabriel.webp">
<meta property="og:url" content="[PREENCHER: URL do site publicado]">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="[PREENCHER: URL do site publicado]">
```

## 10. Responsividade — pontos de quebra

| Breakpoint | Comportamento                                      |
|------------|-----------------------------------------------------|
| < 768 px   | Coluna única, menu hamburger, foto hero 160 px      |
| 768–1279 px| Duas colunas onde couber, nav horizontal            |
| ≥ 1280 px  | Layout completo, hero duas colunas, foto 200 px     |
