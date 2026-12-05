---

title: "Ausência de autenticação e autorização"
type: seguranca
status: pendente
tags: [seguranca, critica]
created: 2026-12-02
updated: 2026-12-02
---

# Ausência de autenticação e autorização

**Severidade:** crítica.

Todas as rotas de `/users` e `/roles` são públicas.

**Consequência:** qualquer cliente com acesso à rede lê `email` e `phone`, altera senha de terceiros, exclui usuários e altera roles. IDs sequenciais facilitam enumeração.

**Opções para spec:** sessão server-side (revogação simples) ou JWT com refresh token (stateless, revogação mais complexa); autorização por role.

Depende de: [[seguranca-senhas-em-texto-puro]]. Relacionadas: [[camada-de-rotas]], [[entidade-role]].
