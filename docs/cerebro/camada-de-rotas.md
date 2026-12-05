---

title: "Camada de rotas"
type: modulo
status: ativo
tags: [http, rotas]
created: 2026-12-02
updated: 2026-12-02
---

# Camada de rotas

Arquivos: `src/routes/*.route.ts`.

`user.route.ts` (`/users`) e `role.route.ts` (`/roles`) expõem o mesmo CRUD: `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id`. `POST` e `PUT` passam por [[validacao-de-entrada]].

- `PUT` usa schema `.partial()`, com semântica de `PATCH`.
- Nenhuma rota é protegida: [[seguranca-ausencia-de-autenticacao]].
- `artistProfile.route.ts` está vazio: [[entidade-artist-profile]].

Relacionadas: [[camada-de-controllers]], [[bootstrap-http]].
