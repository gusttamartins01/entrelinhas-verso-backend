---

title: "Seed de roles ausente"
type: divida-tecnica
status: pendente
tags: [banco, seed]
created: 2026-12-02
updated: 2026-12-02
---

# Seed de roles ausente

- `prisma.config.ts` declara `tsx prisma/seed.ts`; o arquivo não existe.
- Nenhuma migration insere roles. Em banco novo, `POST /users` falha até a criação manual da role `'user'`.
- O default `role_id = 2` pressupõe ordem de inserção específica (`'user'` com id 2), o que é frágil.

**Direção sugerida:** seed idempotente com `upsert` por `name` e revisão do default numérico.

Relacionadas: [[entidade-role]], [[migrations-de-banco]], [[fluxo-criacao-de-usuario]].
