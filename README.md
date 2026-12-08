# Matheus Bento — Portfólio

Portfólio profissional de Matheus Bento, desenvolvedor Full Stack com foco em Python, APIs, integração de sistemas e automação. O site reúne experiência profissional, tecnologias e quatro estudos de caso: Ambush, Poupito, Playlist AI e Meu Perfume.

A interface usa Vite, JavaScript e CSS, com tipografia editorial e gravuras neorrenascentistas em ultramarino. As fontes e imagens são servidas localmente.

[Acessar o portfólio](https://matheusfell.github.io/portfolio/)

## Publicação

O workflow `.github/workflows/deploy.yml` instala as dependências, gera o build e publica no GitHub Pages a cada push na branch `main`. Também pode ser executado manualmente na aba Actions. O workflow usa o caminho e o endereço informados pelo GitHub Pages para gerar as URLs dos arquivos e dos metadados. O desenvolvimento local roda na raiz.

## Desenvolvimento

```sh
npm ci
npm run dev
```

Acesse a URL exibida pelo Vite. O conteúdo dos projetos e seus destinos ficam em `portfolio-content.json`. Os textos editoriais ficam em `index.html`. As especialidades, a stack e os estudos de caso ficam em `src/catalog.js`. As imagens WebP ficam em `public/art/`.

## Verificação e produção

```sh
npm test
npm run build
npm run preview
```

Os testes usam Microsoft Edge instalado no Windows, via Playwright. Para outro ambiente, ajuste `channel` em `playwright.config.js`. O build estático é gerado em `dist/`.

## Interações

- Entrada da gravura principal por máscara, órbita animada e parallax discreto.
- Revelação suave de conteúdo na rolagem e transição de cor nas gravuras.
- Navegação por âncoras, seção ativa e indicador de leitura.
- Menu de comandos via botão ou `Ctrl/⌘ K`, com busca, setas, Enter e Escape.
- Links reais para projetos e contatos, e botão de cópia do e-mail com confirmação e tratamento de falha.
- Preferência `prefers-reduced-motion` respeitada, inclusive na rolagem.

Referência visual do redesign: https://hermesagent.com/

Esboço do portfólio original: https://app.paper.design/file/01M62E147VPM202A5AGZZC02KB
