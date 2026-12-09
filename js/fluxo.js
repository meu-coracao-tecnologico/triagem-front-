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
