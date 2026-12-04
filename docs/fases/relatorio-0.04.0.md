# Livre Movimento 0.04.0 · A4 · Registro de decisões e rastreio

03/12/2026 · Relatório da entrega. Plano: [plano-0.04.0-A4-decisoes.md](plano-0.04.0-A4-decisoes.md).

## Em uma frase

Agora toda decisão do projeto tem um registro com dono e situação, ligado à pergunta do questionário e às subfases que dependem dela. Um comando confere que nada ficou de fora.

## O que foi feito

- **[docs/decisoes/](../decisoes/LEIA-ME.md)**, o registro de decisões, com o [modelo de ADR](../decisoes/modelo-adr.md). O modelo tem contexto, decisão e consequências, mais a situação, a data, o dono, as perguntas e a aprovação.
- **37 registros de pergunta** (`docs/decisoes/perguntas/Q-01.md` a `Q-37.md`), que são as "issues" da tarefa 2, como arquivos, pela sua decisão (D1). Cada registro tem:
  - o rótulo `decisão-do-autor`;
  - a pergunta e por que ela importa;
  - a sua resposta, com os ajustes de 01/12 e as ressalvas técnicas;
  - as subfases do catálogo que dependem dela.

  São 36 decididas e 1 em aberto (a Q-15).
- **3 ADRs, propostos**, esperando a sua aprovação:
  - [ADR-0001 · Toda a IA é do projeto, feita do zero](../decisoes/ADR-0001-ia-do-zero.md) (Q-16, Q-18);
  - [ADR-0002 · Local primeiro](../decisoes/ADR-0002-local-primeiro.md) (Q-37);
  - [ADR-0006 · Confirmação antes de enviar](../decisoes/ADR-0006-confirmacao-antes-de-enviar.md) (Q-02, Q-26, Q-36).
- **O quadro:** no `checklist.html`, cada Q-xx de uma subfase agora é um link para o registro dela.
- **[O rito do portão](../metodo/rito-do-portao.md)**. Em cada portão, a sessão mede o resultado e escreve um relatório curto de limitações para você. Você responde a cada limitação, a resposta vai para o diário, e toda mudança de comportamento vira um ADR. Só então a etapa seguinte começa.
- **Um conferidor novo**, `tools/qualidade/decisoes.py`, com 23 testes, que agora faz parte da verificação e do CI. Ele confere:
  - que as 37 perguntas têm registro;
  - que as subfases de cada registro batem com o catálogo;
  - que pergunta e ADR apontam um para o outro;
  - que os ADRs têm todas as partes do modelo;
  - que a lista da pasta está completa.
- O ajuste da A4 foi reescrito com a sua decisão. CLAUDE.md, README, CONTRIBUTING, GOVERNANCE, os LEIA-ME e o mapa da organização foram atualizados.

## Pronto quando: passou?

| Critério do catálogo | Como foi medido | Resultado |
| --- | --- | --- |
| As 37 perguntas têm issue | `python tools/qualidade/decisoes.py`: 37 registros (36 decididas, 1 em aberto), ligados a 133 citações do catálogo, código 0. Sem os registros, o mesmo comando falhava com as 37 faltando | **Passou** |
| As 3 decisões fixas têm ADR aprovado pelo autor | Os 3 ADRs estão escritos e conferidos | **Falta a sua aprovação.** Eles estão "propostos". Com o seu "aprovado", passam a "aceito", com a data, e a aprovação vai para o diário |

Os 7 "PRs" entraram no branch da fase pelo gancho, cada um com a verificação completa passando:

| # | PR | Resultado |
| --- | --- | --- |
| 01 | Pasta de decisões e modelo de ADR | passou |
| 02 | Conferidor de decisões | passou |
| 03 | Registros das 37 perguntas, e o conferidor na verificação e no CI | passou |
| 04 | Os 3 ADRs | passou |
| 05 | Quadro ligado às decisões | passou |
| 06 | Rito do portão | passou |
| 07 | Documentos e ajuste da A4 | passou |

