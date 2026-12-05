---

title: "Execução de TypeScript sem build"
type: padrao
status: ativo
tags: [typescript, node]
created: 2026-12-02
updated: 2026-12-02
---

# Execução de TypeScript sem build

O Node remove os tipos em runtime; `tsc` serve apenas para typecheck.

- Imports relativos com `.ts`; `import type` obrigatório para tipos.
- Sem `enum`, `namespace` ou parameter properties.
- `rootDir` e `outDir` estão fora de `compilerOptions` em `tsconfig.json` e não têm efeito.
- A versão do Node não é fixada.

Relacionadas: [[divida-toolchain-e-dependencias]], [[qualidade-de-codigo]].
