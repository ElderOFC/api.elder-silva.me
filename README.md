# API - Elder Silva (`api.elder-silva.me`)

API back-end segura para gerenciar tokens, chaves secretas e atuar como proxy entre aplicações front-end e APIs externas (GitHub, etc.).

---

## 🔒 Por que usar esta API?

Tokens e chaves secretas (`GITHUB_TOKEN`, `GEMINI_API_KEY`, etc.) **nunca** devem estar no código HTML/JavaScript do cliente:
- O GitHub e outros provedores possuem scanners automáticos que revogam imediatamente qualquer chave exposta publicamente.
- Qualquer usuário consegue ver tokens inspecionando o código no navegador.

**Solução:**
```
Navegador (testes.elder-silva.me)
       │
       ▼  (sem expor nenhum token)
Sua API (api.elder-silva.me) ───[ .env / Vercel ]───► GitHub API / Outras APIs
```

---

## 📁 Estrutura do Projeto

```
api.elder-silva.me/
├── .env.example          # Modelo das variáveis necessárias
├── .env.local            # Suas chaves secretas (IGNORADO PELO GIT)
├── .gitignore            # Garante que arquivos sensíveis não vão pro Git
├── package.json          # Dependências e scripts de execução
├── server.js             # Servidor Express para rodar localmente
├── vercel.json           # Configuração de rotas e Serverless da Vercel
└── api/
    └── v1/
        ├── health.js     # Health check e status dos serviços configurados
        └── projects.js   # Endpoint que lista subprojetos do repositório testes
```

---

## 🚀 Como Rodar Localmente

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Crie seu arquivo de variáveis locais:**
   - Duplique `.env.example` e renomeie para `.env.local`
   - Preencha com o seu token do GitHub:
     ```env
     GITHUB_USER=ElderOFC
     GITHUB_REPO=testes
     GITHUB_TOKEN=seu_novo_token_aqui
     ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Acesse no navegador:**
   - Status da API: `http://localhost:3000/v1/health`
   - Lista de Projetos: `http://localhost:3000/v1/projects`

---

## 🌐 Endpoints Disponíveis

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| `GET` | `/v1/health` | Verifica status da API e serviços configurados |
| `GET` | `/v1/projects` | Lista pastas/subprojetos do repositório GitHub com cache de 5min |

---

## ☁️ Como Fazer o Deploy na Vercel

1. **Suba este projeto para um repositório no seu GitHub** (ex: `ElderOFC/api-elder-silva`).
2. Acesse [vercel.com](https://vercel.com) e importe o repositório.
3. Em **Environment Variables**, adicione:
   - `GITHUB_TOKEN` = (seu novo token do GitHub)
   - `GITHUB_USER` = `ElderOFC` (opcional, padrão)
   - `GITHUB_REPO` = `testes` (opcional, padrão)
4. Clique em **Deploy**.
5. Em **Project Settings > Domains**, configure o domínio `api.elder-silva.me`.

---

## ➕ Como Adicionar Novos Tokens e Rotas no Futuro

Para adicionar novas integrações (ex: Google Gemini, Discord, OpenAI):

1. **Adicione a chave no `.env.local` e na Vercel:**
   ```env
   GEMINI_API_KEY=sua_chave_aqui
   ```

2. **Crie o arquivo do endpoint em `api/v1/gemini.js`:**
   ```javascript
   module.exports = async (req, res) => {
     const apiKey = process.env.GEMINI_API_KEY;
     // Sua lógica aqui...
     res.json({ result: "ok" });
   };
   ```

3. **Registre a rota no `server.js` (para uso local):**
   ```javascript
   const geminiHandler = require('./api/v1/gemini');
   app.all('/v1/gemini', geminiHandler);
   ```
