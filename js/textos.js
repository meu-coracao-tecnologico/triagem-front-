/*
 * Textos do app. Perguntas e orientações vêm da Fase 2 v2.0 (seções 1.2, 3.2, 3.3 e 3.4).
 * Não reescreva texto clínico aqui sem issue.
 */
'use strict';

/** Opções no formato [valor, rótulo]. */
const SIM_NAO = [
  ['sim', 'Sim'],
  ['nao', 'Não'],
];
const SIM_NAO_NAOSEI = [...SIM_NAO, ['naosabe', 'Não sei']];

/** Mensagens de campo obrigatório (Fase 2, seção 1.3; regra 3.5.2). */
const MSG = {
  responda: 'Responda esta pergunta para continuar.',
  idade: 'Informe a sua idade para continuar.',
  cenario: 'Escolha um cenário para continuar.',
};

/** Lista provisória: a Fase 2 diz só "opções disponíveis no formulário"; a equipe fecha na issue #6 do triagem-front-api. */
const SEXO = [
  ['feminino', 'Feminino'],
  ['masculino', 'Masculino'],
  ['prefiro-nao-informar', 'Prefiro não informar'],
];
