# Modelo de ADR (registro de decisão)

Um ADR guarda **uma** decisão de arquitetura ou de produto: o que levou a ela, o que foi decidido e o que muda por causa dela. Copie o bloco abaixo para `docs/decisoes/ADR-NNNN-<tema>.md`, com o próximo número livre, e preencha. O conferidor (`python tools/qualidade/decisoes.py`) confere os campos e as seções.

Regras:

- **Número:** quatro dígitos, sem reaproveitar. De `ADR-0000` a `ADR-0023` são as decisões da seção 22 do Documento de Projeto, com o mesmo número (ADR06 = `ADR-0006`). ADR novo começa em `ADR-0024`.
- **Situação:** `proposto` (escrito, esperando o dono), `aceito` (o dono aprovou), `rejeitado` ou `substituído pelo ADR-NNNN`. Só o dono aceita um ADR; a aprovação vai para o diário (`andamento.js`) como uma entrada `decisão`.
- **Nada se apaga.** Um ADR que deixou de valer muda a situação para `substituído pelo ADR-NNNN`, e o novo diz qual substitui.
- **Perguntas:** as Q-xx do questionário em que a decisão se apoia, com link para o registro em `perguntas/`. O registro da pergunta aponta de volta para o ADR.
- **Aprovação:** a data e onde ficou registrada (ex.: `2026-12-03, diário da 0.04.0`). Enquanto `proposto`, fica `—`.
- Mudar um ADR das regras de confirmação pede duas aprovações e testes novos (CLAUDE.md, seção 8).

---

```markdown
# ADR-NNNN · <título curto da decisão>

| Campo | Valor |
| --- | --- |
| Situação | proposto |
| Data | AAAA-MM-DD |
| Dono | João Pedro Nora Bueno, o autor |
| Perguntas | [Q-xx](perguntas/Q-xx.md) |
| Aprovação | — |

## Contexto

O problema, as forças em jogo e o que já se sabia. Em português simples.

## Decisão

O que foi decidido, em frases curtas e verificáveis ("a assistente sempre…", "nenhum… entra no produto").

## Consequências

O que fica mais fácil, o que fica mais difícil, o que passa a ser proibido e como se confere que a decisão está sendo cumprida.
```
