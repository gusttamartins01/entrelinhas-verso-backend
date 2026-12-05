---

title: "Dados sensíveis em logs"
type: seguranca
status: pendente
tags: [seguranca, alta, logs]
created: 2026-12-02
updated: 2026-12-02
---

# Dados sensíveis em logs

**Severidade:** alta.

`pinoHttp` não configura `redact`. Verificado em 2026-12-02: os headers `authorization` e `cookie` aparecem em texto puro no log.

Além disso, `logger.error(error)` grava o erro integral; mensagens de validação do Prisma reproduzem os argumentos da query, o que pode incluir dados de usuário.

**Ação sugerida:** `redact` para headers sensíveis e serializer de erro, antes de introduzir autenticação.

Relacionadas: [[observabilidade-logs]], [[tratamento-de-erros]], [[seguranca-ausencia-de-autenticacao]].
