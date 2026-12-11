import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, extname, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

// Arquivos do app (HTML, CSS e JS), fora de test/, docs/, specs/ e pastas ocultas.
const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const IGNORAR = new Set(['test', 'docs', 'specs', 'node_modules']);

function arquivosDoApp(dir = RAIZ, exts = ['.html', '.css', '.js']) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith('.') || IGNORAR.has(e.name)) return [];
    const caminho = join(dir, e.name);
    if (e.isDirectory()) return arquivosDoApp(caminho, exts);
    return exts.includes(extname(e.name)) ? [caminho] : [];
  });
}

const ler = (caminho) => readFileSync(caminho, 'utf8');

// Constituição: nada é guardado e nada sai pela rede depois do carregamento.
// Exceção: o service worker (sw.js, issue #13) usa fetch() para atualizar o cache dos arquivos do site.
const PROIBIDO = [
  ['localStorage', /\blocalStorage\b/],
  ['sessionStorage', /\bsessionStorage\b/],
  ['indexedDB', /\bindexedDB\b/],
  ['cookies', /document\.cookie/],
  ['console', /\bconsole\s*\./],
  ['fetch', /\bfetch\s*\(/],
  ['XMLHttpRequest', /\bXMLHttpRequest\b/],
  ['sendBeacon', /\bsendBeacon\b/],
  ['WebSocket', /\bWebSocket\b/],
  ['history/URL com respostas', /\b(pushState|replaceState)\s*\(|location\.(search|hash)\s*=/],
];

test('regras: o app não guarda respostas nem usa rede ou console', () => {
  for (const arquivo of arquivosDoApp(RAIZ, ['.html', '.js'])) {
    const texto = ler(arquivo);
    for (const [nome, padrao] of PROIBIDO) {
      if (nome === 'fetch' && relative(RAIZ, arquivo) === 'sw.js') continue;
      assert.doesNotMatch(texto, padrao, `${relative(RAIZ, arquivo)} usa ${nome}`);
    }
  }
});

test('regras: nenhum script, estilo ou fonte vem de fora', () => {
  const externo = /(<script[^>]+src|<link[^>]+href|url\()\s*=?\s*["']?(https?:)?\/\//i;
  for (const arquivo of arquivosDoApp()) {
    assert.doesNotMatch(ler(arquivo), externo, `${relative(RAIZ, arquivo)} carrega algo de fora`);
  }
});

test('regras: todo url() do CSS aponta para um arquivo que existe', () => {
  for (const arquivo of arquivosDoApp(RAIZ, ['.css'])) {
    for (const [, alvo] of ler(arquivo).matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
      if (alvo.startsWith('data:')) continue;
      const caminho = resolve(dirname(arquivo), alvo.split(/[?#]/)[0]);
      assert.ok(existsSync(caminho), `${relative(RAIZ, arquivo)}: ${alvo} não existe`);
    }
  }
});

const INDEX = join(RAIZ, 'index.html');
const semIndex = !existsSync(INDEX) && 'index.html ainda não existe (issue #2)';

test('smoke: index.html em pt-BR, pronto para celular', { skip: semIndex }, () => {
  const html = ler(INDEX);
  assert.match(html, /<html[^>]+lang=["']pt-BR["']/);
  assert.match(html, /<meta[^>]+name=["']viewport["']/);
});

test('smoke: todo arquivo local que o index.html carrega existe', { skip: semIndex }, () => {
  const html = ler(INDEX);
  for (const [, alvo] of html.matchAll(/(?:src|href)=["']([^"'#]+)["']/g)) {
    if (/^(https?:|mailto:|tel:|data:)/.test(alvo)) continue;
    assert.ok(existsSync(join(RAIZ, alvo.split('?')[0])), `${alvo} não existe`);
  }
});

test('smoke: o app mostra o número do SAMU (192)', { skip: semIndex }, () => {
  const textos = arquivosDoApp(RAIZ, ['.html', '.js']).map(ler).join('\n');
  assert.match(textos, /\b192\b/);
});

test('regras: sair da página e voltar pelo cache do navegador apagam as respostas (#9)', () => {
  const app = ler(join(RAIZ, 'js/app.js'));
  assert.match(app, /addEventListener\('pagehide', limparTudo\)/);
  assert.match(app, /addEventListener\('pageshow', \(e\) => e\.persisted && limparTudo\(\)\)/);
  // limparTudo zera respostas e cenário antes de voltar ao início.
  const limpar = app.slice(app.indexOf('function limparTudo'), app.indexOf('function voltar'));
  assert.match(limpar, /respostas = \{\};/);
  assert.match(limpar, /cenario = null;/);
  assert.doesNotMatch(limpar, /addEventListener/, 'os ouvintes da página ficam fora de limparTudo');
});

test('regras: o service worker guarda todos os arquivos que o app usa (#13)', () => {
  const lista = [
    ...ler(join(RAIZ, 'sw.js'))
      .match(/const ARQUIVOS = \[([\s\S]*?)\];/)[1]
      .matchAll(/'([^']+)'/g),
  ].map((m) => m[1]);
  for (const arquivo of lista)
    assert.ok(existsSync(join(RAIZ, arquivo)), `sw.js lista ${arquivo}, que não existe`);

  // O que o app carrega: src/href do index.html, url() dos CSS e caminhos img/... dos scripts.
  const usados = new Set();
  for (const [, alvo] of ler(INDEX).matchAll(/(?:src|href)=["']([^"'#]+)["']/g)) usados.add(alvo);
  for (const css of arquivosDoApp(RAIZ, ['.css'])) {
    for (const [, alvo] of ler(css).matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
      if (!alvo.startsWith('data:')) usados.add(relative(RAIZ, resolve(dirname(css), alvo)));
    }
  }
  // Nos scripts, caminhos montados com o símbolo ou o cenário valem para cada variação.
  const VARIACOES = {
    simbolo: ['ultramar', 'papel', 'tinta'],
    cenario: ['verde', 'amarelo', 'vermelho'],
  };
  for (const [alvo] of ler(join(RAIZ, 'js/app.js')).matchAll(
    /img\/[\w\-/]*(?:\$\{\w+\})?[\w\-/]*\.(?:svg|png)/g,
  )) {
    const variavel = alvo.match(/\$\{(\w+)\}/)?.[1];
    for (const v of variavel ? VARIACOES[variavel] : [alvo])
      usados.add(variavel ? alvo.replace(`\${${variavel}}`, v) : v);
  }
  for (const usado of usados) assert.ok(lista.includes(usado), `${usado} falta na lista do sw.js`);
});

// Com duração de 1ms e step-end, o Chrome terminava a animação em 0,999… e o coração ficava ultramar.
test('preparo: o coração troca para a cor do cenário de forma instantânea', () => {
  const css = ler(join(RAIZ, 'css', 'resultado.css'));
  assert.match(css, /preparo-troca 0s var\(--cheio\) forwards/);
  assert.match(css, /@keyframes preparo-troca \{\s*to \{\s*background: var\(--c\);/);
});
