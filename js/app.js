/*
 * Triagem só no navegador (plano B). Etapa e respostas ficam só nas variáveis abaixo, em memória (RNF02):
 * nada fica guardado no navegador nem vai para a URL.
 */
'use strict';

const app = document.getElementById('app');

/** Etapas da Fase 2, seção 1.2, na ordem do Continuar. 'encerrado' é o fim para menores de 18 anos. */
const ORDEM = ['inicio', 'perfil', 'sintomas', 'fatores', 'revisao', 'resultado'];
const NUMERO = { inicio: 1, perfil: 2, sintomas: 3, fatores: 4, revisao: 5, resultado: 6, encerrado: 2 };
const TOTAL = 6;
const QUADRO = 1000 / 12; // stop motion a 12 quadros por segundo (guia, seção 8)

let etapa = 'inicio';
let respostas = {};
/** Cenário escolhido à mão na revisão: verde, amarelo ou vermelho. */
let cenario = null;
/** Erros só aparecem depois de tocar em Continuar. */
let tentou = false;

const movimentoReduzido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Peças das telas (guia, seções 6 e 7) ---------- */

function botao(texto, acao, variante = 'principal') {
  return `<button type="button" class="botao botao-${variante}" data-acao="${acao}">${texto}</button>`;
}

/** Rodapé padrão: Voltar (contorno) e Continuar (ultramar). */
const rodapePadrao = (continuar = 'Continuar') => botao('Voltar', 'voltar', 'secundario') + botao(continuar, 'continuar');

/**
 * Estrutura das telas internas: cabeçalho, progresso, corpo e rodapé. A faixa de teste fica no index.html.
 * O símbolo é <img> e não máscara de CSS: máscara não carrega quando o index.html abre direto do arquivo.
 */
function moldura({ numero, titulo, rotulo = '', apoio = '', corpo = '', rodape = rodapePadrao(), classe = '', cancelar = false, simbolo = 'ultramar' }) {
  const segmentos = Array.from({ length: TOTAL }, (_, i) =>
    i + 1 < numero ? '<i class="feito"></i>' : i + 1 === numero ? '<i class="atual"></i>' : '<i></i>',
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

/** Lugar de uma tela que ainda não existe. Sai quando a issue da tela for resolvida. */
function emConstrucao(titulo, issue) {
  return () =>
    moldura({
      numero: NUMERO[etapa],
      titulo,
      apoio: `Esta etapa ainda está em construção (issue #${issue}).`,
    });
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
  if (movimentoReduzido()) return ir('perfil');
  botaoIniciar.classList.add('pressionado');
  setTimeout(() => {
    ir('perfil');
    const saindo = document.createElement('div');
    saindo.className = 'capa-caixa capa-saindo';
    saindo.setAttribute('aria-hidden', 'true');
    saindo.inert = true;
    saindo.innerHTML = ['cima', 'baixo', 'faixa'].map((parte) => `<div class="capa-parte capa-parte-${parte}">${capa()}</div>`).join('');
    saindo.lastChild.addEventListener('animationend', () => saindo.remove());
    document.body.append(saindo);
  }, 2 * QUADRO);
}

const TELAS = {
  inicio: () => `<div class="capa-caixa">${capa()}</div>`,
  perfil: emConstrucao('Sobre você', 4),
  sintomas: emConstrucao('Como você está agora', 5),
  fatores: emConstrucao('Fatores de risco', 6),
  revisao: emConstrucao('Confira', 7),
  resultado: emConstrucao('Resultado', 8),
};

/** Validação de cada etapa: devolve { campo: mensagem }. Etapa sem entrada não tem campo obrigatório. */
const ERROS = {};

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
  for (const bloco of app.querySelectorAll('[data-se]')) bloco.hidden = respostas[bloco.dataset.se] !== 'sim';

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

function continuar() {
  const erros = ERROS[etapa]?.(respostas) ?? {};
  if (Object.keys(erros).length) {
    tentou = true;
    sincronizar();
    // Foco na primeira pergunta com erro: o leitor de tela lê a mensagem.
    app.querySelector('.com-erro input')?.focus();
    return;
  }
  ir(ORDEM[ORDEM.indexOf(etapa) + 1] ?? 'inicio');
}

/** Ações dos botões, pelo data-acao. */
const ACOES = { iniciar, voltar, continuar, limpar: limparTudo };

app.addEventListener('click', (e) => {
  const alvo = e.target.closest('[data-acao]');
  if (alvo) ACOES[alvo.dataset.acao](alvo);
});

ir('inicio');
