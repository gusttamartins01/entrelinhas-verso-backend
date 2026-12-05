---

title: "Projeção pública de usuário"
type: padrao
status: ativo
tags: [seguranca, dominio]
created: 2026-12-02
updated: 2026-12-02
---

# Projeção pública de usuário

Arquivos: `src/constants/publicUserSelect.select.ts`, tipo `PublicUser` em `src/types.ts`.

Allowlist de campos aplicada como `select` em toda saída de usuário; exclui `password`. Constante e tipo são mantidos manualmente em paralelo.

A projeção inclui `email` e `phone`, hoje legíveis sem autenticação: [[seguranca-ausencia-de-autenticacao]].

Relacionadas: [[entidade-user]], [[camada-de-servicos]].
