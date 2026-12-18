# Portfólio — Gabriel Augusto Nunes Carneiro

Site estático bilíngue (PT-BR / EN), HTML + CSS + JavaScript puro, sem framework e sem bundler.

---

## ⚠️ Aviso importante antes de publicar

Este site menciona a **Unimed** e o projeto **Notus** em nível descritivo (cargo, stack, resultados em alto nível).  
**Antes de publicar**, verifique:

- Seu contrato de trabalho e cláusulas de confidencialidade.
- Eventual NDA assinado.
- Políticas internas de comunicação e mídias sociais da Unimed.

Citar o nome do empregador e resultados em alto nível costuma ser aceito, mas essa decisão é exclusivamente sua.  
Em caso de dúvida, prefira a versão genérica descrita no `HOSTING.md` (seção 6).

---

## Como rodar localmente

O site usa ES modules (`type="module"`), então precisa de um servidor HTTP — não abre direto com `file://`.

**Opção 1 — Node.js (sem instalar nada extra):**
```bash
npx serve .
```
Acesse `http://localhost:3000`.

**Opção 2 — VS Code:**  
Instale a extensão **Live Server** (Ritwick Dey), clique com o botão direito em `index.html` → *Open with Live Server*.

**Opção 3 — Python:**
```bash
python -m http.server 3000
```

---

## Como editar o conteúdo

Todo o texto do site está em dois arquivos JSON — edite-os sem mexer no HTML:

| Arquivo           | Idioma    |
|-------------------|-----------|
| `content/pt.json` | Português |
| `content/en.json` | Inglês    |

Estrutura dos campos principais:

```
hero          → nome, cargo, tagline, labels dos botões
about.summary → parágrafo de resumo
about.stats   → os 4 números de destaque (value, prefix, suffix, label)
highlights    → 3 cards (title, description, metric)
experience    → lista de empregos (company, role, period, bullets[])
tech.groups   → chips de tecnologias agrupados
projects      → cards de projetos (name, stack, description, url, cta)
education     → formação e conquistas
contact       → textos da seção de contato
```

---

## Como trocar as cores

As variáveis de cor ficam no início de `assets/css/style.css`:

```css
:root {
  --color-accent: #2563eb;       /* cor de destaque (claro) */
  --color-accent-hover: #1d4ed8; /* hover da cor de destaque */
  ...
}

[data-theme="dark"] {
  --color-accent: #60a5fa;       /* cor de destaque (escuro) */
  ...
}
```

Troque apenas `--color-accent` e `--color-accent-hover` em ambos os blocos para mudar a cor principal do site inteiro.

---

## Como trocar a fonte

O site usa a **pilha de fontes do sistema** — sem carregamento externo, zero layout shift.  
Para usar uma fonte customizada, edite a propriedade `font-family` em `body` no `style.css` e adicione o arquivo da fonte em `assets/fonts/`.  
Use `font-display: swap` e faça subset para manter o tamanho pequeno.

---

## Foto de perfil

A foto está em `assets/images/gabriel.jpg` (20 KB, já dentro do limite).  
Para converter para `.webp` e reduzir ainda mais:

```bash
# Com cwebp (instalar via https://developers.google.com/speed/webp)
cwebp -q 80 assets/images/gabriel.jpg -o assets/images/gabriel.webp

# Com sharp via npx
npx sharp-cli --input assets/images/gabriel.jpg --output assets/images/gabriel.webp --format webp --quality 80
```

Após converter, atualize o `src` da `<img>` no `index.html` para `gabriel.webp`.

---

## Pendências — itens `[PREENCHER]`

| Local               | O que preencher                                              |
|---------------------|--------------------------------------------------------------|
| `index.html`        | `<link rel="canonical">` — URL real do site publicado        |
| `index.html`        | `og:url` — URL real do site publicado                        |
| `robots.txt`        | URL do `sitemap.xml` com domínio real                        |
| `sitemap.xml`       | `<loc>` com URL real do site publicado                       |
| Após deploy         | Enviar `sitemap.xml` ao Google Search Console                |

---

## Resultados do Lighthouse

> **Preencher após o primeiro deploy em produção.**

| Métrica       | Score |
|---------------|-------|
| Performance   | —     |
| Acessibilidade| —     |
| Boas práticas | —     |
| SEO           | —     |

Rode via: `npx lighthouse https://seusite.com --view` ou pela aba **Lighthouse** no Chrome DevTools.

---

## Estrutura de pastas

```
portifolio-app/
├── index.html          # página principal
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── css/style.css   # todos os estilos + tokens de cor
│   ├── js/
│   │   ├── main.js     # bootstrap (tema → i18n → nav → animações)
│   │   ├── theme.js    # alternância claro/escuro
│   │   ├── i18n.js     # troca de idioma, constrói DOM dinâmico
│   │   ├── animations.js # scroll reveal, contadores, timeline
│   │   └── nav.js      # nav ativa, hamburger, acessibilidade
│   └── images/
│       └── gabriel.jpg # foto de perfil
├── content/
│   ├── pt.json         # todo o texto em português
│   └── en.json         # todo o texto em inglês
├── README.md
└── HOSTING.md
```
