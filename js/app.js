/*
 * Triagem só no navegador (plano B). Etapa e respostas ficam só nas variáveis abaixo, em memória (RNF02):
 * nada fica guardado no navegador nem vai para a URL.
 */
'use strict';

const app = document.getElementById('app');

/** Etapas da Fase 2, seção 1.2, na ordem do Continuar. 'encerrado' é o fim para menores de 18 anos. */
const ORDEM = ['inicio', 'perfil', 'sintomas', 'fatores', 'revisao', 'resultado'];
const NUMERO = {
  inicio: 1,
  perfil: 2,
  sintomas: 3,
  fatores: 4,
  revisao: 5,
  resultado: 6,
  encerrado: 2,
};
const TOTAL = 6;
const QUADRO = 1000 / 12; // stop motion a 12 quadros por segundo (guia, seção 8)

let etapa = 'inicio';
let respostas = {};
/** Cenário escolhido à mão na revisão: verde, amarelo ou vermelho. */
let cenario = null;
/** Erros só aparecem depois de tocar em Continuar. */
let tentou = false;

const movimentoReduzido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Tela larga: a capa repete o papel de lado e a saída rasgada não bate (mesmo valor do @media em css/capa.css). */
const telaLarga = () => matchMedia('(min-aspect-ratio: 3/4)').matches;

/** Texto digitado pela pessoa (o local da dor) nunca entra cru no HTML. */
const esc = (texto) => String(texto).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/* ---------- Peças das telas (guia, seções 6 e 7) ---------- */

function botao(texto, acao, variante = 'principal') {
  return `<button type="button" class="botao botao-${variante}" data-acao="${acao}">${texto}</button>`;
}

/** Rodapé padrão: Voltar (contorno) e Continuar (ultramar). */
const rodapePadrao = (continuar = 'Continuar') =>
  botao('Voltar', 'voltar', 'secundario') + botao(continuar, 'continuar');

/**
 * Estrutura das telas internas: cabeçalho, progresso, corpo e rodapé. A faixa de teste fica no index.html.
 * O símbolo é <img> e não máscara de CSS: máscara não carrega quando o index.html abre direto do arquivo.
 */
function moldura({
  numero,
  titulo,
  rotulo = '',
  apoio = '',
  corpo = '',
  rodape = rodapePadrao(),
  classe = '',
  cancelar = false,
  simbolo = 'ultramar',
}) {
  const segmentos = Array.from({ length: TOTAL }, (_, i) =>
    i + 1 < numero
      ? '<i class="feito"></i>'
      : i + 1 === numero
        ? '<i class="atual"></i>'
        : '<i></i>',
  ).join('');
  return `
    <div class="moldura ${classe}">
      <header class="cabecalho">
        <span class="marca"><img class="marca-simbolo" src="img/simbolo-pequeno-${simbolo}.svg" alt="" />Meu coração é tecnológico</span>
        <span class="mono" aria-label="Etapa ${numero} de ${TOTAL}">0${numero}/0${TOTAL}</span>
      </header>
      <div class="progresso" aria-hidden="true">${segmentos}</div>
      <main class="corpo">
        ${rotulo && `<p class="rotulo">${rotulo}</p>`}
        <h1 tabindex="-1">${titulo}</h1>
        ${apoio && `<p class="apoio">${apoio}</p>`}
        ${corpo}
        ${cancelar ? '<button type="button" class="cancelar" data-acao="limpar">Cancelar e apagar as respostas</button>' : ''}
      </main>
      <footer class="rodape">${rodape}</footer>
    </div>`;
}

/** Pergunta de escolha única (Sim / Não / Não sei...). Radios de verdade: setas e Tab funcionam. */
function pergunta(campo, texto, opcoes, empilhar = false) {
  return `
    <fieldset class="pergunta" data-campo="${campo}">
      <legend class="pergunta-texto">${texto}</legend>
      <div class="opcoes${empilhar ? ' opcoes-coluna' : ''}">
        ${opcoes.map(([valor, rotulo]) => `<label class="opcao"><input type="radio" name="${campo}" value="${valor}" /><span>${rotulo}</span></label>`).join('')}
      </div>
      <p class="erro" id="${campo}-erro" hidden></p>
    </fieldset>`;
}

