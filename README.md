# EBAC • Módulo 15 — Sass

Conversão do catálogo de produtos para SCSS. O HTML original carrega o arquivo compilado `styles.css`.

## Como executar

Com Node.js e npm instalados, rode `npm ci` e depois `npm run build`. Abra `index.html` no navegador. Para recompilar a cada edição, use `npm run watch`.

## Organização

O arquivo `sass/main.scss` carrega os módulos com `@use`. O módulo `_variaveis.scss` centraliza cores, fonte, espaçamentos e larguras. Os demais módulos cuidam dos estilos gerais, do cabeçalho, dos produtos e das regras responsivas.

A grade mostra três produtos por linha a partir de 1024 px, dois entre 768 e 1023 px e um até 767 px. As imagens e a fonte usam os endereços externos do material de apoio.
