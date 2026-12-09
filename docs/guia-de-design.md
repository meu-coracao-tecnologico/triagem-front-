# Guia de design e branding

**Meu Coração é Tecnológico** · FAMETRO · Extensão · v2.0 · 09/12/2026

> A triagem do coração que a FAMETRO leva para a rua: legível no sol, para qualquer adulto, sem guardar nenhuma resposta.

Este guia vale para os dois fronts (`triagem-front-` e `triagem-front-api`). Leia antes de montar qualquer tela. Os valores já estão em código: veja a seção 11.

---

## 1. Essência

**Missão.** Ajudar adultos nas ações de saúde da FAMETRO a reconhecer cedo sinais de alerta do coração e saber o que fazer, em poucos minutos, sem guardar nenhuma resposta.

| Valor | Na prática |
|---|---|
| Clareza | Uma pergunta por vez, palavras do dia a dia, nenhum termo médico sem explicação. |
| Honestidade | O app nunca dá diagnóstico e sempre diz o próprio limite. |
| Privacidade | Nenhuma resposta fica guardada, nem no celular nem no servidor (LGPD). |
| Acesso | Dá para ler no sol, com letra grande, por qualquer adulto. |
| Agir a tempo | Quando o cenário é sério, a orientação é direta: procure atendimento, ligue 192. |

**Público.** Quem responde: adultos de 18 anos ou mais que passam pela ação de extensão, inclusive pessoas mais velhas e com pouca familiaridade com celular. Quem conduz: estudantes da equipe, segurando o celular. Quem avalia: docente orientador e banca (18/12/2026).

**Tom de voz.** Direto, calmo e respeitoso. Fala com "você", em frases curtas.

| É | Não é |
|---|---|
| "Procure atendimento imediato." | "Atenção!!! Você pode estar infartando!" |
| "Responda esta pergunta para continuar." | "Ops! Parece que você esqueceu algo" |
| "Este resultado é educativo e não substitui avaliação médica." | "Fique tranquilo, está tudo bem com você." |
| "Você está com dor no peito agora?" | "Apresenta precordialgia no momento?" |

## 2. Estilo

**Pôster suíço na capa, ficha calma no resto.** A capa é o único momento de pôster (nome grande condensado, frase em serifa itálica, papel rasgado). Daqui em diante as telas são calmas: papel, tinta, um destaque ultramar, uma pergunta por vez.

Regras fixas (valem para tudo):

- Sem sombra, sem gradiente, sem glassmorphism. Hierarquia só por contraste de fundo e borda sólida de 1px.
- Cantos até 4px.
- Sem emoji, sem ícone dentro de círculo colorido, sem ilustração de enfeite.
- Texto alinhado à esquerda. Exceção aprovada: a tela "Triagem encerrada" (seção 7).
- Espaçamento só em 8, 16, 24, 48 e 96px.
- Um único ponto focal por tela. O secundário perde contraste, não ganha tamanho.
- Fonte mono para números, datas, IDs e tags.
- Ultramar em no máximo 10% da tela (a capa é a exceção: pôster).
- Vermelho nunca é cor de marca. Vermelho significa emergência.

## 3. Cores

| Token | HEX | Uso | Contraste |
|---|---|---|---|
| `papel` | `#F4F2ED` | Fundo de todas as telas | |
| `tinta` | `#111111` | Texto, botão principal escuro, faixa de teste | 16,9:1 no papel |
| `tinta-2` | `#55524C` | Texto de apoio | 7,0:1 no papel |
| `linha` | `#BDB8AE` | Divisórias, segmentos de progresso a fazer (decoração) | 1,8:1 |
| `marca` (ultramar) | `#2B35C8` | Capa, progresso atual, opção marcada, botão Continuar, links, foco | 7,7:1 no papel e com papel por cima |
| `marca-claro` | `#E4E6FA` | Fundo de apoio raro | tinta por cima 15,3:1 |
| `verde` | `#1C6B3C` | Só cenário verde | papel por cima 5,8:1 |
| `amarelo` | `#F0C419` | Só cenário amarelo, texto sempre em tinta | tinta por cima 11,3:1 |
| `vermelho` | `#B3261E` | Só cenário vermelho | papel por cima 5,8:1 |

