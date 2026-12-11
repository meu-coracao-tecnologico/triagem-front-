# triagem-front-

Interface web do sistema de triagem cardiovascular **Meu Coração é Tecnológico** (FAMETRO). Esta é a **versão original (plano B)**: HTML, CSS e JavaScript puros, tudo roda no navegador, sem servidor, sem dependência e sem build. Nenhuma resposta fica guardada e o app não emite diagnóstico.

O participante vê só cenários de resultado escolhidos à mão na revisão (Fase 2 v2.0, seções 1.4 e 1.5). A Matriz de Decisão v1 fica no [triagem-motor](https://github.com/meu-coracao-tecnologico/triagem-motor) e não é usada aqui.

## Como rodar

Abra o `index.html` direto no navegador, ou sirva a pasta:

```bash
npx serve .
```

Teste no modo celular das ferramentas do navegador, a partir de 320px de largura.

```bash
node --test                           # regras (sem storage, sem rede) e smoke do index.html
node --test --test-name-pattern=smoke # só o smoke
npx prettier@3.10.2 --write .         # formata o código
npx oxlint@1.97.0 --deny-warnings     # lint
```

Os testes usam só o Node 22. O CI confere formatação e lint e roda `node --test` a cada push na `main` e em todo PR.

## Estrutura

```
index.html        faixa de teste e #app, onde as telas são desenhadas
css/tokens.css    cores, fontes, espaços e tempos (carregue antes do resto)
css/estilo.css    base, componentes, moldura das telas e revisão
css/capa.css      capa (tela inicial) e a animação do Começar
css/resultado.css resultado na cor do cenário e o "Preparando o cenário"
js/textos.js      perguntas, opções, orientações e avisos (textos da Fase 2)
js/fluxo.js       validação, regra de idade e resumo da revisão (testados em test/)
js/app.js         etapas, respostas em memória, navegação e limparTudo()
sw.js             service worker: guarda os arquivos do site para funcionar sem internet
fontes/  img/     fontes (OFL), logo e texturas da marca
docs/             guia de design e branding
specs/            spec, plano e tarefas (Spec Kit)
```

## Regras visuais

Valem para todas as telas. Detalhes no [guia de design e branding](docs/guia-de-design.md).

- Sem sombras: hierarquia só por contraste de fundo e bordas sólidas de 1px.
- Sem gradientes, glassmorphism ou backdrop-blur.
- Cantos com raio de no máximo 4px.
- Sem emojis em títulos, rótulos e botões; sem ícones dentro de círculos coloridos; sem ilustrações decorativas.
- Texto alinhado à esquerda; nada centralizado com mais de 2 linhas (exceção aprovada: "Triagem encerrada").
- Espaçamentos múltiplos de 8px (8, 16, 24, 48, 96).
- Um único ponto focal por tela; o secundário perde contraste, não ganha tamanho.
- Fonte monoespaçada para números, idades, datas e etapas.
- Cor de destaque em no máximo 10% da tela; verde, amarelo e vermelho só na revisão e no resultado.
- Hover seco (120ms ease-out) por inversão de cor ou cor de borda; sem scale.
- Focus visível: outline de 2px na cor de destaque, com offset de 2px.
- Mensagens de erro e de estado vazio em linguagem direta.

## Design

- [Guia de design e branding](docs/guia-de-design.md): essência, cores, tipografia, logo, layout, componentes e motion.
- `css/tokens.css`: cores, fontes, espaçamentos e tempos de animação. Mude um valor lá, nunca direto nas telas.
- `fontes/`: Big Shoulders Display, Instrument Serif e Atkinson Hyperlegible Next e Mono (licença OFL), servidas pelo próprio site.
- `img/`: logo, favicon, ícone de app e texturas da capa.
