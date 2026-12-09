# João Victor — portfólio

Portfólio estático de João Victor Almeida Pimenta. A página abre com uma apresentação profissional, destaca projetos selecionados e reúne os demais em uma lista.

## Escolher o que aparece

Edite [`projects.js`](./projects.js). Cada objeto nessa lista aparece na página. Para ocultar um projeto, remova o objeto; para incluir um, adicione outro:

```js
window.projects = [
  {
    name: "Nome do projeto",
    description: "O que ele faz e para quem.",
    type: "PRODUTO DIGITAL",
    siteUrl: "https://exemplo.com",
    repoUrl: "https://github.com/usuario/projeto"
  }
];
```

`type`, `siteUrl` e `repoUrl` são opcionais. Os links de site e repositório aparecem separados para indicar se levam a uma página ou ao código. Use `featured: true` para colocar um projeto nos destaques. Projetos relacionados podem compartilhar um valor em `collection`; os componentes Glucontinuum, por exemplo, são apresentados juntos.

Projetos sem site público aparecem numa seção própria. Só inclua projetos que você queira exibir publicamente.

## Stranger Tiles

[`stranger-tiles/index.html`](./stranger-tiles/index.html) apresenta o jogo. A subpágina [`stranger-tiles/play/index.html`](./stranger-tiles/play/index.html) abre a build web jogável em `stranger-tiles/game/`, com presets e importação de áudio local.

O app também traz o catálogo oficial do YouTube Data API para buscar vídeos, canais e playlists e ouvi-los no player incorporado. A chave é informada pelo usuário e fica no armazenamento local do navegador; as partidas continuam usando um arquivo de áudio local.

A build está integrada apenas à prévia local e não foi publicada no GitHub Pages. Ela veio do app mantido no repositório privado `joaovpimenta/Stranger-Tiles`; publicar este portfólio também tornaria o bundle do jogo acessível publicamente. As fontes Press Start 2P e VT323 do app ficam em [`stranger-tiles/fonts`](./stranger-tiles/fonts).

## Foto de perfil

O retrato do topo está em [`assets/joao-victor.jpg`](./assets/joao-victor.jpg). Substitua esse arquivo para usar outra imagem. Os links de perfil e a apresentação ficam em [`index.html`](./index.html).

## Imagens de projetos

A imagem de demonstração do Glucontinuum em [`assets/glucontinuum-android.png`](./assets/glucontinuum-android.png) veio da prévia pública do repositório Glucontinuum Releases e usa dados fictícios.
