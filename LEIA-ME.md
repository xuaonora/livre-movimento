# Buritelo · Livre Movimento

Assistente de voz que roda inteira no celular Android, de código aberto, para quem não consegue usar o aparelho pelas mãos ou pela tela.

**Para ver onde o projeto está:** abra [acompanhamento/checklist.html](acompanhamento/checklist.html) com dois cliques.

| Pasta | O que tem |
| --- | --- |
| [CLAUDE.md](CLAUDE.md) | O guia do agente: regras, papel, versões e como cada sessão trabalha |
| [acompanhamento/](acompanhamento/LEIA-ME.md) | O checklist em HTML, o roteiro das 109 subfases e o andamento |
| [docs/](docs/LEIA-ME.md) | O método, as decisões do dono, o registro de decisões (ADRs e uma "issue" por pergunta), o [guia de instalação](docs/guias/instalacao.md), os [limites do emulador](docs/guias/limites-do-emulador.md) e os planos e relatórios de cada versão |
| [originais/](originais/LEIA-ME.md) | Os documentos do dono (Word e PDFs). Só leitura |
| [README.md](README.md) | A apresentação do projeto, para quem abre o repositório |
| [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), [GOVERNANCE.md](GOVERNANCE.md) | Como contribuir, como se comportar e quem decide o quê |
| [CLA.md](CLA.md) e [DCO.txt](DCO.txt) | O acordo de cessão de direitos (rascunho) e a certificação de origem que todo commit assina |
| [.github/](.github/PULL_REQUEST_TEMPLATE.md) | Os modelos de issue e de PR e o workflow do DCO |
| [LICENSE](LICENSE) e [LICENSE-COMERCIAL.md](LICENSE-COMERCIAL.md) | A licença dupla: GPL-3.0 para todos e comercial para quem comercializa (Q-19) |
| [app/](app/LEIA-ME.md), [core/](core/LEIA-ME.md), [feature/](feature/LEIA-ME.md) | O app Android, em Kotlin: o app, o núcleo e cada função |
| [ml/](ml/LEIA-ME.md) | O treino dos modelos M1 a M8, em Python |
| [runtime/](runtime/LEIA-ME.md) | A execução dos modelos no celular, em Rust |
| [tools/](tools/LEIA-ME.md) | Os scripts e os ganchos do git (a barreira de commit); em `tools/ambiente/`, as versões fixas das ferramentas, o instalador e a prova de compilação (B1); em `tools/emuladores/`, os emuladores de referência (B2) |
| [data/](data/LEIA-ME.md) | Só dados fictícios (`ficticios/`) e as fichas das bases abertas (`bases/`), pela [política de dados](docs/decisoes/ADR-0024-politica-de-dados.md). Nunca áudio |

As regras de organização estão em [docs/metodo/organizacao.md](docs/metodo/organizacao.md).
