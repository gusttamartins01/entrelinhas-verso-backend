---

title: "Tratamento de erros"
type: padrao
status: ativo
tags: [erros]
created: 2026-12-02
updated: 2026-12-02
---

# Tratamento de erros

Arquivos: `src/errors/index.ts`, `src/middlewares/errorHandler.ts`.

| Classe            | Status | Resposta                                |
| ----------------- | ------ | --------------------------------------- |
| `NotFoundError`   | 404    | `{ message }`                           |
| `ConflictError`   | 409    | `{ message }`                           |
| `ValidationError` | 400    | `{ message, fields }`                   |
| demais            | 500    | `{ message: 'Internal server error.' }` |

- Mapeamento explícito por `instanceof`: classe nova exige branch novo.
- `ConflictError` está definido, mas nenhum service o lança.
- Somente erros 500 passam por `logger.error`.

Lacunas: [[divida-erros-retornando-500]]. Relacionadas: [[observabilidade-logs]], [[camada-de-servicos]].
