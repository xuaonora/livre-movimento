# data/bases

As **fichas** das bases de dados abertas que o projeto usa: uma ficha por base, com a origem e a licença conferida. A base em si nunca entra no git: fica fora da pasta do projeto.

- [modelo-ficha.md](modelo-ficha.md): o modelo, no formato de *Datasheets for Datasets*.
- A regra completa está na [política de dados de desenvolvimento](../../docs/decisoes/ADR-0024-politica-de-dados.md) (ADR-0024).
- O conferidor `python tools/qualidade/dados.py` (na verificação, no gancho de commit e no CI) recusa ficha incompleta e base "não comercial" marcada para treino.

Ainda sem fichas: as primeiras nascem na F1 (bases de fala e licenças).
