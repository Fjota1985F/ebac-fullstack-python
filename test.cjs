const assert = require('node:assert/strict');
const fs = require('node:fs');
const sharp = require('sharp');
const sass = require('sass');

async function testar() {
  const css = sass.compile('src/scss/main.scss', { style: 'compressed' }).css;
  assert.equal(fs.readFileSync('dist/css/main.css', 'utf8').trim(), css.trim());
  const tamanho = caminho => fs.statSync(caminho).size;
  assert(tamanho('dist/js/main.js') > 0 && tamanho('dist/js/main.js') < tamanho('src/js/main.js'));
  let antes = 0, depois = 0;
  const arquivos = fs.readdirSync('src/images');
  assert.equal(arquivos.length, 6);
  for (const nome of arquivos) {
    const original = 'src/images/' + nome;
    const saida = 'dist/images/' + nome;
    const a = await sharp(original).metadata();
    const b = await sharp(saida).metadata();
    assert.deepEqual([b.width,b.height,b.format], [a.width,a.height,a.format]);
    assert(tamanho(saida) < tamanho(original), nome);
    antes += tamanho(original);
    depois += tamanho(saida);
  }
  console.log('Imagens em bytes:', antes, '->', depois);
}
testar().catch(error => { console.error(error); process.exitCode = 1; });
