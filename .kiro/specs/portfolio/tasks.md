# Tasks — Portfólio Gabriel Augusto Nunes Carneiro

Ordem de execução: cada task depende das anteriores. Nenhum código é escrito antes da aprovação deste arquivo.

---

## Task 1 — Estrutura base e configuração

- [ ] Criar estrutura de pastas conforme `design.md` §1.
- [ ] Criar `index.html` com `<!DOCTYPE html>`, `lang="pt-BR"`, meta charset, viewport, link "pular para o conteúdo", todos os meta tags de SEO (§9 do design), favicon SVG, referências ao CSS e JS.
- [ ] Criar `robots.txt` com `Allow: /` e referência ao `sitemap.xml`.
- [ ] Criar `sitemap.xml` com URL placeholder `[PREENCHER]`.
- [ ] Criar `assets/css/style.css` com variáveis CSS (paleta claro/escuro), reset mínimo, tipografia, utilitários `.reveal`, `prefers-reduced-motion` e `prefers-color-scheme`.

**Critério de aceite:** página abre no navegador sem erros de console; CSS carrega; meta tags presentes no `<head>`.

---

## Task 2 — Conteúdo JSON (PT e EN)

- [ ] Criar `content/pt.json` com todo o conteúdo em português das seções: nav, hero, sobre, destaques, experiência (6 empresas), tecnologias (6 grupos), projetos, formação, contato.
- [ ] Criar `content/en.json` com o mesmo conteúdo em inglês.
- [ ] Nenhum dado inventado; placeholders `[PREENCHER]` onde indicado no briefing.

**Critério de aceite:** ambos os arquivos são JSON válido (`JSON.parse` sem erro); todo texto do site está nos JSONs, não hardcoded no HTML.

---

## Task 3 — Módulo de tema (`theme.js`)

- [ ] Detectar `prefers-color-scheme` na inicialização.
- [ ] Ler preferência salva em `localStorage` (dentro de `try/catch`), com precedência sobre a detecção.
- [ ] Aplicar `data-theme="dark"` ou `data-theme="light"` no `<html>`.
- [ ] Botão de alternância com ícone ☀/🌙, `aria-label` atualizado, transição suave.
- [ ] Salvar escolha em `localStorage`.

**Critério de aceite:** tema persiste após reload; botão alterna corretamente; `aria-label` reflete o estado atual.

---

## Task 4 — Módulo de i18n (`i18n.js`)

- [ ] Detectar idioma por `navigator.language` (fallback `pt`).
- [ ] Ler preferência salva em `localStorage` (dentro de `try/catch`), com precedência.
- [ ] Carregar o JSON correspondente via `fetch` ou import dinâmico.
- [ ] Atualizar todos os elementos com `data-i18n="chave"` e `data-i18n-attr` (para `aria-label`, `placeholder` etc.).
- [ ] Atualizar `document.documentElement.lang`.
- [ ] Seletor PT | EN na nav com estado ativo destacado.
- [ ] Salvar escolha em `localStorage`.

**Critério de aceite:** troca PT↔EN atualiza todos os textos sem reload; `lang` do `<html>` muda; escolha persiste.

---

## Task 5 — Navegação (`nav.js`)

- [ ] `<nav>` fixo, com `backdrop-filter: blur(8px)`.
- [ ] `IntersectionObserver` para destacar o link ativo conforme a seção visível.
- [ ] Scroll suave via CSS (`scroll-behavior: smooth`) e ajuste de offset para a nav fixa.
- [ ] Hamburger button em mobile: abre/fecha menu overlay, `aria-expanded` atualizado, foco preso no menu aberto, fecha ao pressionar Escape.

**Critério de aceite:** link ativo muda ao scrollar; menu mobile abre/fecha; Escape fecha o menu; foco não escapa do menu aberto.

---

## Task 6 — Seção Hero

- [ ] HTML semântico com `<header>` + duas colunas (texto + foto).
- [ ] Foto `gabriel.webp` com `width`, `height`, `alt` e `loading="eager"`.
- [ ] Botões LinkedIn, GitHub, Contato com ícones SVG inline e `rel="noopener noreferrer"` nos links externos.
- [ ] Animação de entrada: fade + `translateY` escalonado (nome → cargo → frase → botões), desativada em `prefers-reduced-motion`.

**Critério de aceite:** foto < 60 KB, `alt` descritivo; animação não bloqueia leitura; botões acessíveis por teclado.

---

## Task 7 — Seção Sobre

- [ ] Resumo bilíngue (via JSON).
- [ ] Grade de 4 números de destaque: ~10 anos, ~20 devs, ~70%, 5+ anos.
- [ ] Contador animado ao entrar na tela via `IntersectionObserver`, desativado em `prefers-reduced-motion`.

**Critério de aceite:** contadores disparam uma vez ao entrar na viewport; não reanimam ao rolar de volta.

---

## Task 8 — Seção Destaques

- [ ] Três cards com ícone SVG, título, descrição e métrica destacada.
- [ ] Scroll reveal escalonado.
- [ ] Texto exatamente como no briefing §6.4 (PT e EN).

**Critério de aceite:** sem dados inventados; cards responsivos em 360/768/1280 px.

---

## Task 9 — Seção Experiência (linha do tempo)

- [ ] Linha vertical com `::before` pseudoelemento, animada por `scaleY` via `IntersectionObserver`.
- [ ] Seis itens da mais recente para a mais antiga.
- [ ] Cada item usa `<details>` + `<summary>` acessível com cargo e período no summary.
- [ ] Unimed e Festval: `open` por padrão. Demais: fechadas.
- [ ] Animação de abertura do `<details>`: fade + `translateY`, via CSS e atributo `open`.
- [ ] Texto exatamente como no briefing §6.5 (PT e EN).

