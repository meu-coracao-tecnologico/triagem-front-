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

/** A Fase 2 diz só "opções disponíveis no formulário"; lista decidida pela equipe em 09/12/2026 (issue #6 do triagem-front-api). */
const SEXO = [
  ['masculino', 'Masculino'],
  ['feminino', 'Feminino'],
  ['prefiro-nao-dizer', 'Prefiro não dizer'],
];

/** Etapa 3: perguntas gerais de sinais e sintomas (seção 3.2). */
const PERGUNTAS_GERAIS = [
  ['faltaDeAr', 'Você apresenta falta de ar?'],
  ['suorFrio', 'Você apresenta suor frio?'],
  ['tontura', 'Você apresenta tontura?'],
  ['palpitacoes', 'Você apresenta palpitações?'],
];

const PERGUNTA_DOR = 'Você apresenta dor no peito?';
const PERGUNTA_DESMAIO = 'Você apresentou desmaio ou perda de consciência junto com os sintomas?';

/** Perguntas complementares da dor (seção 3.3): só aparecem com dor no peito. */
const PERGUNTAS_DOR = [
  ['dorAtual', 'A dor no peito está acontecendo neste momento?', SIM_NAO],
  [
    'tempoDor',
    'Há quanto tempo a dor começou?',
    [
      ['menos15', 'Menos de 15 minutos'],
      ['15oumais', '15 minutos ou mais'],
      ['naosabe', 'Não sei'],
    ],
  ],
  [
    'intensidade',
    'Como você classificaria a intensidade da dor?',
    [
      ['leve', 'Leve'],
      ['moderada', 'Moderada'],
      ['intensa', 'Intensa'],
      ['naosabe', 'Não sei'],
    ],
  ],
  ['inicioRepentino', 'A dor começou de forma repentina?', SIM_NAO_NAOSEI],
];

/** Irradiação (seções 1.2 e 3.2): com "Sim", pergunta o local (opcional). */
const PERGUNTA_IRRADIACAO = 'A dor se espalha para outra região?';
const PERGUNTA_LOCAL = 'Para onde a dor se espalha?';

/** Etapa 4: fatores de risco (seções 1.2 e 3.2), cada um com Sim / Não / Não sei. */
const PERGUNTAS_FATORES = [
  ['hipertensao', 'Você tem pressão alta (hipertensão)?'],
  ['diabetes', 'Você tem diabetes?'],
];

/** Rótulos curtos do resumo na revisão (etapa 5). */
const ROTULOS = {
  idade: 'Idade',
  sexo: 'Sexo',
  dorNoPeito: 'Dor no peito',
  dorAtual: 'Dor neste momento',
  tempoDor: 'Começou há',
  intensidade: 'Intensidade',
  inicioRepentino: 'Começou de repente',
  irradiacao: 'Espalha para outra região',
  localIrradiacao: 'Para onde',
  faltaDeAr: 'Falta de ar',
  suorFrio: 'Suor frio',
  tontura: 'Tontura',
  palpitacoes: 'Palpitações',
  desmaio: 'Desmaio ou perda de consciência',
  hipertensao: 'Pressão alta',
  diabetes: 'Diabetes',
};

/** Cenários demonstrativos (seção 1.2, etapa 5), escolhidos à mão. A cor nunca fala sozinha: o nome sempre aparece. */
const CENARIOS = [
  ['verde', 'Orientação preventiva'],
  ['amarelo', 'Avaliação não emergencial'],
  ['vermelho', 'Atendimento imediato'],
];

/** Orientação de cada cenário: coluna "Orientação proposta" da tabela 3.4 da Fase 2, falando com "você". */
const ORIENTACAO = {
  verde:
    'Mantenha o acompanhamento periódico da sua saúde. Este resultado não significa ausência de doença.',
  amarelo:
    'Procure avaliação de um profissional de saúde, sem adiar o atendimento se os sintomas piorarem.',
  vermelho:
    'Procure atendimento de emergência imediatamente. Em situação de emergência, ligue para o SAMU pelo 192.',
};

/** Avisos de toda tela de resultado (constituição, princípio II; RNF03). Não encurte. */
const AVISO_DIAGNOSTICO =
  'Este sistema não emite diagnóstico e não substitui a avaliação médica. Em caso de emergência, ligue 192 (SAMU).';
const AVISO_CENARIO =
  'Este cenário foi escolhido manualmente para a demonstração e não é uma classificação das suas respostas. ' +
  'A Matriz de Decisão v1 não tem validação de profissional de saúde e serve só como meio de teste.';
