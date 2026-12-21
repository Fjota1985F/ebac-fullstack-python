# Catálogo de produtos — EBAC, módulo 17

Abra `index.html` no navegador para visualizar a página com o CSS compilado. As imagens de exemplo de 120 × 70 e 180 × 180 usam arquivos SVG locais.

## Compilação

Com Node.js e npm instalados, execute na raiz do projeto:

```sh
npm ci
npm run build
```

O comando `lessc less/main.less styles.css` recompila a folha de estilos. Para alterar a aparência do catálogo, edite os arquivos em `less/`.

## Organização do LESS

- `main.less` importa os demais arquivos na ordem de aplicação dos estilos.
- `variaveis.less` define fonte, largura e espaçamentos. O escaping `~"screen and (max-width: 767px)"` produz uma consulta de mídia sem aspas.
- `mapas.less` reúne a paleta no mapa `#cores()`. O botão usa `#cores[botao]` e muda para `#cores[botaoHover]` ao passar o mouse.
- `base.less`, `cabecalho.less` e `produtos.less` agrupam os estilos por componente.
- `responsivo.less` reduz a grade de três para duas colunas até 1023 px e para uma até 767 px.
