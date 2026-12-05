---

title: "Entidade ArtistProfile"
type: entidade
status: pendente
tags: [dominio, banco]
created: 2026-12-02
updated: 2026-12-02
---

# Entidade ArtistProfile

Tabela `artist_profiles`: `userId` (unique), `biography`, `coverImage`, timestamps. `ON DELETE CASCADE` a partir de [[entidade-user]].

Estado: model, migration e tipo existem; route, controller, service e schema estão vazios. A implementação requer spec.

Relacionadas: [[arquitetura-em-camadas]].