**Critério de aceite:** `<details>` abre/fecha por teclado e clique; conteúdo correto sem dados inventados; linha anima corretamente.

---

## Task 10 — Seção Tecnologias

- [ ] Seis grupos de chips: Backend, Frontend, Dados, Mensageria e Arquitetura, DevOps e Processo, Outros.
- [ ] Chips primários (`.NET/C#, Angular, Oracle, Dapper, RabbitMQ, Redis`) com cor de destaque.
- [ ] Microinteração de hover/foco em 150–250 ms.
- [ ] Scroll reveal escalonado por grupo.

**Critério de aceite:** distinção visual clara entre chips primários e secundários; hover funciona em teclado (`:focus-visible`).

---

## Task 11 — Seção Projetos pessoais

- [ ] Card único: Finanças App (React, TypeScript, Vite, Go, Gin, MongoDB).
- [ ] Botão "Ver repositório" com link `https://github.com/GabrielAugustoNC/personal-financial-app`, `rel="noopener noreferrer"`, ícone GitHub.
- [ ] Scroll reveal.

**Critério de aceite:** link correto e funcional; `rel` presente.

---

## Task 12 — Seção Formação e conquistas

- [ ] Três itens: Unicesumar, ETEC, Hackathon SESI (2º lugar).
- [ ] Ícones SVG inline para cada tipo (graduação, técnico, troféu).
- [ ] Scroll reveal.

**Critério de aceite:** datas e nomes corretos conforme briefing §6.8.

---

## Task 13 — Seção Contato e rodapé

- [ ] Botão "Copiar e-mail": JavaScript monta o endereço em runtime (nunca exposto no HTML), copia via `navigator.clipboard.writeText`, exibe feedback "Copiado!" por 2 s, com fallback para `document.execCommand` em navegadores sem Clipboard API.
- [ ] Botão LinkedIn com link externo.
- [ ] Rodapé: nome + ano via JS (`new Date().getFullYear()`).

**Critério de aceite:** e-mail não aparece no HTML estático (`view-source`); feedback "Copiado!" visível; fallback funciona sem HTTPS.

---

## Task 14 — Módulo de animações (`animations.js`)

- [ ] `IntersectionObserver` global para `.reveal`: adiciona `.visible` uma vez, desconecta o observer após disparar.
- [ ] Contador de números: `requestAnimationFrame`, `easeOutCubic`, duração 1000 ms.
- [ ] Linha do tempo: `scaleY` no `::before` da `.timeline` conforme scroll.
- [ ] Verificar `prefers-reduced-motion` antes de registrar qualquer observer ou contador.
- [ ] `will-change` aplicado antes da animação e removido após.

**Critério de aceite:** sem animações em `prefers-reduced-motion: reduce`; sem animações em `transform` ou `opacity` que não usem GPU compositing.

---

## Task 15 — Otimização da foto

- [ ] Converter a foto fornecida para `.webp`, resolução máxima 400 × 400 px, qualidade ajustada para ficar < 60 KB.
- [ ] Adicionar `width="200" height="200"` no `<img>` para evitar CLS.
- [ ] `alt="Foto de Gabriel Augusto Nunes Carneiro"`.

**Critério de aceite:** arquivo < 60 KB; CLS ≈ 0 na seção hero.

---

## Task 16 — README.md

- [ ] Como rodar localmente (servidor estático simples, ex.: `npx serve .` ou extensão Live Server).
- [ ] Como editar conteúdo: editar `content/pt.json` e `content/en.json`.
- [ ] Como trocar cores: variáveis CSS em `assets/css/style.css`.
- [ ] Como trocar fontes: pilha de sistema no CSS.
- [ ] Lista de pendências `[PREENCHER]`: URL do site publicado (sitemap, canonical, og:url), confirmação de repositório público do Finanças App.
- [ ] **Aviso NDA/Unimed**: conferir contrato, NDA e políticas de comunicação antes de publicar.
- [ ] Espaço reservado para resumo do Lighthouse (a preencher após deploy).

---

## Task 17 — HOSTING.md

- [ ] Comparativo GitHub Pages / Cloudflare Pages / Netlify / Vercel (deploy, HTTPS, preview, limites, URL, domínio, pontos de atenção). Verificar limites atuais nas documentações oficiais; citar fonte e data.
- [ ] Recomendação com justificativa (hipótese: GitHub Pages).
- [ ] Passo a passo completo do deploy da opção recomendada, com GitHub Actions ou opção nativa.
- [ ] Instrução sobre Google Search Console (envio do sitemap).
- [ ] Domínio próprio: custo, DNS, HTTPS.
- [ ] Checklist pós-deploy: links, Open Graph, Lighthouse em produção, revisão da seção 2.
- [ ] Alternativa sem mencionar o Notus.

---

## Task 18 — Revisão final e validação

- [ ] Testar em 360 px, 768 px e 1280 px.
- [ ] Verificar contraste WCAG AA (claro e escuro) com ferramenta de contraste.
- [ ] Verificar que e-mail não aparece no HTML estático.
- [ ] Verificar que nenhum dado interno do Notus foi incluído.
- [ ] Verificar que nenhum `[PREENCHER]` ficou esquecido no código (apenas nos lugares documentados).
- [ ] Medir tamanho comprimido de HTML + CSS + JS (meta: < 100 KB).
- [ ] Verificar que `prefers-reduced-motion` desativa todas as animações.
- [ ] Rodar Lighthouse e registrar scores no README.
