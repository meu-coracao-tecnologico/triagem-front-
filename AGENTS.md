# triagem-front-

Front da versão original (plano B): HTML, CSS e JavaScript puros, tudo no navegador. Spec: `specs/001-front-navegador/`.

> **Tier**: 1 (estático, sem armazenamento) · **Entrega**: 18/12/2026 · Somente para teste, não emite diagnóstico.

## Comandos de verificação

```bash
node --test                           # regras (sem storage, sem rede) e smoke do index.html
node --test --test-name-pattern=smoke # só o smoke
npx serve .                           # ou abra index.html direto no navegador
npx prettier@3.10.2 --write .         # formata (aspas simples, 100 colunas; .md fica de fora)
npx prettier@3.10.2 --check .         # só confere a formatação
npx oxlint@1.97.0 --deny-warnings     # lint; aviso também reprova
```
Sem build e sem dependência: os testes usam só o Node 22, e Prettier e oxlint rodam por `npx` com versão fixa, sem `package.json`. O CI confere formatação e lint e roda `node --test` a cada push na `main` e em todo PR. Depois, percorra o fluxo no modo celular (320px) das ferramentas do navegador.

## Armadilhas

- **Fonte de verdade**: PDF da Fase 2 v2.0 e escopo v3.0, resumidos em `.specify/memory/constitution.md` e `specs/`. Não crie nem "melhore" regra clínica; lacuna vira pergunta na issue, não código.
- **Aviso em todo resultado**: nunca remova nem encurte os avisos de não diagnóstico, de 192 (SAMU) e de matriz sem validação.
- **Nada é guardado**: sem banco, `localStorage`, `sessionStorage`, cookies, URL ou `console.log` com respostas.
- **Participante vê só cenários manuais**: a Matriz v1 classifica apenas respostas fictícias nos testes da equipe.
- **Sem framework, sem build, sem dependência.** Nada de npm em produção.
- **Sem rede** depois do carregamento; o `triagem-motor` não é usado para o participante.
- **Visual**: paleta, tipografia e marca vêm do guia de design em `docs/`; regras fixas na constituição.

## Como trabalhar

1. Leia a constituição e o `tasks.md` da feature em `specs/`. Escolha **uma** tarefa ou issue aberta.
2. Rode os comandos de verificação acima antes de mudar algo. Se já falham, conserte isso primeiro.
3. Branch `issue-NUMERO`. Escreva o teste que falha, depois o código.
4. Não afrouxe nem apague teste para passar. Se o teste parece errado, pare e pergunte na issue.
5. Nada fora do spec: rota, campo, dependência ou tela nova só com issue.
6. Fim: verificação verde, `[x]` na tarefa do `tasks.md`, commit em Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`), PR com `Closes #NUMERO`. Outra pessoa revisa.
7. Duas tentativas falhas na mesma coisa: pare, limpe o contexto e recomece com o que aprendeu.
