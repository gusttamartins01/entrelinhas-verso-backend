---

title: "Configuração de ambiente"
type: infra
status: ativo
tags: [config]
created: 2026-12-02
updated: 2026-12-02
---

# Configuração de ambiente

| Variável       | Default no código | Uso                      |
| -------------- | ----------------- | ------------------------ |
| `PORT`         | `3333`            | [[bootstrap-http]]       |
| `LOG_LEVEL`    | `info`            | [[observabilidade-logs]] |
| `NODE_ENV`     | desenvolvimento   | transport do logger      |
| `DATABASE_URL` | nenhum            | [[persistencia-prisma]]  |
| `FRONTEND_URL` | nenhum            | declarada, não utilizada |

- Sem validação das variáveis no boot.
- O operador `??` não cobre string vazia, e `.env.example` declara todas vazias. Verificado: `LOG_LEVEL=` lança `default level: must be included in custom levels`; `PORT=` faz o server escutar em porta aleatória.

Relacionadas: [[infraestrutura-docker]].
