---

title: "Testes, CI e deploy"
type: divida-tecnica
status: pendente
tags: [devops, testes]
created: 2026-12-02
updated: 2026-12-02
---

# Testes, CI e deploy

- Sem framework de testes.
- Sem pipeline de CI/CD.
- Sem Dockerfile, script `start` ou estratégia de `prisma migrate deploy`.
- Sem health check e graceful shutdown.

**Direção sugerida:** `node:test` (sem dependência extra) ou Vitest; CI com `prisma generate`, typecheck, lint, testes e PostgreSQL efêmero.

Relacionadas: [[infraestrutura-docker]], [[bootstrap-http]], [[qualidade-de-codigo]].