## Verificação

- `pwsh tools/verificar.ps1`: tudo certo, com 9 partes passando (uma nova: o registro de decisões) e 3 puladas (app, emulador e Rust). São 75 testes Python em 5 arquivos.
- `python acompanhamento/conferir.py`: Tudo certo.
- Todos os commits do branch estão assinados (DCO). Os links dos 98 arquivos `.md` foram conferidos e nenhum está quebrado.
- Evidências em [evidencias-0.04.0/](evidencias-0.04.0/):
  - [pronto-quando.md](evidencias-0.04.0/pronto-quando.md): o conferidor antes e depois, as 37 perguntas e os ADRs;
  - [merges/](evidencias-0.04.0/merges/): a verificação de cada um dos 7 merges;
  - [quadro-links.txt](evidencias-0.04.0/quadro-links.txt);
  - [verificacao.md](evidencias-0.04.0/verificacao.md).

## Auditoria da entrega anterior

A 0.03.0 estava em ordem:

- a verificação passou;
- tudo o que o diário diz existe;
- o "pronto quando" foi medido de verdade (10 merges e o teste quebrado barrado);
- o `main` e a tag já estavam no GitHub.

Quando conferi, o CI e o Scorecard rodavam pela primeira vez no GitHub; não vi o resultado final.

## O que deu diferente do plano

- **A confirmação é o ADR-0006, não o ADR-0003.** O Documento de Projeto (seção 22) já numera 24 decisões, de ADR00 a ADR23, e a confirmação é a ADR06 de lá. Mantive o mesmo número para a referência bater. Os números de 0000 a 0023 ficam reservados, e ADR novo começa em 0024.
- **"O tio" virou "o titular".** O texto "por que importa" do questionário cita a pessoa real que inspirou o projeto. Nos registros, que são públicos, troquei por "o titular", sem detalhe de ninguém real.
- **Corrigido de passagem:** o mapa da organização tinha um caractere estragado em `tools\verificar.ps1`.

## Limitações e o que ficou pendente

- **Os 3 ADRs esperam a sua aprovação** (abaixo). Sem ela, o "pronto quando" não fecha.
- **As outras 21 decisões da seção 22 do Documento de Projeto** ainda não têm ADR nesta pasta. Cada uma entra quando a subfase que mexe nela chegar. Algumas mudaram com as suas respostas e vão entrar já corrigidas: por exemplo, a ADR18 dizia C++ e agora é Rust (Q-16, Q-17).
- **Os registros não são issues do GitHub,** como você decidiu. Quem quiser comentar uma decisão abre uma issue comum de "ideia".
- **Q-15 continua em aberto** (depende de financiamento).
- O resultado do primeiro CI no GitHub (da 0.03.0) não foi conferido nesta sessão, e o CI da 0.04.0 só roda depois do push.
- As duas linhas da captação em `docs/LEIA-ME.md` e `organizacao.md` continuam sem commit, como você decidiu.

## Decisões que precisam do dono

1. **Aprovar os 3 ADRs** (D2): [ADR-0001](../decisoes/ADR-0001-ia-do-zero.md), [ADR-0002](../decisoes/ADR-0002-local-primeiro.md) e [ADR-0006](../decisoes/ADR-0006-confirmacao-antes-de-enviar.md). Responda "aprovado" ou diga o que mudar.
2. **Aprovar o [rito do portão](../metodo/rito-do-portao.md)** (tarefa 5: "combinar o rito").
3. Aprovar o merge no `main` e a tag `v0.04.0`. Depois disso, o push, se você quiser.

## Próxima subfase

0.05.0 · E1 · Política de dados de desenvolvimento (depende só da A4). O prompt vai no chat no fechamento e fica copiado em [docs/metodo/proxima-sessao.md](../metodo/proxima-sessao.md).
