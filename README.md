# Matheus Bento — Portfolio Terminal

Página única baseada no esboço do Paper, com Vite, JavaScript e CSS. As fontes são locais; não há chamadas externas para carregar a interface.

Site: https://matheusfell.github.io/portfolio-terminal/

## Publicação

O workflow `.github/workflows/deploy.yml` instala as dependências, gera o build e publica no GitHub Pages a cada push na branch `main`. Também pode ser executado manualmente na aba Actions. A configuração do Vite aplica o caminho `/portfolio-terminal/` durante o build no GitHub Actions, preservando o desenvolvimento local na raiz.

## Desenvolvimento

```sh
npm install
npm run dev
```

Acesse a URL exibida pelo Vite. O conteúdo dos projetos e seus destinos ficam em `portfolio-content.json`. Os textos editoriais ficam em `index.html`; estilos e interações, em `src/`.

## Verificação e produção

```sh
npm test
npm run build
npm run preview
```

Os testes usam Microsoft Edge instalado no Windows, via Playwright. Para outro ambiente, ajuste `channel` em `playwright.config.js`. O build estático é gerado em `dist/`.

## Interações

- Cursor em bloco com animação discreta e pausa quando a aba fica em segundo plano.
- Entrada do terminal e do comando `whoami`, revelação das seções e realce dos projetos.
- Navegação por âncoras, seção ativa e indicador de leitura.
- Menu de comandos via botão ou `Ctrl/⌘ K`, com busca, setas, Enter e Escape.
- Links reais para projetos e contatos, e botão de cópia do e-mail com confirmação e tratamento de falha.
- Preferência `prefers-reduced-motion` respeitada, inclusive na rolagem.

Design de referência: https://app.paper.design/file/01M62E147VPM202A5AGZZC02KB
