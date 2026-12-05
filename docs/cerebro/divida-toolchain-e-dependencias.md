---

title: "Toolchain e dependências"
type: divida-tecnica
status: pendente
tags: [dependencias, typescript]
created: 2026-12-02
updated: 2026-12-02
---

# Toolchain e dependências

- A devDependency `tsc@2.0.4` (pacote depreciado) sobrescreve o bin do compilador; `npm run typecheck` falha.
- `pino` é importado, mas não está declarado em `package.json`.
- `pino-pretty` é devDependency usada em runtime fora de produção.
- `cors` e `@types/cors` sem uso.
- Sem `engines` nem `.nvmrc`.
- `README.md` vazio.

Relacionadas: [[execucao-typescript-sem-build]], [[observabilidade-logs]], [[qualidade-de-codigo]].
