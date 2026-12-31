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

A [página do projeto](./stranger-tiles/index.html) apresenta os recursos e a interface do jogo. O código e a versão jogável ficam no repositório privado do aplicativo. Mantenha o portfólio restrito à apresentação estática.

## Foto de perfil

O retrato do topo está em [`assets/joao-victor.jpg`](./assets/joao-victor.jpg). Substitua esse arquivo para usar outra imagem. Os links de perfil e a apresentação ficam em [`index.html`](./index.html).

## Imagens de projetos

A imagem de demonstração do Glucontinuum em [`assets/glucontinuum-android.png`](./assets/glucontinuum-android.png) veio da prévia pública do repositório Glucontinuum Releases e usa dados fictícios.
