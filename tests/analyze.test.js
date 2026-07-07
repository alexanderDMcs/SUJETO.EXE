const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadAnalyzer() {
  const root = path.join(__dirname, '..', 'galma ia');
  const context = { console };
  vm.createContext(context);

  const files = ['js/dictionary.js', 'js/grammar.js', 'js/lexer.js', 'js/parser.js', 'js/ai.js'];
  for (const file of files) {
    const code = fs.readFileSync(path.join(root, file), 'utf8');
    vm.runInContext(code, context, { filename: file });
  }

  return vm.runInContext('GAMAL', context);
}

test('analiza correctamente una oración simple como el perro ladra', () => {
  const gamal = loadAnalyzer();
  const result = gamal.analyze('el perro ladra');

  assert.equal(result.verboPrincipal, 'ladra');
  assert.equal(result.sujeto, 'el perro');
  assert.equal(result.predicado, 'ladra');
  assert.equal(result.tipoOracion, 'Oración simple');
});
