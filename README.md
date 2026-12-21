# Bolão — Exercício de Grunt do módulo 18

Abra `index.html` para sortear um número inteiro entre 1 e 9999. Os dois limites estão incluídos no sorteio. O histórico guarda os oito últimos resultados enquanto a página estiver aberta.

## Como compilar

Com Node.js 22 ou superior e npm instalados, execute na raiz do projeto:

```sh
npm ci
npm run build
```

O arquivo `Gruntfile.js` registra duas tarefas. Execute `npx grunt` para rodar ambas ou escolha uma delas abaixo.

| Comando | Entrada | Saída |
| --- | --- | --- |
| `npx grunt less` | `src/less/main.less` e `tema.less` | `dist/css/main.css` |
| `npx grunt uglify` | `src/js/main.js` | `dist/js/main.min.js` |

Edite os arquivos em `src/`. O HTML usa os arquivos compilados de `dist/`. O comando `npm test` recompila o projeto, verifica a aplicação do tema e valida a sintaxe e a redução de tamanho do JavaScript.