/** Número inteiro em fonte mono (idade). type="text" com teclado numérico evita "e", vírgula e rolagem do type="number". */
function campoNumero(campo, texto, unidade) {
  return `
    <div class="pergunta" data-campo="${campo}">
      <label for="${campo}" class="pergunta-texto">${texto}</label>
      <div class="campo-numero">
        <input id="${campo}" name="${campo}" type="text" inputmode="numeric" autocomplete="off" maxlength="3" />
        <span class="campo-unidade">${unidade}</span>
      </div>
      <p class="erro" id="${campo}-erro" hidden></p>
    </div>`;
}

/** Texto curto e opcional. autocomplete desligado: o navegador não guarda o que foi digitado. */
function campoTexto(campo, texto, apoio) {
  return `
    <div class="pergunta">
      <label for="${campo}" class="pergunta-texto">${texto}</label>
      <p id="${campo}-apoio" class="pergunta-apoio">${apoio}</p>
      <input id="${campo}" name="${campo}" class="campo-texto" type="text" autocomplete="off" maxlength="60" aria-describedby="${campo}-apoio" />
    </div>`;
}

/* ---------- Telas ---------- */

/** A capa (pôster). Também é desenhada parada nas três partes que se separam no Começar. */
function capa() {
  // Sem espaços entre as partes do nome: o desenho controla o espaço; o nome lido vem do aria-label
  return `
    <div class="capa">
      <div class="capa-papel" aria-hidden="true"></div>
      <div class="capa-topo">
        <span class="capa-fametro"><img src="img/fametro-icone-papel.svg" alt="" />FAMETRO · Extensão</span>
        <span aria-label="Etapa 1 de 6">01/06</span>
      </div>
      <h1 class="capa-nome" aria-label="Meu Coração é Tecnológico"><span class="capa-l1">Meu<img class="capa-coracao" src="img/simbolo-papel.svg" alt="" /></span><span class="capa-l2">Coração</span><span class="capa-e">é</span><span class="capa-l3">Tecnológico</span></h1>
      <p class="capa-frase">na rua, no sol, sem guardar <span class="capa-nenhuma">nenhuma</span> resposta.</p>
      <ul class="capa-info">
        <li>Triagem educativa · 18 anos ou mais</li>
        <li>Não é diagnóstico</li>
        <li>Em urgência, não espere: ligue 192</li>
        <li>Sem nome, CPF ou contato</li>
        <li>Nada fica salvo</li>
      </ul>
      <button type="button" class="capa-botao" data-acao="iniciar"><span>Iniciar triagem</span><span class="capa-tempo">5 min</span></button>
    </div>`;
}

/**
 * Etapa 1 → 2 (guia, seção 8): o botão inverte por 2 quadros e a capa se parte pelo rasgo
 * em cima de "Sobre você". Com movimento reduzido, troca de tela direto.
 */
function iniciar(botaoIniciar) {
  if (botaoIniciar.classList.contains('pressionado')) return; // segundo toque durante os 2 quadros
  if (movimentoReduzido() || telaLarga()) return ir('perfil');
  botaoIniciar.classList.add('pressionado');
  setTimeout(() => {
    ir('perfil');
    const saindo = document.createElement('div');
    saindo.className = 'capa-caixa capa-saindo';
    saindo.setAttribute('aria-hidden', 'true');
    saindo.inert = true;
    saindo.innerHTML = ['cima', 'baixo', 'faixa']
      .map((parte) => `<div class="capa-parte capa-parte-${parte}">${capa()}</div>`)
      .join('');
    saindo.lastChild.addEventListener('animationend', () => saindo.remove());
    document.body.append(saindo);
  }, 2 * QUADRO);
}

/** Etapa 2: idade e sexo, os dois obrigatórios. */
function perfil() {
  return moldura({
    numero: NUMERO.perfil,
    titulo: 'Sobre você',
    apoio: 'Duas perguntas rápidas. Nada fica salvo.',
    cancelar: true,
    corpo: campoNumero('idade', 'Qual a sua idade?', 'anos') + pergunta('sexo', 'Sexo', SEXO, true),
  });
}

