import content from '../portfolio-content.json';

const art = (name) => import.meta.env.BASE_URL + 'art/' + name + '.webp';
const arrow = '<svg class="icon" aria-hidden="true"><use href="#icon-arrow" /></svg>';

const expertise = [
  { image: 'atlas', figure: 'Atlas', title: 'Backend', text: 'APIs e serviços Python para aplicações web e ferramentas internas.', tools: 'Python / FastAPI / Pydantic' },
  { image: 'hermes', figure: 'Hermes', title: 'Integrações', text: 'Conexão de aplicações e serviços por APIs, consultas SQL e mensageria.', tools: 'REST / Requests / RabbitMQ' },
  { image: 'prometheus', figure: 'Prometeu', title: 'Inteligência artificial', text: 'Integração de modelos locais em aplicações, como a geração de playlists por prompt.', tools: 'Ollama / Node.js / Express' },
  {
    image: 'hephaestus',
    figure: 'Hefesto',
    title: 'Automações',
    text: 'Desenvolvo robôs, crawlers e fluxos RPA para processos jurídicos e operacionais. Uso o Burp Suite no dia a dia para capturar e analisar requisições HTTP e transformar esses fluxos em automações com Python e Requests.',
    tools: 'Python / Requests / Burp Suite / Roberty / Lecom BPM',
  },
  { image: 'daedalus', figure: 'Dédalo', title: 'Arquitetura de sistemas', text: 'Processamento assíncrono com controle de concorrência, recuperação de tarefas e tratamento de falhas.', tools: 'SQL Server / RabbitMQ / Docker' },
];

const stack = {
  Backend: 'Python / FastAPI / Pydantic / Node.js / Express',
  Frontend: 'React / JavaScript / HTML / CSS / Vite / Tailwind CSS / Bootstrap',
  'Bancos de dados': 'SQL Server / SQL',
  Infraestrutura: 'Docker / Kubernetes / Git / Azure DevOps',
  Automação: 'Python / Selenium / Playwright / Requests / Burp Suite / Roberty / Lecom BPM',
  Mensageria: 'RabbitMQ',
  'Inteligência artificial': 'Cursor / Codex / Claude Code / Ollama',
};

const caseStudies = {
  ambush: {
    problem: 'Identificar indisponibilidades em aplicações críticas antes que os usuários precisem reportá-las.',
    solution: 'Um agendador efetua checagens HTTP, registra incidentes e envia alertas por e-mail. O painel React consome a API FastAPI.',
    flow: ['Checagem HTTP', 'Registro de incidente', 'Alerta por e-mail'],
  },
  poupito: {
    problem: 'Registrar despesas no momento da compra sem precisar abrir uma planilha.',
    solution: 'Um bot Python extrai a descrição e o valor da mensagem, pede confirmação e grava a despesa na aba do mês no Google Sheets.',
    flow: ['Telegram', 'Bot Python', 'Google Sheets'],
  },
  'playlist-ai': {
    problem: 'Transformar uma ideia de playlist em faixas disponíveis no Spotify.',
    solution: 'O servidor Express envia o pedido ao Ollama, localiza as faixas sugeridas e cria a playlist na conta autenticada via OAuth.',
    image: 'playlist-ai',
    alt: 'Interface do Playlist AI com campos para o pedido e o número de faixas.',
    width: 900,
    height: 561,
  },
  'meu-perfume': {
    problem: 'Acompanhar uma coleção pessoal, avaliações e perfumes que ainda quero experimentar.',
    solution: 'Uma aplicação web em React reúne a coleção, a lista de desejos e as avaliações, com acesso via Google.',
    image: 'meu-perfume',
    alt: 'Tela pública de entrada do Meu Perfume, com a opção de entrar com Google.',
    width: 800,
    height: 520,
  },
};

function projectVisual(study) {
  if (study.image) {
    return '<figure class="case-visual case-capture"><img src="' + art(study.image) + '" alt="' + study.alt + '" width="' + study.width + '" height="' + study.height + '" loading="lazy" decoding="async" /><figcaption>Captura da aplicação</figcaption></figure>';
  }
  return '<figure class="case-visual case-diagram"><ol aria-label="Etapas do fluxo">' + study.flow.map((step) => '<li>' + step + '</li>').join('') + '</ol><figcaption>Fluxo simplificado</figcaption></figure>';
}

// The catalog renders trusted, local portfolio content.
export function renderCatalog() {
  document.querySelector('#expertise-list').innerHTML = expertise.map((item, i) =>
    '<article class="expertise-entry"><div class="expertise-image"><img src="' + art(item.image) + '" alt="" width="480" height="480" loading="lazy" decoding="async" /></div>' +
    '<div class="expertise-copy"><p class="plate-label">0' + (i + 1) + ' / ' + item.figure + '</p><h3>' + item.title + '</h3><p>' + item.text + '</p><p class="spec-tools">' + item.tools + '</p></div></article>'
  ).join('');

  document.querySelector('#stack-list').innerHTML = Object.entries(stack).map(([label, tools]) =>
    '<div><dt>' + label + '</dt><dd>' + tools + '</dd></div>'
  ).join('');

  document.querySelector('#project-list').innerHTML = content.projects.map((project, i) => {
    const study = caseStudies[project.slug];
    return '<article class="project" aria-labelledby="case-' + project.slug + '">' + projectVisual(study) +
      '<div class="case-copy"><p class="plate-label">Estudo 0' + (i + 1) + '</p><h3 id="case-' + project.slug + '">' + project.name + '</h3><p class="case-lead">' + project.description + '</p>' +
      '<dl class="case-details"><div><dt>Problema</dt><dd>' + study.problem + '</dd></div><div><dt>Solução</dt><dd>' + study.solution + '</dd></div></dl>' +
      '<p class="spec-tools">' + project.technologies.join(' / ') + '</p><div class="case-links">' +
      (project.demo ? '<a class="text-link project-link" href="' + project.demo + '" target="_blank" rel="noopener noreferrer">Abrir aplicação' + arrow + '</a>' : '') +
      '<a class="text-link ' + (project.demo ? '' : 'project-link') + '" href="' + project.repository + '" target="_blank" rel="noopener noreferrer">Ver repositório' + arrow + '</a></div></div></article>';
  }).join('');
}
