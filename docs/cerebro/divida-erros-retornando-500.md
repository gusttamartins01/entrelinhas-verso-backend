---

title: "Erros de cliente retornando 500"
type: divida-tecnica
status: pendente
tags: [erros]
created: 2026-12-02
updated: 2026-12-02
---

# Erros de cliente retornando 500

| Cenário                                  | Atual | Esperado                       | Verificação       |
| ---------------------------------------- | ----- | ------------------------------ | ----------------- |
| JSON malformado                          | 500   | 400                            | reproduzido       |
| `GET /users/abc`                         | 500   | 400                            | reproduzido       |
| `email`/`username`/`role.name` duplicado | 500   | 409                            | análise do código |
| Excluir role em uso                      | 500   | 409                            | análise do código |
| Role `'user'` ausente na criação         | 500   | erro explícito de configuração | análise do código |

**Direção sugerida:** validar params e query com Zod, tratar o erro do body parser e traduzir códigos do Prisma (`P2002`, `P2003`, `P2025`) para as classes de `src/errors/`.

Relacionadas: [[tratamento-de-erros]], [[validacao-de-entrada]].
