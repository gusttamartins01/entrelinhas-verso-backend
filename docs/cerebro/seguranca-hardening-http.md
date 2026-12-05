---

title: "Hardening HTTP"
type: seguranca
status: pendente
tags: [seguranca, media, http]
created: 2026-12-02
updated: 2026-12-02
---

# Hardening HTTP

**Severidade:** média.

- Sem rate limiting.
- Sem security headers (ex.: `helmet`); `X-Powered-By: Express` exposto.
- CORS não configurado, apesar de `cors` instalado e `FRONTEND_URL` declarada.
- Limite de body no padrão do `express.json()`.

Relacionadas: [[bootstrap-http]], [[configuracao-de-ambiente]].
