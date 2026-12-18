# Hospedagem gratuita para site estático — Guia prático

> Escrito para um desenvolvedor sênior que ainda não usou essas plataformas para site estático.  
> Fontes consultadas em julho de 2025: documentações oficiais de GitHub Pages, Cloudflare Pages, Netlify e Vercel.

---

## 1. Comparativo

### GitHub Pages

| Item | Detalhe |
|------|---------|
| **Como funciona** | Serve o conteúdo de um branch ou pasta `/docs` de um repositório GitHub. Sem build obrigatório para sites estáticos. |
| **HTTPS** | Automático, via Let's Encrypt. |
| **Prévia de branches** | Não tem prévia por branch nativamente (só o branch publicado fica live). |
| **Plano gratuito** | Repositório público: ilimitado. Repositório privado: disponível, mas páginas ficam públicas. 1 GB de espaço; 100 GB/mês de banda; sem limite de requisições documentado. |
| **URL padrão** | `https://GabrielAugustoNC.github.io` (repositório `GabrielAugustoNC.github.io`) |
| **Domínio próprio** | Suportado: adiciona um arquivo `CNAME` no repositório e aponta o DNS. HTTPS funciona com domínio próprio. |
| **Ponto de atenção** | Não suporta server-side rendering. Perfeito para sites 100% estáticos. Build com GitHub Actions é opcional mas recomendado para controle. |

**Fonte:** https://docs.github.com/en/pages (jul/2025)

---

### Cloudflare Pages

| Item | Detalhe |
|------|---------|
| **Como funciona** | Conecta ao GitHub/GitLab; build automático a cada push. CDN global da Cloudflare. |
| **HTTPS** | Automático. |
| **Prévia de branches** | Sim: cada branch e cada PR recebe uma URL de prévia. |
| **Plano gratuito** | 500 builds/mês; 1 build simultâneo; 100.000 arquivos/projeto, sem limite de banda documentado; 100 domínios customizados/projeto. |
| **URL padrão** | `https://seu-projeto.pages.dev` |
| **Domínio próprio** | Suportado, incluindo subdomínios. HTTPS automático. Mais simples se você já usa a Cloudflare como DNS. |
| **Ponto de atenção** | 500 builds/mês é bem mais do que o suficiente para portfólio. CDN é dos mais rápidos disponíveis. |

**Fonte:** https://developers.cloudflare.com/pages/platform/limits/ (jul/2025)

---

### Netlify

| Item | Detalhe |
|------|---------|
| **Como funciona** | Conecta ao GitHub/GitLab/Bitbucket ou deploy via arrasto de pasta. Build automático a cada push. |
| **HTTPS** | Automático. |
| **Prévia de branches** | Sim: deploy preview para cada PR, com URL única. |
| **Plano gratuito** | 300 créditos/mês. Cada deploy de produção consome 15 créditos; banda consome 20 créditos/GB. Com 300 créditos, você tem ~20 deploys de produção **ou** ~15 GB de banda antes de pagar. Para portfólio com poucos deploys, o plano gratuito é suficiente. |
| **URL padrão** | `https://seu-projeto.netlify.app` |
| **Domínio próprio** | Suportado. HTTPS automático. |
| **Ponto de atenção** | O modelo de créditos mudou em 2024/2025 e é mais complexo que os concorrentes. Acompanhe o consumo no painel. |

**Fonte:** https://www.netlify.com/pricing/ (jul/2025)

---

### Vercel

| Item | Detalhe |
|------|---------|
| **Como funciona** | Conecta ao GitHub/GitLab/Bitbucket. Deploy automático por push. |
| **HTTPS** | Automático. |
| **Prévia de branches** | Sim: cada push/PR recebe uma URL de prévia. |
| **Plano gratuito (Hobby)** | 1 milhão de requisições CDN/mês; 100 GB de transferência/mês. Gratuito para uso pessoal, mas **proibido para uso comercial** no plano Hobby. |
| **URL padrão** | `https://seu-projeto.vercel.app` |
| **Domínio próprio** | Suportado. HTTPS automático. |
| **Ponto de atenção** | O plano Hobby é "para uso pessoal" — adequado para portfólio. Se você usar para qualquer cliente ou projeto comercial, precisa do plano Pro ($20/mês). Excelente para projetos Next.js; para site estático puro, é overkill. |

**Fonte:** https://vercel.com/pricing (jul/2025)

---

## 2. Recomendação: GitHub Pages

**Por que GitHub Pages:**

1. **Zero fricção**: o repositório já vai estar no GitHub. Publicar é ativar uma opção nas configurações do repositório — sem criar conta em outro serviço.
2. **URL limpa**: `https://GabrielAugustoNC.github.io` já é um endereço apresentável no currículo.
3. **Sem modelos de crédito**: banda e builds são ilimitados para sites simples, sem surpresas na fatura.
4. **GitHub Actions**: você tem CI/CD no mesmo lugar que o código.
5. **Documentação ampla**: a comunidade de portfólios usa GitHub Pages extensivamente; qualquer dúvida tem resposta rápida.

**Quando preferir outra plataforma:**

- **Cloudflare Pages**: se você quiser CDN mais rápido globalmente ou prévia por branch sem configuração extra. Boa segunda opção.
- **Vercel**: se o projeto evoluir para Next.js ou precisar de SSR. Para site estático puro, é desnecessário.
- **Netlify**: se você preferir deploy por arrastar uma pasta sem usar Git. O modelo de créditos tornou o plano gratuito menos previsível.

---

