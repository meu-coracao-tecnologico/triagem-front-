/*
 * Regras do formulário, sem tela: validação de obrigatórios e regra de idade.
 * Funções puras (testadas em test/fluxo.test.mjs). Não classificam nada: não há nível automático.
 */
'use strict';

/** Fica só com os dígitos (até 3). Vazio vira undefined. */
function soDigitos(texto) {
  const digitos = String(texto).replace(/\D/g, '').slice(0, 3);
  return digitos === '' ? undefined : Number(digitos);
}

/** Etapa 2: idade e sexo, os dois obrigatórios (regra 3.5.2). */
function errosPerfil(r) {
  const erros = {};
  if (r.idade === undefined) erros.idade = MSG.idade;
  if (!r.sexo) erros.sexo = MSG.responda;
  return erros;
}

/** Regra 3.5.1: a triagem é só para 18 anos ou mais. */
const menorDeIdade = (r) => r.idade !== undefined && r.idade < 18;

/** Perguntas da dor (seção 3.3 e irradiação): só existem com dor no peito (regra 3.5.3). */
const CAMPOS_DOR = ['dorAtual', 'tempoDor', 'intensidade', 'inicioRepentino', 'irradiacao'];

/** Etapa 3: perguntas gerais sempre; as da dor só com dor no peito. O local da irradiação é opcional. */
function errosSintomas(r) {
  const erros = {};
  if (!r.dorNoPeito) erros.dorNoPeito = MSG.responda;
  if (r.dorNoPeito === 'sim')
    for (const campo of CAMPOS_DOR) if (!r[campo]) erros[campo] = MSG.responda;
  for (const campo of ['faltaDeAr', 'suorFrio', 'tontura', 'palpitacoes', 'desmaio'])
    if (!r[campo]) erros[campo] = MSG.responda;
  return erros;
}

/** Resposta de dor no peito ou irradiação. "Não" apaga as respostas que dependiam do "Sim". */
function mudancaDor(campo, valor) {
  if (valor === 'sim') return { [campo]: valor };
  if (campo === 'irradiacao') return { irradiacao: valor, localIrradiacao: undefined };
  const apagar = Object.fromEntries(CAMPOS_DOR.map((c) => [c, undefined]));
  return { ...apagar, dorNoPeito: valor, localIrradiacao: undefined };
}

/** Etapa 4: hipertensão e diabetes, as duas obrigatórias. */
function errosFatores(r) {
  const erros = {};
  for (const campo of ['hipertensao', 'diabetes']) if (!r[campo]) erros[campo] = MSG.responda;
  return erros;
}

/**
 * Resumo da revisão em três blocos (perfil, sinais e sintomas, fatores de risco),
 * só com o que foi respondido. Cada linha: [rótulo, resposta como foi mostrada, campo].
 */
function resumo(r) {
  const opcoes = {
    sexo: SEXO,
    dorNoPeito: SIM_NAO,
    ...Object.fromEntries(PERGUNTAS_DOR.map(([campo, , lista]) => [campo, lista])),
    irradiacao: SIM_NAO,
    ...Object.fromEntries(PERGUNTAS_GERAIS.map(([campo]) => [campo, SIM_NAO])),
    desmaio: SIM_NAO_NAOSEI,
    hipertensao: SIM_NAO_NAOSEI,
    diabetes: SIM_NAO_NAOSEI,
  };
  const linha = (campo) => {
    const valor = r[campo];
    if (valor === undefined) return [];
    const texto =
      campo === 'idade'
        ? `${valor} anos`
        : opcoes[campo]
          ? opcoes[campo].find(([v]) => v === valor)[1]
          : valor;
    return [[ROTULOS[campo], texto, campo]];
  };
  const blocos = [
    ['Perfil', 'perfil', ['idade', 'sexo']],
    [
      'Sinais e sintomas',
      'sintomas',
      [
        'dorNoPeito',
        ...CAMPOS_DOR,
        'localIrradiacao',
        ...PERGUNTAS_GERAIS.map(([c]) => c),
        'desmaio',
      ],
    ],
    ['Fatores de risco', 'fatores', ['hipertensao', 'diabetes']],
  ];
  return blocos.map(([titulo, etapa, campos]) => ({
    titulo,
    etapa,
    linhas: campos.flatMap(linha),
  }));
}
