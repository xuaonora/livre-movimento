# acompanhamento

Onde se vê, num relance, o que já foi feito e o que falta no Livre Movimento.

| Arquivo | O que é | Quem mexe |
| --- | --- | --- |
| [checklist.html](checklist.html) | A página. Abra com dois cliques: funciona direto do disco, sem internet e sem servidor. Lateral com o checklist (✓ feito, ● em andamento, ◐ em revisão, ○ a fazer), barra de progresso embaixo, portões, etapas, a lista das 109 subfases com os detalhes, as decisões que esperam o dono e o diário das sessões | Ninguém, só se o desenho precisar mudar |
| `andamento.js` | O estado: a situação de cada subfase, as tarefas verificadas, as decisões abertas e o diário | **As sessões**, a cada passo |
| `catalogo.js` | O roteiro fixo, tirado do Checklist de execução: 20 etapas, 109 subfases, tarefas, "pronto quando", dependências e a versão de cada uma | Só com o dono |
| `conferir.py` | Confere os dois arquivos. Rode depois de toda edição: `python acompanhamento/conferir.py` | — |

As regras de como escrever estão no [CLAUDE.md](../CLAUDE.md), seção 7.
