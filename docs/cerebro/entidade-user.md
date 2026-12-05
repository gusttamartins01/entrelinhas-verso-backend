---

title: "Entidade User"
type: entidade
status: ativo
tags: [dominio, banco]
created: 2026-12-02
updated: 2026-12-02
---

# Entidade User

Tabela `users`.

| Campo               | Observação                                     |
| ------------------- | ---------------------------------------------- |
| `username`, `email` | unique, case-sensitive                         |
| `password`          | [[seguranca-senhas-em-texto-puro]]             |
| `phone`, `bio`      | opcionais                                      |
| `avatar`            | existe no banco, ausente nos schemas Zod       |
| `isActive`          | default `true`; nenhuma regra o consulta       |
| `emailVerifiedAt`   | nunca preenchido pelo código                   |
| `roleId`            | default `2`, índice, FK para [[entidade-role]] |

Relação 1:0..1 com [[entidade-artist-profile]]. Saída: [[projecao-publica-de-usuario]].
