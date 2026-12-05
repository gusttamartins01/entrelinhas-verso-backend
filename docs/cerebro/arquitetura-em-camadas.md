---

title: "Arquitetura em camadas"
type: padrao
status: ativo
tags: [arquitetura]
created: 2026-12-02
updated: 2026-12-02
---

# Arquitetura em camadas

Fluxo: [[camada-de-rotas]] → [[validacao-de-entrada]] → [[camada-de-controllers]] → [[camada-de-servicos]] → [[persistencia-prisma]].

- Organização por tipo de camada; arquivos `<resource>.<layer>.ts`.
- Dependências por import direto de módulo; sem Dependency Injection.
- Sem Repository e sem camada de domínio: os services dependem do Prisma.

## Trade-off

Pouca cerimônia e leitura simples, em troca de acoplamento ao ORM e de testes unitários que exigem mock de módulo ou banco real. Uma mudança nesse sentido requer spec e ADR.

Voltar: [[00-indice-arquitetura]]
