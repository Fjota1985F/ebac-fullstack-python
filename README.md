# Âmbar — Exercício de Gulp do módulo 16

A galeria usa as seis imagens da EBAC. Abra `index.html` para filtrar as obras e ampliar cada imagem. Os arquivos compilados estão em `dist/`.

## Como reproduzir

Use Node.js 22 ou superior. Na raiz do projeto, execute:

```sh
npm ci
npm test
```

O teste executa a compilação, compara o CSS gerado com o Sass, verifica a redução do JavaScript e confere formato, dimensões e tamanho das seis imagens.

## Tarefas do gulpfile.js

Execute `npm run build` para processar tudo em paralelo ou `npm run watch` para também acompanhar alterações em `src/`.

| Comando individual | Transformação | Destino |
| --- | --- | --- |
| `npx gulp estilos` | Compila SCSS com gulp-sass e Dart Sass | dist/css |
| `npx gulp imagens` | Comprime JPEG e PNG com Sharp sem redimensionar | dist/images |
| `npx gulp scripts` | Minifica JavaScript com gulp-terser | dist/js |

Os originais permanecem em `src/`. A execução de referência reduziu o conjunto de imagens de 1.956.175 para 1.044.228 bytes.
