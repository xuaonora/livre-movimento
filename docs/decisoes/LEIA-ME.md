# docs/decisoes

O **registro de decisões** do Livre Movimento (A4): cada decisão tem registro, dono e ligação com o questionário.

| O que | Onde |
| --- | --- |
| Modelo de ADR | [modelo-adr.md](modelo-adr.md) |
| ADRs (decisões de arquitetura e de produto) | `ADR-NNNN-<tema>.md`, nesta pasta (lista abaixo) |
| Uma "issue" por pergunta do questionário, Q-01 a Q-37 | [perguntas/](perguntas/) (lista abaixo) |
| As respostas do dono, como ele escreveu | [../projeto/decisoes-do-autor-2026-11-30.md](../projeto/decisoes-do-autor-2026-11-30.md) |

**Por que as issues são arquivos, e não issues do GitHub** (decisão do dono, 03/12/2026): o repositório já é público, então qualquer pessoa lê; tudo continua pelo terminal, sem depender de login no GitHub; e o histórico de cada decisão fica no git, junto com o código. Cada registro leva o rótulo `decisão-do-autor`.

**Como propor uma decisão nova:** copie o [modelo](modelo-adr.md) com o próximo número, situação `proposto`, e leve ao dono. Pergunta nova para o dono entra como `perguntas/Q-38.md` em diante. Rode `python tools/qualidade/decisoes.py`: ele confere os campos, as ligações entre perguntas, ADRs e subfases do catálogo, e se esta lista está completa.

## ADRs

| ADR | Decisão | Situação |
| --- | --- | --- |

## Perguntas

| Pergunta | Assunto | Situação |
| --- | --- | --- |