/** Menor de 18 anos: a triagem para sem nível (regra 3.5.1). Texto centralizado, exceção aprovada no guia. */
function encerrado() {
  return moldura({
    numero: NUMERO.encerrado,
    classe: 'encerrado',
    titulo: 'Triagem encerrada',
    corpo: `
      <p class="orientacao">Esta triagem é para pessoas com 18 anos ou mais.</p>
      <p class="apoio">Nenhum nível de alerta foi gerado e as respostas foram apagadas. Se estiver sentindo dor no peito agora, procure atendimento ou ligue <strong class="mono">192</strong>.</p>`,
    rodape: botao('Voltar ao início', 'limpar', 'escuro'),
  });
}

/** Etapa 3: sinais e sintomas (Fase 2, seções 3.2 e 3.3). As perguntas da dor só aparecem com "Sim". */
function sintomas() {
  const dor = PERGUNTAS_DOR.map(([campo, texto, opcoes]) =>
    pergunta(campo, texto, opcoes, campo === 'tempoDor' || campo === 'intensidade'),
  ).join('');
  return moldura({
    numero: NUMERO.sintomas,
    titulo: 'Como você está agora',
    cancelar: true,
    corpo: `
      ${pergunta('dorNoPeito', PERGUNTA_DOR, SIM_NAO)}
      <div class="condicional" data-se="dorNoPeito">
        ${dor}
        ${pergunta('irradiacao', PERGUNTA_IRRADIACAO, SIM_NAO)}
        <div data-se="irradiacao">${campoTexto('localIrradiacao', PERGUNTA_LOCAL, 'Opcional.')}</div>
      </div>
      ${PERGUNTAS_GERAIS.map(([campo, texto]) => pergunta(campo, texto, SIM_NAO)).join('')}
      ${pergunta('desmaio', PERGUNTA_DESMAIO, SIM_NAO_NAOSEI)}`,
  });
}

/** Etapa 4: fatores de risco. */
function fatores() {
  return moldura({
    numero: NUMERO.fatores,
    titulo: 'Fatores de risco',
    apoio: 'Se não souber, tudo bem: marque "Não sei".',
    cancelar: true,
    corpo: PERGUNTAS_FATORES.map(([campo, texto]) => pergunta(campo, texto, SIM_NAO_NAOSEI)).join(
      '',
    ),
  });
}

/**
 * Etapa 5: resumo com Editar em cada bloco e os três cenários escolhidos à mão.
 * O cenário não depende das respostas (Fase 2, seções 1.2 e 1.4).
 */
function revisao() {
  const blocos = resumo(respostas)
    .map(
      ({ titulo, etapa: alvo, linhas }) => `
      <section class="resumo">
        <div class="resumo-topo">
          <h2 class="rotulo-secao">${titulo}</h2>
          <button type="button" class="editar" data-acao="editar" data-etapa="${alvo}" aria-label="Editar ${titulo.toLowerCase()}">Editar</button>
        </div>
        <dl>${linhas.map(([rotulo, texto, campo]) => `<div><dt>${rotulo}</dt><dd${campo === 'idade' ? ' class="mono"' : ''}>${esc(texto)}</dd></div>`).join('')}</dl>
      </section>`,
    )
    .join('');
  const cenarios = CENARIOS.map(
    ([valor, titulo]) => `
      <label class="cenario cenario-${valor}">
        <input type="radio" name="cenario" value="${valor}" />
        <span><b>${titulo}</b><span class="cenario-nome">${valor}</span><span class="cenario-escolhido">Escolhido</span></span>
      </label>`,
  ).join('');
  return moldura({
    numero: NUMERO.revisao,
    titulo: 'Confira',
    apoio: 'Toque em Editar para corrigir uma resposta.',
    cancelar: true,
    corpo: `
      ${blocos}
      <fieldset class="pergunta cenarios" data-campo="cenario">
        <legend class="rotulo-secao">Cenário para demonstrar</legend>
        <p class="pergunta-apoio">Escolha manual para a demonstração. Não é uma classificação das suas respostas.</p>
        <div class="opcoes opcoes-coluna">${cenarios}</div>
        <p class="erro" id="cenario-erro" hidden></p>
      </fieldset>`,
    rodape: rodapePadrao('Ver cenário'),
  });
}

/**
 * Revisão → resultado. Ao escolher o cenário, as respostas são descartadas (Fase 2, seção 1.3).
 * "Ver cenário" inverte por 2 quadros antes de seguir (guia, seção 8).
 */
