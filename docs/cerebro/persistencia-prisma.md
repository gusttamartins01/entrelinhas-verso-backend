---

title: "Persistência com Prisma"
type: modulo
status: ativo
tags: [banco, prisma, orm]
created: 2026-12-02
updated: 2026-12-02
---

# Persistência com Prisma

Arquivos: `prisma/schema.prisma`, `prisma.config.ts`, `src/lib/prisma.ts`.

- Generator `prisma-client`, saída em `prisma/generated/` (gitignored).
- Driver adapter `PrismaPg` com `DATABASE_URL`; pool com configuração padrão.
- `prisma.config.ts` carrega `.env` se existir.
- snake_case no banco via `@map` / `@@map`.
- Tipos em `src/types.ts` são manuais e podem divergir do schema.

Entidades: [[entidade-user]], [[entidade-role]], [[entidade-artist-profile]]. Relacionadas: [[migrations-de-banco]], [[infraestrutura-docker]].
