# AGENTS.md — joaovpimenta.github.io

Repositório da página pessoal / portfólio no GitHub Pages (`joaovpimenta.github.io`).

## Escopo do Repositório
- Este repositório contém **somente** o site pessoal/portfólio e páginas de apresentação estáticas.
- **Não desenvolva outros aplicativos dentro deste projeto** (ex.: código-fonte do `Stranger-Tiles` pertence ao repositório próprio `joaovpimenta/Stranger-Tiles`). Ao aprofundar engenharia de outro app, oriente ou trabalhe no repositório correspondente.
- Quando criar uma seção ou landing page para um projeto existente (ex.: Stranger Tiles, Glucontinuum, Tech Topics), consulte os tokens visuais e a identidade real do app de origem em vez de inventar um tema genérico.

## Preview Local e Entrega
- Sirva o preview **diretamente do checkout/worktree ativo** (evite cópias espelho soltas em `/tmp` que ficam dessincronizadas ou sobrescrevem bundles de outros apps).
- Para previews acessíveis do celular na rede local, suba o servidor com bind `0.0.0.0` em sessão persistente (`tmux`), sem expor em Tailscale Funnel público salvo pedido explícito.
- Sempre verifique se não há assets `404` no console/rede.

## QA Visual e Mobile-First Obrigatório
- Antes de considerar qualquer ajuste visual pronto, valide capturas em **mobile (`320px`, `390px`, `412px`)** e **desktop**.
- Cheque explicitamente nos prints e no DOM:
  - Zero overflow horizontal (`scrollWidth <= innerWidth`).
  - Proporção correta de ícones e imagens (`naturalWidth / naturalHeight` compatível com o box renderizado — sem achatamento/distorção).
  - Sem legendas/badges sobrepondo ícones, boa hierarquia acima da dobra no mobile e alvos de toque confortáveis (`>= 44px`).
- Ao trabalhar em uma worktree (ex.: `docs/describe-github-page`), confira `git worktree list` antes de criar outra frente paralela para não divergir da versão mais recente do portfólio.

## Catálogo e alcance da publicação

A home usa `index.html`, `projects.js` e `app.js`. Os links da vitrine podem levar ao projeto publicado, ao repositório ou a uma página local como `stranger-tiles/index.html`. Confira o destino de cada ação alterada e a volta para a home.

Uma mudança no cartão afeta a vitrine. Trocar arquivos de uma página de projeto também afeta quem abre o endereço diretamente. Ao reverter, confira as duas entradas na versão que o Pages está servindo.