function verCenario(botaoVer) {
  respostas = {};
  if (movimentoReduzido()) return ir('resultado');
  botaoVer.classList.add('pressionado');
  setTimeout(() => ir('resultado'), 2 * QUADRO);
}

/** Etapa 6: o cenário escolhido na revisão, em tela inteira na cor (guia, seções 7 e 8). */
function resultado() {
  const titulo = CENARIOS.find(([valor]) => valor === cenario)[1];
  const cheio = cenario === 'vermelho';
  const ligar = cheio ? 'Ligar para o SAMU' : 'Emergência: SAMU';
  const tela = moldura({
    numero: NUMERO.resultado,
    classe: `resultado resultado-${cenario}`,
    simbolo: cenario === 'amarelo' ? 'tinta' : 'papel',
    rotulo: `Cenário demonstrativo · ${cenario[0].toUpperCase()}${cenario.slice(1)}`,
    titulo,
    corpo: `
      <p class="orientacao">${ORIENTACAO[cenario]}</p>
      ${cenario === 'verde' ? '' : `<a class="ligar${cheio ? ' ligar-cheio' : ''}" href="tel:192">${ligar} <span class="mono">192</span></a>`}
      <div class="aviso"><p class="aviso-rotulo">Não é diagnóstico</p><p>${AVISO_DIAGNOSTICO}</p></div>
      <div class="aviso"><p class="aviso-rotulo">Cenário demonstrativo</p><p>${AVISO_CENARIO}</p></div>
      <p class="apagadas">Suas respostas já foram apagadas.</p>`,
    rodape:
      botao('Encerrar', 'limpar', 'secundario') +
      `<button type="button" class="botao botao-${cheio ? 'secundario' : 'escuro'} nova" data-acao="novaTriagem">Iniciar nova triagem</button>`,
  });
  return movimentoReduzido() ? tela : tela + preparo();
}

/**
 * "Preparando o cenário" (guia, seção 8): o coração enche de ultramar, vira a cor do cenário,
 * a cor toma o papel e a folha sobe rasgando. Só decoração: o resultado já está na tela por baixo.
 */
function preparo() {
  return `
    <div class="preparo resultado-${cenario}" aria-hidden="true">
      <div class="preparo-folha">
        <div class="cabecalho">
          <span class="marca"><img class="marca-simbolo" src="img/simbolo-pequeno-ultramar.svg" alt="" />Meu coração é tecnológico</span>
          <span class="mono">05/06</span>
        </div>
        <div class="corpo">
          <p class="preparo-titulo">Preparando o cenário</p>
          <p class="apoio">Cenário escolhido na revisão.</p>
          <div class="preparo-coracao">
            <div class="preparo-nivel"><div class="preparo-agua"></div></div>
            <div class="preparo-mancha"></div>
          </div>
        </div>
      </div>
      <img class="preparo-rasgo" src="img/texturas/borda-rasgo-${cenario}.png" alt="" />
    </div>`;
}

const TELAS = {
  inicio: () => `<div class="capa-caixa">${capa()}</div>`,
  perfil,
  encerrado,
  sintomas,
  fatores,
  revisao,
  resultado,
};

/** Validação de cada etapa: devolve { campo: mensagem }. Etapa sem entrada não tem campo obrigatório. */
const ERROS = {
  perfil: errosPerfil,
  sintomas: errosSintomas,
  fatores: errosFatores,
  revisao: () => (cenario ? {} : { cenario: MSG.cenario }),
};

/* ---------- Estado → tela ---------- */

/** Desenha a etapa do zero: volta ao topo e leva o foco ao título, para o leitor de tela anunciar a tela. */
function ir(nova) {
  etapa = nova;
  tentou = false;
  app.innerHTML = TELAS[etapa]();
  sincronizar();
  scrollTo(0, 0);
  app.querySelector('h1[tabindex]')?.focus();
}

