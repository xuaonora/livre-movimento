# Livre Movimento 0.04.0 · A4 · Registro de decisões e rastreio

03/12/2026 · Especificação da subfase A4 do catálogo. Feita direto na conversa, sem subagentes, no branch `fase/0.04.0-a4`.

## Por que agora

É a próxima na ordem do catálogo, e a única dependência (A1) está feita. A E1 (política de dados) depende dela: a política nasce como ADR.

## O que entra, e de onde vem cada parte

Este plano só tem o que está nas tarefas do catálogo, nas decisões do dono (Q-xx) ou no que uma subfase anterior deixou anotado para esta. Nada além disso.

| # | O que entra | De onde vem |
| --- | --- | --- |
| 1 | `docs/decisoes/` com um `LEIA-ME.md` e o modelo de ADR (contexto, decisão, consequências), mais os campos de rastreio: situação, data, dono e as perguntas Q-xx ligadas | Tarefa 1 do catálogo |
| 2 | Um registro por pergunta, `docs/decisoes/perguntas/Q-01.md` a `Q-37.md`: a pergunta, a resposta do dono, a data, o dono, a situação (decidida ou em aberto) e as subfases do catálogo que dependem dela. É a "issue" de cada pergunta, com o rótulo `decisão-do-autor` escrito no próprio registro. Q-15 fica "em aberto" | Tarefa 2 do catálogo e o ajuste da A4 em `ajustes-ao-checklist.md` ("as issues são arquivos") |
| 3 | Três ADRs: **ADR-0001 IA do projeto, do zero** (Q-18, Q-16, Q-17), **ADR-0002 Local primeiro** (Q-37), **ADR-0003 Confirmação antes de enviar** (Q-36, Q-02 e o ajuste de 01/12). Nascem "propostos" e só viram "aceitos" com o seu "aprovado" no chat, registrado no diário | Tarefa 3 do catálogo |
| 4 | O quadro: o `checklist.html` já mostra as etapas A a U e as 109 subfases. A A4 liga cada Q-xx de uma subfase ao seu registro em `docs/decisoes/perguntas/`, para dar para ir da subfase à decisão e voltar | Tarefa 4 do catálogo |
| 5 | O rito do portão: `docs/metodo/rito-do-portao.md` e o modelo do relatório curto de limitações que cada portão leva ao dono antes da etapa seguinte | Tarefa 5 do catálogo e o CLAUDE.md, seção 5 |
| 6 | Um conferidor, `tools/qualidade/decisoes.py`, com testes, chamado pela verificação: as 37 perguntas têm registro, toda Q-xx citada no catálogo tem registro, as subfases de cada registro batem com o catálogo e todo ADR tem os campos do modelo | Para medir o "pronto quando" por comando, e não de olho (tarefas 2 e 3) |
| 7 | Documentos em dia: mapa da organização, `docs/LEIA-ME.md` (hoje diz que os ADRs entram em `docs/projeto/`; o catálogo diz `docs/decisoes/`), CLAUDE.md (seções 1, 10 e 12) e CONTRIBUTING (como propor uma decisão nova) | Regra de organização (CLAUDE.md, seção 3, item 5) |

## O que fica de fora

- **Issues de verdade no GitHub e um GitHub Project**: só se você escolher (decisão D1). Sem a sua escolha, nada sai do computador.
- ADRs das outras decisões (Q-01 a Q-37 viram registros de pergunta, não ADRs completos). Os ADRs novos nascem nas subfases que decidirem algo: a política de dados na E1, os casos cinzentos de bibliotecas na F1/H1, e assim por diante.
- Resolver a Q-15 (coleta de fala): continua em aberto, depende de financiamento.
- Trocar os nomes dos PDFs e o contato da Buritelo: continuam nas decisões abertas, fora desta subfase.

## Decisões

