const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

// Carrega .env.local prioritariamente se existir, senão .env
const envLocalPath = path.join(__dirname, '.env.local');
const envPath = path.join(__dirname, '.env');

if (fs.existsSync(envLocalPath)) {
  require('dotenv').config({ path: envLocalPath });
} else {
  require('dotenv').config({ path: envPath });
}

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Handlers das rotas
const projectsHandler = require('./api/v1/projects');
const healthHandler = require('./api/v1/health');

// Rota raiz informativa
app.get('/', (req, res) => {
  res.json({
    name: 'API Elder Silva',
    version: '1.0.0',
    description: 'API e gerenciador seguro de tokens e integrações',
    endpoints: {
      health: '/v1/health',
      projects: '/v1/projects'
    }
  });
});

// Rotas V1
app.all('/v1/health', healthHandler);
app.all('/api/v1/health', healthHandler);

app.all('/v1/projects', projectsHandler);
app.all('/api/v1/projects', projectsHandler);

app.listen(PORT, () => {
  console.log(`\n==============================================`);
  console.log(`🚀 API Elder Silva rodando em: http://localhost:${PORT}`);
  console.log(`📌 Health check:   http://localhost:${PORT}/v1/health`);
  console.log(`📁 Projetos GitHub: http://localhost:${PORT}/v1/projects`);
  console.log(`🔑 GitHub Token:   ${process.env.GITHUB_TOKEN ? '✅ Configurado' : '❌ Não encontrado (.env.local)'}`);
  console.log(`==============================================\n`);
});
