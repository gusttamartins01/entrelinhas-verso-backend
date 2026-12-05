---

title: "Observabilidade e logs"
type: modulo
status: ativo
tags: [observabilidade, logs]
created: 2026-12-02
updated: 2026-12-02
---

# Observabilidade e logs

Arquivos: `src/lib/logger.ts`, uso de `pinoHttp` em `src/server.ts`.

- `pino` com `LOG_LEVEL` (default `info`).
- `pino-pretty` quando `NODE_ENV !== 'production'`. Como é devDependency, uma instalação sem devDependencies e sem `NODE_ENV=production` falha no boot.
- Sem métricas, tracing, health check ou propagação de correlation ID.

Relacionadas: [[seguranca-dados-sensiveis-em-logs]], [[configuracao-de-ambiente]], [[tratamento-de-erros]].
