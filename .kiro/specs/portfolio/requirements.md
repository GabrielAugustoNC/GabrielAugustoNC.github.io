# Requirements — Portfólio Gabriel Augusto Nunes Carneiro

## R1 — Plataforma e stack

- R1.1 Site 100% estático: HTML + CSS + JavaScript puro (ES modules), sem framework e sem bundler obrigatório.
- R1.2 Zero dependências em runtime (sem React, Vue, Angular, bibliotecas de animação etc.).
- R1.3 Funcionar corretamente sem JavaScript carregado (conteúdo inicial já no HTML em PT-BR).

## R2 — Desempenho

- R2.1 Lighthouse ≥ 95 em Performance, Acessibilidade, Boas práticas e SEO (mobile).
- R2.2 HTML + CSS + JS somados < 100 KB comprimidos (sem fontes e imagens).
- R2.3 Foto do hero em `.webp`, < 60 KB.
- R2.4 Fontes: pilha de sistema ou uma fonte variável auto-hospedada com subset e `font-display: swap`. Sem Google Fonts remoto.
- R2.5 CLS ≈ 0, sem layout shift.

## R3 — Acessibilidade

- R3.1 HTML semântico (`<header>`, `<main>`, `<nav>`, `<section>`, `<footer>`, `<article>`).
- R3.2 Atributo `lang` atualizado ao trocar idioma.
- R3.3 Link "pular para o conteúdo" como primeiro elemento focável.
- R3.4 Contraste WCAG AA em todos os textos (tema claro e escuro).
- R3.5 Foco visível em todos os elementos interativos.
- R3.6 Navegação completa por teclado.
- R3.7 `prefers-reduced-motion`: desligar ou reduzir todas as animações.
- R3.8 `prefers-color-scheme`: tema claro/escuro aplicado automaticamente, com botão para alternar manualmente.

## R4 — Internacionalização

- R4.1 Conteúdo em `content/pt.json` e `content/en.json`, separado do HTML.
- R4.2 Idioma inicial detectado por `navigator.language`, com fallback PT-BR.
- R4.3 Seletor PT | EN visível na barra de navegação.
- R4.4 Escolha de idioma salva em `localStorage` (dentro de `try/catch`).
- R4.5 Escolha de tema salva em `localStorage` (dentro de `try/catch`).

## R5 — SEO e compartilhamento

- R5.1 `<title>` e `<meta name="description">` únicos e descritivos.
- R5.2 Open Graph (og:title, og:description, og:image, og:url) e Twitter Card.
- R5.3 Favicon em SVG ou emoji.
- R5.4 `sitemap.xml` e `robots.txt` com `Allow: /`.
- R5.5 URL canônica via `<link rel="canonical">`.

## R6 — Privacidade e segurança

- R6.1 E-mail montado por JavaScript (não exposto em texto puro no HTML).
- R6.2 Sem rastreadores de terceiros, sem cookies.
- R6.3 Sem chaves, tokens ou credenciais no repositório.
- R6.4 Nenhum detalhe interno do Notus (código, queries, telas, nomes de clientes/colegas, dados de pacientes).
- R6.5 Nenhum dado inventado; placeholders `[PREENCHER]` onde faltar informação.

## R7 — Conteúdo

- R7.1 Single-page application com oito seções na ordem definida: Hero, Sobre, Destaques, Experiência, Tecnologias, Projetos, Formação, Contato.
- R7.2 Textos da Unimed usados exatamente como fornecidos na seção 6.5 do briefing.
- R7.3 Chips de tecnologias agrupados: Backend, Frontend, Dados, Mensageria e Arquitetura, DevOps e Processo, Outros.
- R7.4 Chips principais visualmente destacados: .NET/C#, Angular, Oracle, Dapper, RabbitMQ, Redis.
- R7.5 Card do projeto Finanças App com link para `https://github.com/GabrielAugustoNC/personal-financial-app`.
- R7.6 Linha do tempo da experiência da mais recente para a mais antiga; Unimed e Festval expandidas por padrão, demais recolhidas.
- R7.7 Números de destaque: ~10 anos, ~20 devs, ~70% redução de tempo, 5+ anos como Tech Lead.
- R7.8 Foto do hero fornecida pelo Gabriel (fundo preto, formato `.webp`, < 60 KB).

## R8 — Animações e UX

- R8.1 Hero: fade + leve translateY no nome e cargo ao carregar.
- R8.2 Scroll reveal: fade + translateY pequeno via `IntersectionObserver`, uma vez, escalonado entre itens.
- R8.3 Navegação fixa com item ativo destacado conforme seção visível (`IntersectionObserver`).
- R8.4 Scroll suave e menu hamburger no mobile.
- R8.5 Contadores nos números de destaque ao entrar na tela.
- R8.6 Linha do tempo com linha vertical animada conforme scroll; cards expansíveis (`<details>` estilizado).
- R8.7 Microinterações: hover e foco com transição 150–250 ms em botões, cards e chips.
- R8.8 Animar somente `transform` e `opacity`; sem bibliotecas de animação.
- R8.9 Duração padrão 300–500 ms com easing suave (`cubic-bezier` ou `ease-out`).
- R8.10 Sem parallax pesado, cursor customizado, tela de loading ou scroll hijacking.

## R9 — Responsividade

- R9.1 Layout mobile-first, validado em 360 px, 768 px e 1280 px.
- R9.2 Menu hamburger em mobile, barra horizontal em desktop.

## R10 — Entregáveis

- R10.1 Projeto completo com estrutura de pastas clara e comentários curtos.
- R10.2 `README.md`: como rodar localmente, como editar conteúdo (JSON), como trocar cores e fontes, lista de pendências `[PREENCHER]`, aviso de NDA/política da Unimed e resumo do Lighthouse.
- R10.3 `HOSTING.md` em português: comparativo GitHub Pages / Cloudflare Pages / Netlify / Vercel, recomendação com justificativa, passo a passo do deploy, domínio próprio (opcional), checklist pós-deploy, alternativa sem mencionar o Notus.
