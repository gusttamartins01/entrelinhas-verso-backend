---

title: "Entidade Role"
type: entidade
status: ativo
tags: [dominio, banco]
created: 2026-12-02
updated: 2026-12-02
---

# Entidade Role

Tabela `roles`: `id`, `name` (unique). Relação 1:N com [[entidade-user]]; FK com `ON DELETE RESTRICT`.

- Schema Zod: `name` de 1 a 50 caracteres, sem `trim`.
- CRUD público em `/roles`: [[seguranca-ausencia-de-autenticacao]].
- Os nomes `'user'` e `'admin'` são referenciados no código; renomear ou excluir afeta [[fluxo-criacao-de-usuario]].

Relacionadas: [[divida-seed-de-roles]].
