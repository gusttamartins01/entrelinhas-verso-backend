---

title: "Fluxo de criação de usuário"
type: fluxo
status: ativo
tags: [fluxo, usuario]
created: 2026-12-02
updated: 2026-12-02
---

# Fluxo de criação de usuário

```mermaid
sequenceDiagram
    Client->>validate: POST /users
    validate->>UserController: body parseado
    UserController->>UserService: insertUser(body)
    UserService->>Prisma: create + role.connect(name 'user')
    Prisma-->>UserService: publicUserSelect
    UserController-->>Client: 201
```

Falhas:

- body inválido: 400;
- `email` ou `username` duplicado: 500 ([[divida-erros-retornando-500]]);
- role `'user'` inexistente: 500 ([[divida-seed-de-roles]]).

A senha é persistida como recebida: [[seguranca-senhas-em-texto-puro]].

Relacionadas: [[validacao-de-entrada]], [[camada-de-servicos]], [[entidade-user]].
