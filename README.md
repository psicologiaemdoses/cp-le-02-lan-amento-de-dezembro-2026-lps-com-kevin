# CP-Le02: lançamento de dezembro 2026 (Imersão Atraia Pacientes com IA)

Páginas estáticas, mobile-first, `noindex`. Geradas por `node src/build.mjs`.

| Página | URL |
|---|---|
| Captura A | https://psicologiaemdoses.com/cp-le02/inscricao-a |
| Captura B | https://psicologiaemdoses.com/cp-le02/inscricao-b |
| Obrigado | https://psicologiaemdoses.com/cp-Le02/boas-vindas-a-vdobg |

As duas grafias (`cp-le02` e `cp-Le02`) funcionam, com ou sem barra final.

## Pendências (editar em `src/config.mjs` e rodar `node src/build.mjs`)
- `CHECKOUT_URL`: link novo da Hotmart. Vazio: os botões avisam que o link será liberado. Nunca usar o checkout do workshop antigo.
- `LOTE`: hoje "Lote zero".
- Vídeos e prints de alunas: hoje são espaços reservados visíveis. Fotos da Nathália: em `img/` (WebP 480 e 800), usadas no hero, na bio e no obrigado.
- Texto da bio: conferir com o texto atual da LP do CP-Le01.

## Publicação
`worker.js` (gerado) é o Worker `cp-le02` da Cloudflare, com as rotas
`psicologiaemdoses.com/cp-le02/*` e `psicologiaemdoses.com/cp-Le02/*`.
Não altera o Worker `workshop` (que serve o CP-Le01).
