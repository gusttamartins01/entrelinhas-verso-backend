---

title: "Camada de controllers"
type: modulo
status: ativo
tags: [controllers]
created: 2026-12-02
updated: 2026-12-02
---

# Camada de controllers

Arquivos: `src/controllers/*.controller.ts`.

- Traduzem HTTP em chamadas à [[camada-de-servicos]]: 200, 201 na criação, 204 na exclusão.
- Sem `try/catch`; o Express 5 encaminha rejeições ao [[tratamento-de-erros]].
- Convertem `:id` com `Number()` sem validar; `?page` inválido cai para 1.
- `request.body` recebe type assertion para o tipo do schema.

Relacionadas: [[validacao-de-entrada]].
