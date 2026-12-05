---

title: "Qualidade de código"
type: infra
status: ativo
tags: [qualidade, biome]
created: 2026-12-02
updated: 2026-12-02
---

# Qualidade de código

Arquivos: `biome.json`, `lefthook.yml`, `.vscode/settings.json`.

- Biome: tabs, aspas simples, sem trailing commas, organize imports.
- O Biome também formata Markdown (`CLAUDE.md` e `docs/`), inclusive o espaçamento do frontmatter.
- Pre-commit: `biome check --write .` sobre o repositório inteiro, com `stage_fixed`.
- O typecheck não faz parte do hook.
- Em 2026-12-02, `npm run check` e o typecheck direto passaram.

Relacionadas: [[divida-toolchain-e-dependencias]], [[divida-testes-ci-e-deploy]].
