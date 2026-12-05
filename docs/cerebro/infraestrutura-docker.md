---

title: "Infraestrutura Docker"
type: infra
status: ativo
tags: [docker, banco]
created: 2026-12-02
updated: 2026-12-02
---

# Infraestrutura Docker

Arquivo: `docker-compose.yml`. Serviço único `database` (`postgres:17`), volume `entrelinhas-verso-data`.

Pontos de atenção:

- porta `5432` publicada em todas as interfaces, com credenciais `admin`/`admin` versionadas (aceitável apenas em máquina local protegida);
- sem `healthcheck` e sem `restart`;
- imagem fixada só na major;
- a aplicação não é containerizada: [[divida-testes-ci-e-deploy]].

Relacionadas: [[persistencia-prisma]], [[configuracao-de-ambiente]].