As cores de cenário (verde, amarelo, vermelho) aparecem **só** na revisão (botões de cenário) e no resultado. Nunca em erro, aviso ou marca. A cor nunca fala sozinha: o nome do cenário sempre aparece escrito.

Ponto de atenção: no resultado vermelho, o botão "Ligar para o SAMU 192" é tinta sobre vermelho (2,9:1 entre botão e fundo). O texto dele tem 16,9:1, então a leitura está garantida; se a banca pedir 3:1 para o contorno do componente, basta uma borda de 1px em papel.

## 4. Tipografia

Todas as fontes têm licença aberta (SIL OFL) e são servidas pelo próprio site, sem requisição externa (LGPD).

| Papel | Fonte | Peso | Onde |
|---|---|---|---|
| Nome e títulos | Big Shoulders Display | 900, caixa-alta, `letter-spacing: -0.03em` | Nome na capa, título de cada tela, título do resultado |
| Frase | Instrument Serif | 400 itálico | Frase da capa, o "é" do nome |
| Texto | Atkinson Hyperlegible Next | 400 e 700 | Perguntas, opções, orientações, botões |
| Números e rótulos | Atkinson Hyperlegible Mono | 400 e 700 | Idade, 192, 01/06, tags, faixa de teste |

Tamanhos no celular (360px de largura):

| Uso | Tamanho / entrelinha |
|---|---|
| Título de tela | 44px / 0.92 |
| Título do resultado | 48px / 0.92 |
| Pergunta | 17px negrito / 1.3 |
| Texto de orientação | 19px / 1.45 |
| Texto de apoio | 16px / 1.45 |
| Opção e botão | 16 a 17px |
| Rótulo mono | 11 a 12px, `letter-spacing: 0.06em` a `0.1em` |

Nota: a referência de fonte para o nome era a GC Grind Condensed (paga). A Big Shoulders Display é a alternativa livre mais próxima e é a fonte oficial enquanto ninguém comprar a licença.

## 5. Logo

O símbolo é um coração anatômico cheio, com as coronárias vazadas. Na capa, ele fica colado à direita de **MEU**, com a base na linha do nome.

| Arquivo | Uso |
|---|---|
| `simbolo-ultramar.svg`, `simbolo-papel.svg`, `simbolo-tinta.svg` | Versão principal, 40px ou mais |
| `simbolo-pequeno-*.svg` | Versão pequena, de 16 a 39px (sem as veias finas) |
| `favicon.svg` | Aba do navegador |
| `icone-app.svg` | Ícone de app e atalho na tela inicial |

Regras:

- Só três cores: ultramar, papel ou tinta. Nunca nas cores de cenário fora da animação do resultado.
- Área de proteção: 1/4 da altura do símbolo em volta.
- Mínimo: 40px para a principal, 16px para a pequena.
- Nome e coração em cor sólida, sem textura, sem inclinação, sem sombra.
- No cabeçalho das telas: símbolo pequeno (20px) + "MEU CORAÇÃO É TECNOLÓGICO" em Big Shoulders 16px.

## 6. Layout

- Base: celular de 360 × 740. A tela cresce até 560px de largura no máximo, alinhada à esquerda.
- Margem lateral de 16px nas telas; 32px na capa.
- Alvo de toque de 48px no mínimo; botões principais com 56px.
- Rodapé fixo com os botões, separado por linha de 1px.

Estrutura de toda tela interna, de cima para baixo:

1. **Faixa de teste** (28px, tinta, texto papel em mono 11px negrito): "VERSÃO DE TESTE · NÃO USE PARA DIAGNÓSTICO". Uma linha só.
2. **Cabeçalho**: símbolo pequeno + nome à esquerda, etapa "0N/06" em mono à direita.
3. **Progresso**: 6 segmentos de 4px com 4px de vão. Feito = tinta, atual = ultramar, a fazer = linha.
4. **Corpo**: título, apoio, perguntas.
5. **Rodapé**: Voltar (contorno tinta) + Continuar (ultramar cheio).

## 7. Componentes e telas

![Telas](marca/telas.png)

![Capa em loop](marca/capa-loop.gif) ![Começar](marca/comecar.gif)

| Componente | Como é |
|---|---|
| Opção (Sim / Não / Não sei) | 48px, borda 1px tinta, raio 4px. Marcada = inverte para ultramar cheio com texto papel. |
| Pergunta condicional | Aparece só depois do "Sim", com traço ultramar de 2px à esquerda. |
| Campo de número | 56px, borda 1px tinta, número em mono 22px. |
| Erro | Só depois de tocar em Continuar. Texto direto em negrito com marcador "!" em tinta. Sem vermelho. |
| Aviso "Não é diagnóstico" | Caixa com borda 1px, rótulo mono, texto 15px. Em toda tela de resultado. |
| Botões de cenário (revisão) | Botão inteiro na cor do cenário, nome do cenário em mono à direita. O escolhido ganha contorno de 2px em tinta (2px de afastamento) e a etiqueta "ESCOLHIDO". Aviso: "Escolha manual para a demonstração. Não é uma classificação das suas respostas." |
| Resultado | Tela inteira na cor do cenário. Texto papel no verde e no vermelho, tinta no amarelo. Rótulo "CENÁRIO DEMONSTRATIVO · COR", título grande, orientação da tabela 3.4 do PDF da Fase 2. |
| Ligar para o SAMU 192 | No vermelho, é o único botão cheio (tinta, 64px, 192 em mono 26px). No amarelo, aparece em contorno, como secundário. |
| Triagem encerrada (menos de 18) | Textos centralizados na tela (exceção aprovada). Sem nível. Botão "Voltar ao início". |

Hover: 120ms ease-out, só inversão de cor ou cor de borda, nunca `scale`. Foco: `outline: 2px solid` ultramar com `outline-offset: 2px`.

## 8. Motion

Toda animação é em **stop motion a 12 quadros por segundo** (cada estado dura 83ms), com uma leve tremida de papel mexido à mão. Nada é suave e contínuo, exceto o hover.

### Capa (loop de 2 s)

Só o **coração** e o **papel do fundo** se mexem. Letras, frase, sublinhado, cabeçalho e o botão Começar ficam parados.

- Papel: alterna entre 3 posições (deslocamento de até 1,5px e giro de até 0,35°), trocando a cada 2 quadros.
- Coração: treme a cada quadro (até 2,2px e 5°) e bate 2 vezes por volta (escala 1,14 → 1,06 → 1,10 → 1,02 → 1).

### Começar

1. O botão inverte por 2 quadros: o fundo some e ficam o texto e a borda em papel.
2. A capa se parte pelo próprio rasgo, em 750ms com aceleração (cúbica):
   - a faixa de papel com a frase sai pela esquerda;
   - a parte de cima sobe;
   - a parte de baixo desce, levando o botão.
3. Por baixo aparece "Sobre você".

### Resultado

1. "Ver cenário" inverte por 2 quadros.
2. Tela "Preparando o cenário": o coração da logo, centralizado, enche de ultramar de baixo para cima em 1,1s, em degraus, com a linha do nível tremendo.
3. Cheio, segura 2 quadros e troca para a cor do cenário.
4. A cor sai do coração e toma o papel em 500ms (mancha que cresce aos trancos).
5. A folha, já na cor, sobe rasgando em 750ms (borda rasgada com a fibra branca à mostra) e revela o resultado na tela cheia.

O 192 aparece cerca de 3,1s depois do toque.