| Assunto | Decisão |
| --- | --- |
| D1 · Issues: arquivos ou GitHub | **Espera o dono.** O ajuste da A4 diz "sem remoto, as issues são arquivos", mas desde a 0.02.1 o projeto está no GitHub. Proposta: **ficam como arquivos** no repositório (que já é público, então qualquer pessoa lê), e o ajuste é reescrito para dizer o motivo: tudo pelo terminal, sem depender de login no GitHub, e o histórico fica no git. Issues de verdade pediriam instalar o `gh`, você fazer login e publicar 37 issues e um quadro. Mudar o texto do ajuste é mudar o roteiro, por isso também pede o seu ok |
| D2 · Aprovação dos 3 ADRs | **Espera o dono**, no fim da subfase: eu mostro os três textos e você responde "aprovado" (ou pede mudança). É o que fecha o "pronto quando" |
| Onde ficam os ADRs | `docs/decisoes/`, como diz o catálogo. A frase de `docs/LEIA-ME.md` e do mapa que fala em `docs/projeto/` é corrigida. `docs/projeto/decisoes-do-autor-2026-11-30.md` fica onde está, como a fonte das respostas |
| Numeração | ADRs como `ADR-0001-<tema>.md`, em ordem, sem reaproveitar número. ADR substituído não se apaga: muda a situação para "substituído pelo ADR-00NN" |
| Texto das perguntas | A pergunta de cada Q-xx sai do Questionário de decisões (PDF em `originais/impressao/`, só leitura), resumida em uma frase; a resposta vem do arquivo de decisões do dono, sem mudar o sentido |
| As duas linhas da captação | `docs/LEIA-ME.md` e `organizacao.md` têm duas linhas suas sem commit. Eu mudo só as minhas linhas e faço o commit só delas; as suas continuam fora do commit, como você decidiu na A3 |

## Pronto quando

> As 37 perguntas têm issue e as 3 decisões fixas têm ADR aprovado pelo autor.

Como vai ser medido:

- `python tools/qualidade/decisoes.py` lista 37 registros de pergunta (36 decididas, 1 em aberto), nenhuma Q-xx do catálogo sem registro e as subfases de cada registro batendo com o catálogo. A saída vai para `docs/fases/evidencias-0.04.0/`.
- Os 3 ADRs com a situação "aceito", a data e o seu "aprovado" registrado no diário como uma entrada `decisão`.
- `pwsh tools/verificar.ps1` com tudo certo, já com a parte nova das decisões.

## Etapas

Cada etapa entra no branch da fase como um "PR" (`pr/a4-NN-<tema>`, merge `--no-ff` pelo gancho, com o relatório gravado em `evidencias-0.04.0/merges/`), como na A3.

1. **Modelo e pasta:** `docs/decisoes/LEIA-ME.md` e `docs/decisoes/modelo-adr.md`.
2. **Conferidor:** `tools/qualidade/decisoes.py` e os testes, ligado ao `verificar.ps1`. Primeiro ele falha (não há registros), depois passa.
3. **Registros das 37 perguntas**, com as subfases tiradas do catálogo por script e conferidas pelo conferidor.
4. **Os 3 ADRs**, como "propostos".
5. **Quadro:** no `checklist.html`, as Q-xx viram links para os registros. Conferido abrindo a página.
6. **Rito do portão:** `docs/metodo/rito-do-portao.md` e o modelo do relatório de limitações.
7. **Documentos:** organização, `docs/LEIA-ME.md`, CLAUDE.md, CONTRIBUTING, `tools/LEIA-ME.md` e o ajuste da A4 (conforme a D1).
8. **Revisão e relatório**, com o pedido de aprovação dos 3 ADRs.

## Andamento

- [x] Auditoria da 0.03.0 (03/12): verificação passou, entregas existem, "pronto quando" medido. Nenhum problema.
- [x] Plano escrito (03/12). "Pode ir" do dono, com a D1: as issues ficam como arquivos.
- [x] Etapa 1 · modelo e pasta (PR 01).
- [x] Etapa 2 · conferidor, com 21 testes (PR 02). Sem os registros, ele falhava com as 37 perguntas faltando.
- [x] Etapa 3 · registros das 37 perguntas, e o conferidor ligado à verificação e ao CI (PR 03). As subfases de cada pergunta saíram do catálogo por script: 133 citações.
- [x] Etapa 4 · os 3 ADRs, propostos (PR 04). **Achado:** a seção 22 do Documento de Projeto já numera 24 decisões (ADR00 a ADR23). Para a referência bater, a confirmação ficou `ADR-0006` (a ADR06 de lá), não `ADR-0003` como no plano; os números 0000 a 0023 ficam reservados e ADR novo começa em 0024. O conferidor passou a aceitar intervalo na numeração (nunca número repetido); 23 testes.
- [x] Etapa 5 · quadro: no `checklist.html`, as Q-xx viram links para os registros (PR 05).
- [x] Etapa 6 · rito do portão (PR 06).
- [x] Etapa 7 · documentos e o ajuste da A4 reescrito (PR 07). **Achado:** o mapa da organização tinha um caractere de controle no lugar de `\v` em `tools\verificar.ps1`; corrigido.
- [x] Revisão e relatório (03/12). **Achado:** o texto "por que importa" do questionário fala do "tio", a pessoa que inspirou o projeto; nos registros públicos ficou "o titular", sem detalhe de ninguém real.
- [ ] Aprovação do dono: os 3 ADRs (D2), o rito do portão, o merge e a tag `v0.04.0`.