## 3. Passo a passo — deploy no GitHub Pages

### Pré-requisito
- Conta no GitHub (`GabrielAugustoNC` já existe).
- Git instalado na máquina.

---

### Passo 1 — Criar o repositório

> ⚠️ Este passo cria um repositório público na sua conta. Confirme antes de executar.

Acesse https://github.com/new e crie um repositório com o nome exato:

```
GabrielAugustoNC.github.io
```

- Visibilidade: **Public**
- Sem README, sem `.gitignore` por enquanto (vamos adicionar do projeto).

A URL resultante será `https://GabrielAugustoNC.github.io`.

---

### Passo 2 — Conectar o projeto local ao repositório

No terminal, dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "feat: portfólio inicial"
git branch -M main
git remote add origin https://github.com/GabrielAugustoNC/GabrielAugustoNC.github.io.git
git push -u origin main
```

---

### Passo 3 — Ativar GitHub Pages

1. Acesse o repositório no GitHub.
2. Vá em **Settings** → **Pages** (menu lateral).
3. Em **Source**, selecione **Deploy from a branch**.
4. Branch: `main`, pasta: `/ (root)`.
5. Clique **Save**.

Após ~1 minuto, o site estará em `https://GabrielAugustoNC.github.io`.

---

### Passo 4 (opcional) — Automatizar com GitHub Actions

Para que o deploy aconteça automaticamente a cada push, crie o arquivo abaixo:

> ⚠️ Este arquivo cria um workflow que roda no GitHub a cada push na `main`. Revise antes de fazer push.

```yaml
# .github/workflows/deploy.yml
name: Deploy GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Pages
        uses: actions/configure-pages@v5

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: '.'

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

Com este workflow, vá em **Settings → Pages** e mude o **Source** para **GitHub Actions**.

---

### Passo 5 — Preencher as pendências pós-deploy

Após o site estar no ar, preencha os placeholders:

1. `index.html`: substitua `[PREENCHER: URL do site publicado]` em `<link rel="canonical">` e `og:url` pela URL real.
2. `robots.txt`: substitua a URL do `sitemap.xml`.
3. `sitemap.xml`: substitua `[PREENCHER]` pela URL real.
4. Faça commit e push dessas alterações.

---

### Passo 6 — Google Search Console

Para ajudar o Google a indexar o site mais rápido:

1. Acesse https://search.google.com/search-console
2. Adicione uma propriedade → tipo **URL prefix** → cole `https://GabrielAugustoNC.github.io`.
3. Verifique a propriedade (a forma mais simples: baixe o arquivo HTML de verificação e faça commit na raiz do projeto).
4. Vá em **Sitemaps** e envie `https://GabrielAugustoNC.github.io/sitemap.xml`.

---

## 4. Domínio próprio (opcional)

A URL `https://GabrielAugustoNC.github.io` já funciona bem em um currículo.

Se quiser um domínio próprio (ex.: `gabrielaugusto.dev`):

- **Custo**: em torno de R$ 60–120/ano dependendo do registrador (Namecheap, Porkbun, Registro.br). O `.dev` exige HTTPS, que o GitHub Pages já fornece.
- **Como apontar**: no painel do registrador, crie um registro DNS do tipo `CNAME` apontando `www` para `GabrielAugustoNC.github.io`.
- **No GitHub**: em Settings → Pages, adicione o domínio em **Custom domain** e habilite **Enforce HTTPS**.
- O GitHub cuida do certificado SSL automaticamente.

---

## 5. Checklist pós-deploy

- [ ] Abrir `https://GabrielAugustoNC.github.io` e testar todos os links.
- [ ] Verificar troca PT ↔ EN.
- [ ] Verificar tema claro ↔ escuro.
- [ ] Testar botão "Copiar e-mail" (checar que o endereço certo aparece na área de transferência).
- [ ] Confirmar que o e-mail **não aparece** em `view-source:https://GabrielAugustoNC.github.io`.
- [ ] Testar Open Graph: cole a URL no https://www.linkedin.com/post-inspector/ ou https://opengraph.xyz/ para ver a prévia de compartilhamento.
- [ ] Rodar Lighthouse em produção: abra o DevTools (F12) → aba **Lighthouse** → analisar em mobile. Registrar os scores no `README.md`.
- [ ] Revisar que nenhuma informação listada na seção 2 do briefing foi publicada involuntariamente.
- [ ] Enviar o `sitemap.xml` ao Google Search Console.

---

## 6. Alternativa sem mencionar o Notus

Se você preferir não citar o Notus por precaução com a política interna da Unimed, substitua as descrições da Unimed no `content/pt.json` e `content/en.json` por uma versão genérica, por exemplo:

```json
"bullets": [
  "Tech Lead em plataforma de faturamento e auditoria de saúde, liderando time de ~20 desenvolvedores e uma consultoria terceira. Backend .NET/C#, frontend Angular, microsserviços com mensageria.",
  "Reduzi em ~70% o tempo de geração de relatórios XML ao participar da migração de sistema legado para .NET Web.",
  "Otimizei consultas e redesenhei telas, usando IA no tuning, para retorno de grandes volumes de dados em segundos.",
  "Oriento o time em design patterns, arquitetura, versionamento e conduzo code reviews.",
  "Gerencio pipelines e branches no Azure DevOps."
]
```

Nessa versão, o nome "Unimed" e "Notus" não aparecem. Você mantém os resultados e o contexto sem identificar o empregador.  
Para alternar entre as versões, basta editar os JSONs — o HTML não muda.
