# Livre Movimento 0.08.0 · B3 · Dados fictícios

07/12/2026 · Especificação da subfase B3 do catálogo. Feita direto na conversa, sem subagentes, no branch `fase/0.08.0-b3`.

## Por que agora

É a próxima na ordem do catálogo, e a dependência (B2, emuladores de referência) está feita. A B4 (apps-alvo) precisa da agenda fictícia carregada.

## O que entra, e de onde vem cada parte

Este plano só tem o que está nas tarefas do catálogo, nas decisões do dono (Q-xx) ou no que uma subfase anterior deixou anotado para esta. Nada além disso.

| # | O que entra | De onde vem |
| --- | --- | --- |
| 1 | `data/ficticios/agenda.json`: Ana (filha), Ana (farmácia), Amanda, esposa, João, Pedro, Lucas e irmã, com números que não existem | Tarefa 1 do catálogo; ADR-0024 (pasta `data/ficticios/` e a marca "fictício") |
| 2 | Comando que carrega a agenda no emulador pelo provedor de contatos do Android (`adb shell content insert`) | Tarefa 2 do catálogo |
| 3 | `data/ficticios/roteiro-sms-chamadas.json` e o comando que manda SMS e liga para o emulador pelo console (`sms send`, `gsm call`) | Tarefa 3 do catálogo |
| 4 | `data/ficticios/conversas.json`: recado que pede resposta, grupo da família e notificação bancária falsa; a parte de SMS é carregada no emulador, o grupo fica guardado para a B4 (WhatsApp) | Tarefa 4 do catálogo |
| 5 | A marca que nunca aparece em dado real em todo dado fictício, conferida por teste | Tarefa 5 do catálogo |
| 6 | Teste automático das duas Anas distintas (no arquivo e no emulador, depois de carregar) | "Pronto quando" do catálogo |
| 7 | O snapshot `agenda-carregada` nos perfis de 4 GB | Anotado pela B2 para a B3 (tools/emuladores/LEIA-ME.md) |

## O que fica de fora

- Instalar o WhatsApp, contas de teste e o emulador destinatário: B4. O grupo da família fica só no arquivo até lá.
- Rede lenta e emuladores no CI: B5.
- Perfis de 16 GB: não rodam neste computador (limitação aceita na B2).
- Qualquer voz ou áudio: nunca vai para `data/`.

## Decisões

| Assunto | Decisão |
| --- | --- |
| Pasta | `data/ficticios/` (a do ADR-0024), não `data/ficticio/` como escreveu o catálogo. Não mudo o catálogo |
| A marca (tarefa 5) | O prefixo **`LMFIC`**: vai no campo de nota de cada contato, no começo de cada SMS ("LMFIC ...") e no id de tudo. O nome do contato fica só "Ana", porque é isso que a assistente vai ouvir. Os números usam o DDD 14 com o bloco `9 0000-0xxx`, que não é distribuído a celulares (mesmo assim levam "fictício" na linha, pela barreira). O e-mail, quando houver, usa `@lmfic.invalid` (domínio que a internet reserva para não existir) |
| SMS de histórico | Só SMS recebido, pelo console (`sms send`). Gravar SMS "enviado" direto no banco do Android exige ser o app de SMS padrão; isso fica para quando houver app (anoto como limitação) |
| Onde fica o comando | `tools/dados/ficticios.ps1` (carregar, mensagens, ligar, conferir, tudo), com LEIA-ME, e a lógica de leitura e conferência em Python testável (`tools/dados/ficticios.py` e `test_ficticios.py`) |
| Um comando | `pwsh tools/dados/ficticios.ps1 tudo <perfil>`: volta ao `aparelho-novo`, carrega agenda e conversas, confere e salva o `agenda-carregada` |

Nenhuma decisão de peso grande: não muda comportamento da assistente, nem o roteiro, nem sai do computador.

## Pronto quando

"Um comando carrega agenda e conversas, e um teste automático confirma as duas Anas distintas."

Como vai ser medido: nos 2 perfis de 4 GB, `pwsh tools/dados/ficticios.ps1 tudo <perfil>` a partir do aparelho novo; o subcomando `conferir` lê os contatos e os SMS do emulador (`content query`) e confere os 8 contatos, as duas Anas com números e rótulos diferentes, e os SMS com o prefixo. O teste do arquivo (`test_ficticios.py`) roda na verificação. Saídas e capturas em `docs/fases/evidencias-0.08.0/`.

## Etapas

1. **Dados:** agenda, conversas e roteiro em `data/ficticios/`, e os testes do arquivo (duas Anas distintas, prefixo, números fictícios). Passa no `dados.py` e na barreira.
2. **Carga:** o script carrega a agenda, manda os SMS e as ligações e confere no emulador. Testado no Android 10 de 4 GB.
3. **Snapshot e prova:** `tudo` nos dois perfis de 4 GB, snapshot `agenda-carregada`, capturas e medição.
4. **Documentos:** LEIA-ME de `tools/dados/` e de `data/ficticios/`, `tools/LEIA-ME.md`, a organização e a nota de limites.

## Andamento

- [x] Auditoria da 0.07.0 registrada no diário (07/12/2026).
- [x] Plano escrito (07/12/2026). O dono deu o "pode ir".
- [x] Etapa 1 · Dados (07/12): agenda, conversas e roteiro em data/ficticios/, conferidor e 23 testes. Achado: os JSON não aceitam cabeçalho de licença; entraram no REUSE.toml.
- [x] Etapa 2 · Carga (07/12): tools/dados/ficticios.ps1 tudo passou no Android 10 de 4 GB em 32 s. Achado: o shell do adb não lê o registro de chamadas (pede READ_CALL_LOG); as chamadas são conferidas pelo dumpsys telecom, que mostra só os últimos dígitos.
- [ ] Etapa 3 · Snapshot e prova.
- [x] Etapa 4 · Documentos (07/12).
- [ ] Revisão e relatório.
- [x] Aprovação do dono ('Aprovo, pode fechar'), merge e tag `v0.08.0` (07/12/2026).
