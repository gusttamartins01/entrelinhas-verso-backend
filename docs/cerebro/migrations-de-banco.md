---

title: "Migrations de banco"
type: infra
status: ativo
tags: [banco, migrations]
created: 2026-12-02
updated: 2026-12-02
---

# Migrations de banco

Diretório: `prisma/migrations/`.

| Migration                                      | Efeito                                                               |
| ---------------------------------------------- | -------------------------------------------------------------------- |
| `20261127205336_add_role`                      | cria `roles`                                                         |
| `20261127205413_add_user`                      | cria `users`                                                         |
| `20261127211555_add_username_to_users`         | troca `roleId` por `role_id`, adiciona `username` e campos de perfil |
| `20261128170704_cascade_delete_artist_profile` | cria `artist_profiles` com cascade                                   |

- A terceira migration é destrutiva: remove `roleId` e adiciona `username NOT NULL` sem default, portanto falha em tabela `users` populada.
- A aplicação em um banco real não foi verificada na análise de 2026-12-02 (Docker daemon parado).

Relacionadas: [[persistencia-prisma]], [[divida-seed-de-roles]].
