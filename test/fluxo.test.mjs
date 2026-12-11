import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Carrega os scripts do app como o navegador carrega: no mesmo escopo global, em ordem.
const contexto = vm.createContext({});
for (const arquivo of ['textos.js', 'fluxo.js']) {
  vm.runInContext(readFileSync(new URL(`../js/${arquivo}`, import.meta.url), 'utf8'), contexto, {
    filename: arquivo,
  });
}
// Objetos do contexto têm outro protótipo: a cópia por JSON deixa o deepEqual comparar só os valores.
const g =
  (nome) =>
  (...args) => {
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

const GERAIS = {
  faltaDeAr: 'nao',
  suorFrio: 'nao',
  tontura: 'nao',
  palpitacoes: 'nao',
  desmaio: 'nao',
};

test('sintomas: sem dor no peito, só as perguntas gerais são obrigatórias', () => {
  assert.deepEqual(Object.keys(g('errosSintomas')({})), [
    'dorNoPeito',
    'faltaDeAr',
    'suorFrio',
    'tontura',
    'palpitacoes',
    'desmaio',
  ]);
  assert.deepEqual(g('errosSintomas')({ dorNoPeito: 'nao', ...GERAIS }), {});
});

test('sintomas: com dor no peito, as perguntas da dor e a irradiação ficam obrigatórias; o local não', () => {
  assert.deepEqual(Object.keys(g('errosSintomas')({ dorNoPeito: 'sim', ...GERAIS })), [
    'dorAtual',
    'tempoDor',
    'intensidade',
    'inicioRepentino',
    'irradiacao',
  ]);
  const completo = {
    dorNoPeito: 'sim',
    dorAtual: 'sim',
    tempoDor: 'menos15',
    intensidade: 'leve',
    inicioRepentino: 'nao',
    irradiacao: 'sim',
    ...GERAIS,
  };
  assert.deepEqual(g('errosSintomas')(completo), {});
});

test('sintomas: mudar dor no peito para Não apaga as respostas complementares', () => {
  const m = vm.runInContext("mudancaDor('dorNoPeito', 'nao')", contexto);
  assert.equal(m.dorNoPeito, 'nao');
  for (const campo of [
    'dorAtual',
    'tempoDor',
    'intensidade',
    'inicioRepentino',
    'irradiacao',
    'localIrradiacao',
  ]) {
    assert.ok(campo in m && m[campo] === undefined, `${campo} não foi apagado`);
  }
  const i = vm.runInContext("mudancaDor('irradiacao', 'nao')", contexto);
  assert.ok('localIrradiacao' in i && i.localIrradiacao === undefined);
});

test('fatores: hipertensão e diabetes são obrigatórias; "Não sei" vale como resposta', () => {
  assert.deepEqual(Object.keys(g('errosFatores')({})), ['hipertensao', 'diabetes']);
  assert.deepEqual(g('errosFatores')({ hipertensao: 'naosabe', diabetes: 'nao' }), {});
});

test('perfil: opções de sexo Masculino, Feminino e Prefiro não dizer, nessa ordem', () => {
  assert.deepEqual(g('(() => SEXO.map(([, rotulo]) => rotulo))')(), [
    'Masculino',
    'Feminino',
    'Prefiro não dizer',
  ]);
});

test('revisão: resumo em três blocos, só com o que foi respondido, nas palavras das opções', () => {
  const blocos = g('resumo')({
    idade: 52,
    sexo: 'feminino',
    dorNoPeito: 'sim',
    tempoDor: '15oumais',
    localIrradiacao: 'braço',
    hipertensao: 'naosabe',
  });
  assert.deepEqual(
    blocos.map((b) => [b.titulo, b.etapa]),
    [
      ['Perfil', 'perfil'],
      ['Sinais e sintomas', 'sintomas'],
      ['Fatores de risco', 'fatores'],
    ],
  );
  assert.deepEqual(blocos[0].linhas, [
    ['Idade', '52 anos', 'idade'],
    ['Sexo', 'Feminino', 'sexo'],
  ]);
  assert.deepEqual(blocos[1].linhas, [
    ['Dor no peito', 'Sim', 'dorNoPeito'],
    ['Começou há', '15 minutos ou mais', 'tempoDor'],
    ['Para onde', 'braço', 'localIrradiacao'],
  ]);
  assert.deepEqual(blocos[2].linhas, [['Pressão alta', 'Não sei', 'hipertensao']]);
});
