# Constituição do triagem-front-

Front da versão original (plano B) do *Meu Coração é Tecnológico*: HTML, CSS e JavaScript puros, tudo no navegador, sem build. O participante vê cenários escolhidos manualmente.

## Princípios

### I. A Fase 2 é a fonte de verdade

Regras, fluxo e textos clínicos vêm do PDF da Fase 2 v2.0 e do escopo v3.0. Onde o texto for ambíguo, vale a leitura mais literal (seção 3.6 do PDF). Ninguém cria, completa ou "melhora" critério clínico: lacuna vira pergunta na issue com a label `limitação clínica`, não código.

### II. Não é diagnóstico (RNF03)

Toda tela de resultado e toda saída da Matriz v1 avisa que o sistema não emite diagnóstico, que a matriz não tem validação de profissional de saúde e que serve só como meio de teste. Em emergência, 192 (SAMU).

### III. Participante vê só cenários manuais

Na demonstração, o resultado é um cenário escolhido manualmente (verde, amarelo ou vermelho), sem relação com as respostas. A classificação automática pela Matriz v1 existe só nos testes da equipe, com respostas fictícias.

### IV. Nada é guardado (RNF02, LGPD)

Sem banco de dados, sem `localStorage`/`sessionStorage`/cookies/URL com respostas, sem log do conteúdo das respostas. Ao fim da triagem, tudo é descartado.

### V. Simples e no prazo

Entrega em 18/12/2026, equipe de 3 a 5 pessoas. Só entra o que uma issue pede. Sem dependência, camada ou abstração que nenhum requisito exija.

### VI. Teste antes de dizer pronto

Regra da matriz só muda com teste que a cobre. O critério do escopo é 100% dos casos de teste da Matriz v1 com o nível esperado. Teste não é afrouxado para passar.

### VII. Regras visuais

Sem sombras (hierarquia por contraste de fundo e borda sólida de 1px); sem gradientes, glassmorphism ou emojis; cantos de no máximo 4px; espaçamentos múltiplos de 8px; texto alinhado à esquerda; fonte monoespaçada em números, idades e etapas; cor de destaque em até 10% da tela, e verde/amarelo/vermelho só no resultado; hover seco de 120ms ease-out sem scale; focus com outline de 2px na cor de destaque e offset de 2px; mensagens de erro em linguagem direta. Paleta, tipografia e marca seguem o guia de design e branding em `docs/`.

## Fluxo de trabalho

- Cada mudança parte de uma issue: branch `issue-NUMERO`, pull request com `Closes #NUMERO`, CI verde e revisão de outra pessoa da equipe.
- Commits no formato Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`, `chore:`).
- O estado do trabalho fica no `tasks.md` da feature e nas issues, não em conversa.

## Governança

Esta constituição vale acima de qualquer spec ou plano do repositório. Mudar um princípio exige acordo da equipe registrado em issue e nova versão aqui. Mudança de regra da Matriz v1 vale ao mesmo tempo para `triagem-motor` e `triagem-api`.

**Versão**: 1.0.0 | **Ratificada**: 2026-12-09 | **Última alteração**: 2026-12-09
