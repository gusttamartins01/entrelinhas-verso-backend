---

title: "Senhas em texto puro"
type: seguranca
status: pendente
tags: [seguranca, critica]
created: 2026-12-02
updated: 2026-12-02
---

# Senhas em texto puro

**Severidade:** crítica.

`insertUser` e `modifyUser` gravam `password` como recebida.

**Consequência:** vazamento do banco ou de backup expõe todas as credenciais.

**Opções para spec:** Argon2id (recomendado; `node:crypto` ou biblioteca, a avaliar), `scrypt` (nativo) ou bcrypt (limite de 72 bytes, abaixo do máximo atual de 100 caracteres). Definir também o tratamento de registros existentes.

Relacionadas: [[entidade-user]], [[camada-de-servicos]], [[seguranca-ausencia-de-autenticacao]].
