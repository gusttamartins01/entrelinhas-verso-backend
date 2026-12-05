---

title: "Índice da Arquitetura"
type: moc
status: ativo
tags: [moc, arquitetura]
created: 2026-12-02
updated: 2026-12-02
---

# Índice da Arquitetura

Mapa central do **entrelinhas-verso-backend**: API REST em Express 5, Prisma 7 (PostgreSQL) e Zod 4.

```mermaid
flowchart LR
    C[Client] --> S[server.ts] --> R[routes] --> V[validate] --> CT[controllers] --> SV[services] --> P[Prisma] --> DB[(PostgreSQL 17)]
    R -.erros.-> E[errorHandler]
    S -.logs.-> L[pino]
```

## Aplicação

- [[arquitetura-em-camadas]]
- [[bootstrap-http]]
- [[camada-de-rotas]]
- [[validacao-de-entrada]]
- [[camada-de-controllers]]
- [[camada-de-servicos]]
- [[tratamento-de-erros]]
- [[execucao-typescript-sem-build]]

## Domínio e persistência

- [[persistencia-prisma]]
- [[migrations-de-banco]]
- [[entidade-role]]
- [[entidade-user]]
- [[entidade-artist-profile]]
- [[projecao-publica-de-usuario]]
- [[fluxo-criacao-de-usuario]]

## Operação

- [[observabilidade-logs]]
- [[configuracao-de-ambiente]]
- [[infraestrutura-docker]]
- [[qualidade-de-codigo]]

## Pontos de atenção: segurança

| Severidade | Nota                                   |
| ---------- | -------------------------------------- |
| Crítica    | [[seguranca-senhas-em-texto-puro]]     |
| Crítica    | [[seguranca-ausencia-de-autenticacao]] |
| Alta       | [[seguranca-dados-sensiveis-em-logs]]  |
| Média      | [[seguranca-hardening-http]]           |

## Pontos de atenção: engenharia e infraestrutura

- [[divida-erros-retornando-500]]
- [[divida-seed-de-roles]]
- [[divida-toolchain-e-dependencias]]
- [[divida-testes-ci-e-deploy]]

## Decisões (ADRs)

Nenhuma ADR aprovada até o momento. As notas de padrão descrevem o estado atual do código.