/** Deixa a tela igual ao estado: opções marcadas, perguntas condicionais e erros. Não redesenha, então o foco fica onde está. */
function sincronizar() {
  for (const bloco of app.querySelectorAll('[data-se]'))
    bloco.hidden = respostas[bloco.dataset.se] !== 'sim';

  for (const input of app.querySelectorAll('input[name]')) {
    const valor = input.name === 'cenario' ? cenario : respostas[input.name];
    if (input.type === 'radio') input.checked = valor === input.value;
    else if (input.value !== String(valor ?? '')) input.value = valor ?? '';
  }

  const erros = tentou && ERROS[etapa] ? ERROS[etapa](respostas) : {};
  for (const bloco of app.querySelectorAll('[data-campo]')) {
    const p = bloco.querySelector('.erro');
    if (!p) continue;
    const msg = erros[bloco.dataset.campo];
    const alvo = bloco.matches('fieldset') ? bloco : bloco.querySelector('input');
    bloco.classList.toggle('com-erro', Boolean(msg));
    p.hidden = !msg;
    p.textContent = msg ?? '';
    if (msg) alvo.setAttribute('aria-describedby', p.id);
    else alvo.removeAttribute('aria-describedby');
    if (alvo.matches('input')) alvo.toggleAttribute('aria-invalid', Boolean(msg));
  }
}

/** Apaga respostas e cenário e volta para a tela inicial (Fase 2, seção 1.3). */
function limparTudo() {
  respostas = {};
  cenario = null;
  document.querySelector('.capa-saindo')?.remove();
  ir('inicio');
}

function voltar() {
  // Voltar da primeira pergunta é voltar ao início, e isso descarta tudo.
  if (etapa === 'perfil') return limparTudo();
  ir(ORDEM[ORDEM.indexOf(etapa) - 1]);
}

function continuar(botaoContinuar) {
  const erros = ERROS[etapa]?.(respostas) ?? {};
  if (Object.keys(erros).length) {
    tentou = true;
    sincronizar();
    // Foco na primeira pergunta com erro: o leitor de tela lê a mensagem.
    app.querySelector('.com-erro input')?.focus();
    return;
  }
  if (etapa === 'perfil' && menorDeIdade(respostas)) {
    respostas = {};
    return ir('encerrado');
  }
  if (etapa === 'revisao') return verCenario(botaoContinuar);
  ir(ORDEM[ORDEM.indexOf(etapa) + 1] ?? 'inicio');
}

function novaTriagem() {
  limparTudo();
  ir('perfil');
}

/** Ações dos botões, pelo data-acao. */
const ACOES = {
  iniciar,
  voltar,
  continuar,
  novaTriagem,
  limpar: limparTudo,
  editar: (botaoEditar) => ir(botaoEditar.dataset.etapa),
};

// A folha do "Preparando o cenário" sai da tela quando termina de subir.
app.addEventListener('animationend', (e) => {
  if (e.animationName === 'preparo-sobe') e.target.remove();
});

/** Guarda a resposta em memória e ajusta a tela. */
function responder(mudanca) {
  Object.assign(respostas, mudanca);
  sincronizar();
}

// Campos de texto: a cada tecla. A idade fica só com dígitos.
app.addEventListener('input', ({ target }) => {
  if (!target.name || target.type === 'radio') return;
  responder({
    [target.name]: target.name === 'idade' ? soDigitos(target.value) : target.value || undefined,
  });
});

app.addEventListener('change', ({ target }) => {
  if (target.type !== 'radio') return;
  const { name, value } = target;
  if (name === 'cenario') {
    cenario = value;
    return sincronizar();
  }
  responder(
    name === 'dorNoPeito' || name === 'irradiacao' ? mudancaDor(name, value) : { [name]: value },
  );
});

app.addEventListener('click', (e) => {
  const alvo = e.target.closest('[data-acao]');
  if (alvo) ACOES[alvo.dataset.acao](alvo);
});

// Sair da página apaga tudo (regra 3.5.8). Se o navegador guardar a página no cache e ela voltar
// pelo Voltar/Avançar, o pageshow apaga de novo: nenhuma resposta antiga reaparece.
addEventListener('pagehide', limparTudo);
addEventListener('pageshow', (e) => e.persisted && limparTudo());

// Sem internet depois do primeiro carregamento (#13). Aberto direto do arquivo, não há service worker;
// se o registro falhar, o app segue igual, só não funciona offline.
if ('serviceWorker' in navigator && location.protocol !== 'file:')
  navigator.serviceWorker.register('sw.js').catch(() => {});

ir('inicio');
