---

title: "Bootstrap HTTP"
type: modulo
status: ativo
tags: [http, express]
created: 2026-12-02
updated: 2026-12-02
---

# Bootstrap HTTP

Arquivo: `src/server.ts`.

Ordem dos middlewares: `pinoHttp` → `express.json()` → `/roles` → `/users` → handler 404 (`Page not found!`) → `errorHandler`.

- Porta: `Number(process.env.PORT ?? 3333)`.
- Criação do `app` e `listen` no mesmo módulo, o que dificulta testes de integração.
- Sem graceful shutdown e sem health check.

Relacionadas: [[camada-de-rotas]], [[observabilidade-logs]], [[tratamento-de-erros]], [[seguranca-hardening-http]].
