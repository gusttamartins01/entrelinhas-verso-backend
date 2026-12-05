---

title: "Validação de entrada"
type: padrao
status: ativo
tags: [validacao, zod]
created: 2026-12-02
updated: 2026-12-02
---

# Validação de entrada

Arquivos: `src/middlewares/validate.ts`, `src/schemas/*.schema.ts`.

- `validate(schema)` executa `safeParse` em `request.body` e o substitui pelo resultado. Chaves desconhecidas são descartadas, o que impede, por exemplo, definir `roleId` pelo body.
- Falha gera `ValidationError('Invalid data', fields)`.
- Mensagens em pt-BR; `password`, `phone` e `bio` não customizam o erro de tipo e retornam a mensagem padrão em inglês.
- `field` usa `issue.path.join('')`: caminhos aninhados seriam concatenados sem separador.
- Params e query string não são validados: [[divida-erros-retornando-500]].
- `updateUserSchema` e `updateRoleSchema` aceitam objeto vazio.
- `email` não é normalizado (sem `trim` ou lowercase).

Relacionadas: [[tratamento-de-erros]], [[camada-de-rotas]], [[entidade-user]].
