import './styles.css';
import content from '../portfolio-content.json';

const svg = (paths) => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">${paths}</svg>`;
const projectIcons = {
  ambush: svg('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M6 11h3l2-4 3 7 2-3h2"/>'),
  poupito: svg('<path d="M21 11a8 8 0 0 1-8 8H6l-4 3 1.5-6A8 8 0 1 1 21 11Z"/><path d="M8 9h8m-8 4h5"/>'),
  'playlist-ai': svg('<path d="M9 18V5l12-2v13M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="3"/><ellipse cx="18" cy="16" rx="3" ry="3"/>'),
  'meu-perfume': svg('<rect x="5" y="9" width="14" height="12" rx="2"/><path d="M9 9V5h6v4M10 2h4M9 14h6"/>'),
};
const stacks = {
  ambush: 'Python · FastAPI', poupito: 'Python · Sheets',
  'playlist-ai': 'Node.js · Ollama', 'meu-perfume': 'React · Vite',
};

// Content is local, verified portfolio data; no remote content is evaluated.
for (const project of content.projects) {
  const article = document.createElement('article');
  article.className = 'project';
  const destination = project.demo || project.repository;
  article.innerHTML = `<div class="project-icon" aria-hidden="true">${projectIcons[project.slug]}</div>
    <div class="project-copy"><h3><a class="project-link" href="${destination}" target="_blank" rel="noopener noreferrer">${project.slug}/<span class="sr-only"> — ${project.demo ? 'ver aplicação' : 'ver repositório'} (abre em nova aba)</span></a></h3><p>${project.description}</p></div>
    <p class="project-stack">${stacks[project.slug]}</p><svg class="icon project-arrow" aria-hidden="true"><use href="#icon-arrow" /></svg>`;
  document.querySelector('#project-list').append(article);
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px 100px 0px', threshold: 0.02 });
  document.querySelectorAll('.section').forEach((section) => revealObserver.observe(section));
  document.documentElement.classList.add('motion-ready');
}

const navigationLinks = [...document.querySelectorAll('.nav-links a')];
const sections = [...document.querySelectorAll('main > section[id]')];
const progressBar = document.querySelector('.reading-progress span');
let scrollQueued = false;
function updateScrollState() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.transform = `scaleX(${scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0})`;
  const checkpoint = window.innerHeight * .4;
  let current = null;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= checkpoint) current = section.id;
  }
  if (scrollable > 0 && window.scrollY >= scrollable - 8) current = 'contato';
  for (const link of navigationLinks) {
    if (link.hash === `#${current}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  scrollQueued = false;
}
window.addEventListener('scroll', () => {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(updateScrollState);
}, { passive: true });
window.addEventListener('resize', updateScrollState, { passive: true });
updateScrollState();
document.addEventListener('visibilitychange', () => document.body.classList.toggle('page-idle', document.hidden));

const toast = document.querySelector('.toast');
let toastTimer;
function notify(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('is-visible');
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
}
const copyButton = document.querySelector('.copy-email');
copyButton.addEventListener('click', async () => {
  copyButton.disabled = true;
  try {
    await navigator.clipboard.writeText(content.contacts.email);
    copyButton.classList.add('copied');
    copyButton.setAttribute('aria-label', 'E-mail copiado');
    notify('E-mail copiado. Vamos conversar!');
    setTimeout(() => {
      copyButton.classList.remove('copied');
      copyButton.setAttribute('aria-label', 'Copiar endereço de e-mail');
    }, 3200);
  } catch {
    notify('Não foi possível copiar. Use o link de e-mail ao lado.');
  } finally { copyButton.disabled = false; }
});

const dialog = document.querySelector('.command-dialog');
const search = document.querySelector('#command-search');
const results = document.querySelector('#command-results');
const emptyMessage = document.querySelector('.empty-commands');
const commands = [
  { label: './inicio', description: 'Voltar para o começo', href: '#inicio', search: 'inicio home whoami' },
  { label: './sobre', description: 'Um pouco sobre mim', href: '#sobre', search: 'sobre about bio' },
  { label: './experiencia', description: 'Reis Advogados e Zixbe', href: '#experiencia', search: 'experiencia trabalho carreira reis advogados zixbe lecom exp' },
  { label: './projetos', description: 'Explorar meus projetos', href: '#projetos', search: 'projetos projects ls' },
  { label: './contato', description: 'Vamos conversar', href: '#contato', search: 'contato contact email' },
  { label: 'open github', description: 'Repositórios públicos · nova aba', href: content.contacts.github, search: 'github codigo repositorios' },
  { label: 'open linkedin', description: 'Meu perfil profissional · nova aba', href: content.contacts.linkedin, search: 'linkedin carreira perfil' },
];
let filteredCommands = commands;
let activeIndex = 0;
let dialogOpener = null;
const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

function setActive(index, moveFocus = false) {
  const buttons = [...results.querySelectorAll('button')];
  if (!buttons.length) return;
  activeIndex = (index + buttons.length) % buttons.length;
  buttons.forEach((button, i) => button.toggleAttribute('data-active', i === activeIndex));
  if (moveFocus) buttons[activeIndex].focus();
}
function execute(command) {
  dialog.close();
  if (command.href.startsWith('#')) {
    const target = document.querySelector(command.href);
    history.replaceState(null, '', command.href);
    target.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
    // Focus the destination so keyboard users continue in the selected section.
    const heading = target.querySelector('h1, h2') || target;
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
  } else window.open(command.href, '_blank', 'noopener,noreferrer');
}
function renderCommands() {
  const query = normalize(search.value);
  filteredCommands = commands.filter((command) => normalize(`${command.label} ${command.description} ${command.search}`).includes(query));
  results.replaceChildren();
  filteredCommands.forEach((command, i) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = `<span class="command-label">${command.label}<small>${command.description}</small></span><svg class="icon" aria-hidden="true"><use href="#icon-return" /></svg>`;
    button.addEventListener('focus', () => setActive(i));
    button.addEventListener('pointerenter', () => setActive(i));
    button.addEventListener('click', () => execute(command));
    item.append(button);
    results.append(item);
  });
  emptyMessage.hidden = filteredCommands.length > 0;
  setActive(0);
}
function openCommands(opener = document.activeElement) {
  if (dialog.open) return;
  dialogOpener = opener;
  search.value = '';
  renderCommands();
  dialog.showModal();
  search.focus();
}
document.querySelectorAll('.command-trigger').forEach((button) => button.addEventListener('click', () => openCommands(button)));
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
search.addEventListener('input', renderCommands);
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    setActive(activeIndex + (event.key === 'ArrowDown' ? 1 : -1), true);
  } else if (event.key === 'Enter' && event.target === search && filteredCommands.length) {
    event.preventDefault();
    execute(filteredCommands[activeIndex]);
  }
});
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  if (document.activeElement === document.body && dialogOpener instanceof HTMLElement) dialogOpener.focus({ preventScroll: true });
});
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (dialog.open) dialog.close();
    else openCommands();
  }
});
