import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Carrega os scripts do app como o navegador carrega: no mesmo escopo global, em ordem.
const contexto = vm.createContext({});
for (const arquivo of ['textos.js', 'fluxo.js']) {
  vm.runInContext(readFileSync(new URL(`../js/${arquivo}`, import.meta.url), 'utf8'), contexto, { filename: arquivo });
}
// Objetos do contexto têm outro protótipo: a cópia por JSON deixa o deepEqual comparar só os valores.
const g = (nome) => (...args) => {
  const r = vm.runInContext(nome, contexto)(...args);
  return r === undefined ? r : JSON.parse(JSON.stringify(r));
};

test('perfil: idade e sexo são obrigatórios, com mensagem direta', () => {
  assert.deepEqual(Object.keys(g('errosPerfil')({})), ['idade', 'sexo']);
  assert.equal(g('errosPerfil')({}).idade, 'Informe a sua idade para continuar.');
  assert.deepEqual(g('errosPerfil')({ idade: 40, sexo: 'feminino' }), {});
});

test('perfil: menos de 18 anos encerra; 18 anos segue (regra 3.5.1)', () => {
  assert.equal(g('menorDeIdade')({ idade: 17 }), true);
  assert.equal(g('menorDeIdade')({ idade: 18 }), false);
  assert.equal(g('menorDeIdade')({}), false);
});

test('perfil: idade fica só com dígitos, até 3', () => {
  assert.equal(g('soDigitos')('4a2'), 42);
  assert.equal(g('soDigitos')('1234'), 123);
  assert.equal(g('soDigitos')('abc'), undefined);
});
