# Especificação: Front só no navegador (plano B)

**Feature**: `001-front-navegador` | **Criada**: 2026-12-09 | **Status**: Aprovada para implementação
**Fontes**:
- **Fase 2 v2.0** (PDF "Fluxo clínico e prototipagem", 09/12/2026): fluxo, fluxograma, Matriz v1 (seções 3.2 a 3.6). É a fonte absoluta de verdade.
- **Escopo v3.0**: RF01 a RF05, RNF01 a RNF03, critérios de aceitação (seção 3.4) e exclusões (seção 3.3).

É o mesmo fluxo do `triagem-front-api` (spec `001-front-com-api`, Histórias 1 e 2), sem modo teste e sem rede.

## História 1: Fazer a triagem até o cenário (P1)

Participante adulto passa por tela inicial, perfil, sinais e sintomas, fatores de risco, revisão e cenário escolhido manualmente, com aviso de não diagnóstico.

**Cenários de aceitação**:
1. Idade abaixo de 18 encerra sem nível.
2. "Sim" em dor no peito mostra as perguntas da seção 3.3, a de irradiação e, se irradia, o local.
3. Campo obrigatório vazio bloqueia o avanço com mensagem direta.
4. Revisão mostra o resumo, permite editar e oferece verde, amarelo e vermelho.
5. Resultado mostra a orientação da tabela 3.4 e os avisos de não diagnóstico e 192.

## História 2: Descartar tudo (P1)

Respostas só em memória; cancelar, reiniciar, voltar ao início ou sair da página apagam tudo; o Voltar do navegador não mostra respostas antigas.

## Requisitos

- **FR-001**: Seis etapas da Fase 2, seção 1.2, com os campos e opções da seção 3.2. (RF01)
- **FR-002**: Perguntas condicionais da dor (regra 3.5.3); validação de obrigatórios (3.5.2); menor de 18 encerra (3.5.1).
- **FR-003**: Cenários verde, amarelo e vermelho escolhidos na revisão, com orientação e avisos. (RF02 a RF04, RNF03)
- **FR-004**: Nada em storage, cookies ou URL; nenhuma requisição de rede depois do carregamento. (RNF02)
- **FR-005**: Abre direto no navegador (`index.html`), celular a partir de 320px. (RNF01)

## Critérios de sucesso

- **SC-001**: Fluxo completo em 3 modelos de celular (#11) e teste de usabilidade (#12).
- **SC-002**: Checklist LGPD sem item aberto (#10).

## Clarificações

### Sessão 2026-12-09

- P: O motor (`triagem-motor`) é usado nesta versão? → R: Não para o participante. Só fica pronto para versão posterior (Fase 2, 1.4).
- P: Framework ou build? → R: Não. HTML, CSS e JS puros (issue #2).
- P: Funcionar sem internet? → R: Desejável, não obrigatório (#13, prioridade could).
- P: Paleta e tipografia? → R: Do guia de design e branding em `docs/`.

## Fora do escopo

Classificação automática, back-end, login, histórico, analytics, aplicativo nativo.
