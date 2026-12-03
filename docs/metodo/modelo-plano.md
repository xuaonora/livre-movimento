# Modelo de plano de subfase

Copie para `docs/fases/plano-<versão>-<ID>-<tema>.md` (ex.: `plano-0.03.0-A3-integracao.md`) e preencha. Curto e direto: o plano é para o dono entender e para a próxima sessão continuar se esta for cortada.

---

```markdown
# Livre Movimento <versão> · <ID> · <título da subfase>

<data> · Especificação da subfase <ID> do catálogo. Feita direto na conversa, sem subagentes, no branch `fase/<versão>-<id>`.

## Por que agora

<Uma ou duas frases: é a próxima na ordem do catálogo e as dependências (<lista>) estão feitas.>

## O que entra, e de onde vem cada parte

Este plano só tem o que está nas tarefas do catálogo, nas decisões do dono (Q-xx) ou no que uma subfase anterior deixou anotado para esta. Nada além disso.

| # | O que entra | De onde vem |
| --- | --- | --- |
| 1 | ... | Tarefa 1 do catálogo |
| 2 | ... | Q-xx (docs/projeto/decisoes-do-autor-2026-11-30.md) |
| 3 | ... | Ajustes do checklist, parte <ID> |

## O que fica de fora

- ... (e para qual subfase vai)

## Decisões

| Assunto | Decisão |
| --- | --- |
| ... | ... |

Decisões de peso grande (CLAUDE.md, seção 3, item 3) ficam marcadas "espera o dono" até ele responder.

## Pronto quando

<Copie o "pronto quando" do catálogo e diga COMO vai ser medido: qual comando, qual saída, onde fica a evidência.>

## Etapas

1. **<nome>:** o que é feito e como é testado.
2. ...

## Andamento

- [ ] Plano escrito (<data>). Esperando o "pode ir" do dono.
- [ ] Etapa 1 · ...
- [ ] Revisão e relatório.
- [ ] Aprovação do dono, merge e tag `v<versão>`.
```

---

**Regras do Andamento:** atualize a cada etapa, com a data, o que foi feito, os achados (o que deu diferente do plano) e o próximo passo. Se a sessão for cortada, a próxima (modelo B) começa por aqui.
