/*
 * Service worker (issue #13): guarda só os arquivos do site, para a triagem funcionar sem internet
 * depois do primeiro carregamento. Respostas nunca passam por aqui: ficam em memória no js/app.js.
 * Arquivo novo no app entra na lista abaixo (o teste confere).
 */
'use strict';

const CACHE = 'triagem-v1';
const ARQUIVOS = [
  './',
  'index.html',
  'css/tokens.css',
  'css/estilo.css',
  'css/capa.css',
  'css/resultado.css',
  'js/textos.js',
  'js/fluxo.js',
  'js/app.js',
  'fontes/big-shoulders-display-latin-900-normal.woff2',
  'fontes/instrument-serif-latin-400-italic.woff2',
  'fontes/atkinson-hyperlegible-next-latin-400-normal.woff2',
  'fontes/atkinson-hyperlegible-next-latin-700-normal.woff2',
  'fontes/atkinson-hyperlegible-mono-latin-400-normal.woff2',
  'fontes/atkinson-hyperlegible-mono-latin-700-normal.woff2',
  'img/favicon.svg',
  'img/fametro-icone-papel.svg',
  'img/simbolo-papel.svg',
  'img/simbolo-pequeno-ultramar.svg',
  'img/simbolo-pequeno-papel.svg',
  'img/simbolo-pequeno-tinta.svg',
  'img/texturas/fundo-capa.png',
  'img/texturas/papel-faixa.webp',
  'img/texturas/azul.jpg',
  'img/texturas/sublinhado.png',
  'img/texturas/borda-rasgo-verde.png',
  'img/texturas/borda-rasgo-amarelo.png',
  'img/texturas/borda-rasgo-vermelho.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ARQUIVOS))
      .then(() => self.skipWaiting()),
  );
});

// Versão nova do CACHE apaga as antigas.
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((nomes) =>
        Promise.all(nomes.filter((nome) => nome !== CACHE).map((nome) => caches.delete(nome))),
      )
      .then(() => self.clients.claim()),
  );
});

// Responde do cache na hora (o sinal na rua pode ser ruim) e atualiza o cache pela rede em segundo plano:
// com internet, a visita seguinte já vem com os arquivos novos.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const daRede = fetch(e.request).then(async (resposta) => {
    if (resposta.ok) await (await caches.open(CACHE)).put(e.request, resposta.clone());
    return resposta;
  });
  e.waitUntil(daRede.catch(() => {}));
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((guardado) => guardado || daRede),
  );
});
