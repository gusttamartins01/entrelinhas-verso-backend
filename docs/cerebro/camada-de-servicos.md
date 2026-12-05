---

title: "Camada de serviços"
type: modulo
status: ativo
tags: [services]
created: 2026-12-02
updated: 2026-12-02
---

# Camada de serviços

Arquivos: `src/services/user.service.ts`, `src/services/role.service.ts` (`artistProfile.service.ts` vazio).

- Concentram regras de negócio e acesso ao banco via [[persistencia-prisma]].
- Update e delete chamam antes `find...ById`, que lança `NotFoundError`. São duas queries sem transaction: há janela de race condition.
- `findAllUser` pagina por offset (`PAGE_SIZE = 10`, `createdAt desc`), sem total. `findAllRoles` não pagina.
- `insertUser` aceita `roleName` (`'user'` | `'admin'`); o controller usa apenas o default.
- Saídas de usuário usam [[projecao-publica-de-usuario]].

Relacionadas: [[camada-de-controllers]], [[fluxo-criacao-de-usuario]], [[tratamento-de-erros]].
