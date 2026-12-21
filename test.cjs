const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');

const css = fs.readFileSync('dist/css/main.css', 'utf8');
assert.match(css, /\.painel\s*\{/);
assert.match(css, /#583aca/i);
assert.doesNotMatch(css, /@roxo|@import/);

const original = fs.statSync('src/js/main.js').size;
const minificado = fs.readFileSync('dist/js/main.min.js', 'utf8');
new vm.Script(minificado);
const final = Buffer.byteLength(minificado);
assert(final > 0 && final < original);
console.log('JavaScript em bytes:', original, '->', final);
