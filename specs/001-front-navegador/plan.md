# Plano: Front só no navegador (plano B)

**Feature**: `001-front-navegador` | **Data**: 2026-12-09 | **Spec**: [spec.md](spec.md)

## Contexto técnico

HTML, CSS e JavaScript puros, sem dependências e sem build. Estado em um objeto em memória em `js/app.js`. Paleta, tipografia e layout vêm do guia de design e branding em `docs/`. Publicação estática (GitHub Pages ou Vercel).

```
index.html
css/estilo.css    tokens do guia + componentes
js/app.js         etapas, respostas em memória, limparTudo()
js/textos.js      textos clínicos copiados da Fase 2
```

## Checagem da constituição

Textos da Fase 2 (I), avisos no resultado (II), cenário manual (III), sem storage (IV), sem dependência (V), checklist e testes manuais por issue (VI), regras visuais e guia em `docs/` (VII). Sem violações.

## Verificação

Abrir `index.html` no navegador (ou `npx serve .`) e percorrer o fluxo no modo celular das ferramentas do navegador.