### Movimento reduzido

Com `prefers-reduced-motion: reduce`, nada se mexe: a capa fica parada, o Começar troca de tela direto e o resultado aparece na hora, sem a tela de carregar.

### Implementação

Use os tokens `--quadro` (83ms) e as durações da seção 11. Os degraus vêm de `animation-timing-function: steps(n)`, com `n` = duração ÷ 83ms. A tremida é uma lista fixa de 3 a 6 posições em `@keyframes`, nunca `Math.random()` a cada quadro. Os vídeos de referência estão em `docs/marca/`.

![Resultado em stop motion](marca/resultado-stopmotion.gif)

## 9. Imagens e texturas

- O fundo da capa é papel ultramar com um rasgo que revela papel claro. A textura e a borda rasgada vêm de foto de papel real, recolorida (escuro → ultramar, claro → papel). Nunca imite textura, rasgo ou grão com filtro de CSS ou SVG (`feTurbulence`, `displacement`): o resultado fica pixelado.
- Arquivos: `fundo-capa.png` (fundo inteiro da capa, 4x), `borda-rasgo-*.png` (borda da folha que sobe no resultado, uma por cor) e `sublinhado.png`.
- Origem: recortes das referências visuais 08 (sublinhado) e 09 (papel rasgado), de terceiros e sem licença conhecida. A equipe decidiu publicá-los assim em 09/12/2026.
- O sublinhado de "nenhuma" é traço feito à mão, em ultramar.
- Fotos de pessoas, ilustrações e ícones decorativos não entram.

## 10. Acessibilidade

- Contraste mínimo de 4,5:1 em todo texto (tabela da seção 3).
- Cor nunca é a única informação: o nome do cenário sempre aparece escrito.
- Alvos de toque de 48px ou mais, com 8px entre eles.
- Foco sempre visível (2px ultramar, afastamento de 2px).
- Erro em texto, ligado ao campo por `aria-describedby`.
- Movimento reduzido respeitado (seção 8).

## 11. Tokens em código

| Grupo | Tokens |
|---|---|
| Cores | `--cor-papel`, `--cor-tinta`, `--cor-tinta-2`, `--cor-linha`, `--cor-marca`, `--cor-marca-claro`, `--cor-verde`, `--cor-amarelo`, `--cor-vermelho` |
| Fontes | `--fonte-nome`, `--fonte-frase`, `--fonte-texto`, `--fonte-mono` |
| Espaço | `--esp-1` 8px, `--esp-2` 16px, `--esp-3` 24px, `--esp-6` 48px, `--esp-12` 96px |
| Forma | `--raio` 4px, `--borda` 1px, `--alvo` 48px, `--botao` 56px |
| Motion | `--transicao` 120ms ease-out, `--quadro` 83ms, `--dur-encher` 1100ms, `--dur-expandir` 500ms, `--dur-rasgo` 750ms, `--dur-loop-capa` 2000ms |

Onde estão neste repositório:

| Arquivo | Conteúdo |
|---|---|
| `css/tokens.css` | Variáveis e `@font-face`. Carregue antes de qualquer outro CSS. |
| `fontes/` | As quatro famílias em `.woff2`, com as licenças OFL. |
| `img/simbolo-*.svg`, `img/favicon.svg`, `img/icone-app.svg` | Logo (seção 5). `img/fametro-icone-papel.svg` é o ícone da FAMETRO usado no cabeçalho da capa. |
| `img/texturas/` | Fundo da capa, bordas rasgadas por cor e sublinhado (seção 9). |
| `docs/marca/` | Quadro das telas, capa, testes do logo e as três animações em GIF. |

## 12. Pendências

- **Lista de opções de sexo**: Masculino, Feminino e Prefiro não dizer, decididas pela equipe em 09/12/2026 (issue #6 do `triagem-front-api`).
- **Fonte do nome**: Big Shoulders Display até alguém comprar a GC Grind Condensed, se quiserem.
