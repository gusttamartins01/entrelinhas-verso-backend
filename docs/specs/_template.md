---

title: <nome da feature>
slug: <slug-da-feature>
status: draft # draft | in-review | approved | implemented | rejected
created: AAAA-MM-DD
updated: AAAA-MM-DD
approved_at:
related: [] # ex.: ["[[camada-de-servicos]]"]
---

# Spec: <nome da feature>

> Copie este arquivo para `docs/specs/<slug-da-feature>.md`. Nenhum código de produção é alterado antes da aprovação explícita (ver `CLAUDE.md`, seção 4). Seção sem impacto: escreva "Não se aplica" e justifique.

## 1. Contexto e Objetivo Técnico

- **Problema:**
- **Estado atual:** (arquivos e comportamento verificados)
- **Objetivo:**
- **Fora de escopo:**

## 2. Requisitos Funcionais e Não-Funcionais

### 2.1 Funcionais

| ID    | Requisito | Prioridade |
| ----- | --------- | ---------- |
| RF-01 |           |            |

### 2.2 Não-Funcionais

| ID     | Categoria      | Requisito mensurável |
| ------ | -------------- | -------------------- |
| RNF-01 | Escalabilidade |                      |
| RNF-02 | Segurança      |                      |
| RNF-03 | Performance    |                      |

## 3. Proposta de Arquitetura, System Design e Design Patterns

### 3.1 Proposta

### 3.2 Design Patterns aplicados

### 3.3 Alternativas e trade-offs

| Alternativa     | Vantagens | Desvantagens | Veredito |
| --------------- | --------- | ------------ | -------- |
| A (recomendada) |           |              |          |
| B               |           |              |          |

### 3.4 Decisões que exigem o crivo do arquiteto

- [ ] D-01:

## 4. Contratos de Interface, DTOs, Schemas e Fluxo de Dados

### 4.1 Endpoints

| Método | Rota | Auth | Sucesso | Erros |
| ------ | ---- | ---- | ------- | ----- |
|        |      |      |         |       |

### 4.2 DTOs e Schemas Zod

```ts
```

### 4.3 Fluxo de dados

```mermaid
sequenceDiagram
    Client->>Route: request
    Route->>Controller: body validado
    Controller->>Service: input
    Service->>Prisma: query
    Service-->>Controller: output
    Controller-->>Client: response
```

## 5. Impacto em Infraestrutura, Banco de Dados e DevOps

- **Schema e migrations:** (inclui risco de perda de dados)
- **Seed e dados existentes:**
- **Variáveis de ambiente:**
- **Dependências:**
- **Docker / CI/CD:**
- **Observabilidade:**
- **Plano de rollback:**

## 6. Arquivos Afetados

| Arquivo | Ação (criar / modificar / excluir) | Descrição |
| ------- | ---------------------------------- | --------- |
|         |                                    |           |

## 7. Critérios de Aceite e Estratégia de Testes

### 7.1 Critérios de aceite

- [ ] CA-01: dado ..., quando ..., então ...

### 7.2 Estratégia de testes

- **Unitários:**
- **Integração:**
- **Verificação manual:**
- **Gates:** `node node_modules/typescript/bin/tsc --noEmit` e `npm run check`

### 7.3 Átomos do cérebro a criar ou atualizar

- [ ] [[00-indice-arquitetura]]

## Registro de aprovação

| Data | Decisão | Observações |
| ---- | ------- | ----------- |
|      |         |             |
