// ==========================================
// SUBSTITUA no seu index.html
//
// 1. Remova do objeto CONFIG a linha:
//      githubToken: 'github_pat_...'
//
// 2. Adicione:
const CONFIG_API = {
    apiUrl: 'https://api.elder-silva.me/v1/projects',
    baseUrl: 'https://testes.elder-silva.me/',
    passcode: '1234',
    sessionKey: 'lab_elder_auth_token_v1'
};

// 3. Substitua a função loadProjects() inteira por esta versão,
//    que chama sua API em vez da API do GitHub diretamente:

async function loadProjects() {
    try {
        const response = await fetch(CONFIG_API.apiUrl);

        if (!response.ok) {
            const err = await response.json().catch(() => ({}));
            throw new Error(err.error || `Erro ao consultar API (${response.status})`);
        }

        allProjects = await response.json();

        dom.statTotal.textContent = allProjects.length;
        renderProjects(allProjects);

    } catch (error) {
        console.error('Erro ao listar projetos:', error);
        showError(error.message);
    }
}

// Nada mais no fluxo muda — createProjectCard, renderProjects, etc.
// continuam usando CONFIG_API.baseUrl no lugar de CONFIG.baseUrl.
