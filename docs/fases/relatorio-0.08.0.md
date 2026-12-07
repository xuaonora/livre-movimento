# Livre Movimento 0.08.0 · B3 · Dados fictícios

07/12/2026 · Relatório da entrega. Plano: [plano-0.08.0-B3-dados-ficticios.md](plano-0.08.0-B3-dados-ficticios.md).

## Em uma frase

Agora o projeto tem uma agenda e conversas de teste totalmente inventadas, e um comando só põe tudo isso no emulador e confere que as duas Anas são duas pessoas diferentes.

## O que foi feito

- **Os dados inventados**, em [data/ficticios/](../../data/ficticios/LEIA-ME.md):
  - `agenda.json`: 8 contatos. São Ana (filha), Ana (farmácia), Amanda, Marta (esposa), João, Pedro, Lucas e Cida (irmã);
  - `conversas.json`: o recado da filha que pede resposta, o recado da outra Ana (a da farmácia), uma notificação de banco falsa e o grupo da família;
  - `roteiro.json`: a ordem dos SMS e das duas chamadas perdidas no emulador.
- **A marca `LMFIC`** está em tudo:
  - no código de cada contato e conversa;
  - na nota de cada contato, dentro do aparelho;
  - no começo de cada mensagem.

  O nome do contato fica só "Ana", porque é o que a assistente vai ouvir. Os números são do DDD 14, num bloco escolhido para não ser de ninguém (`9 0000-0xxx`).
- **O comando único** ([tools/dados/](../../tools/dados/LEIA-ME.md)): `pwsh tools/dados/ficticios.ps1 tudo <perfil>`.
  - Ele volta o emulador ao aparelho novo.
  - Carrega a agenda e manda os SMS e as chamadas.
  - Confere o aparelho. Se tudo estiver certo, salva o snapshot `agenda-carregada`, que a B2 tinha deixado para esta subfase.
- **O conferidor e os testes:** 26 testes novos. Eles conferem:
  - as duas Anas distintas, a marca e os números do bloco;
  - os itens que o catálogo pede;
  - e que a conferência do aparelho acusa os erros, como as Anas fundidas num contato só, um SMS que não chegou ou uma chamada que faltou.
- **Documentos em dia:** os LEIA-ME de `tools/dados/`, `data/ficticios/`, `tools/` e `tools/emuladores/`, a organização da pasta e a nota de limites do emulador. Os arquivos JSON não aceitam cabeçalho de licença, por isso entraram no `REUSE.toml`.

## Pronto quando: passou?

| Critério do catálogo | Como foi medido | Resultado |
| --- | --- | --- |
| Um comando carrega agenda e conversas, e um teste automático confirma as duas Anas distintas | Rodei `ficticios.ps1 tudo` nos 2 perfis de 4 GB, partindo do emulador desligado. No fim, o comando lê o aparelho e confere 8 contatos, as 2 Anas (contatos diferentes e números diferentes), os 4 SMS e as 2 chamadas perdidas. Depois liguei o Android 10 direto no snapshot `agenda-carregada` e conferi de novo. Os testes também rodam na verificação | **Passou.** Android 10: 30 s. Android 16: 77 s. O snapshot liga em 3 s e confere. Saídas em [tudo-android10-4gb.txt](evidencias-0.08.0/tudo-android10-4gb.txt), [tudo-android16-4gb.txt](evidencias-0.08.0/tudo-android16-4gb.txt) e [snapshot-agenda-carregada.txt](evidencias-0.08.0/snapshot-agenda-carregada.txt) |

As 5 tarefas do catálogo:

| # | Tarefa | Como ficou |
| --- | --- | --- |
| 1 | Agenda fictícia versionada | `data/ficticios/agenda.json`. Dei nome à esposa (Marta) e à irmã (Cida), porque o catálogo só diz o parentesco |
| 2 | Script que carrega pelo provedor de contatos | `ficticios.ps1 carregar`, pelo `content insert` do Android |
| 3 | SMS e chamadas pelo console do emulador | `ficticios.ps1 mensagens`, com `sms send` e `gsm call`. As chamadas tocam e desligam sem atender, então ficam como perdidas |
| 4 | Conversas com histórico | O recado que pede resposta, o banco falso e o grupo da família. O grupo é do WhatsApp e fica no arquivo até a B4 |
| 5 | Prefixo que nunca aparece em dado real | `LMFIC`, conferido pelos testes e no aparelho |

Capturas: a [agenda no Android 16](evidencias-0.08.0/agenda-android16.png), com as duas Anas, e os [SMS no Android 10](evidencias-0.08.0/sms-android10.png), com os dois recados de "Ana" e o banco falso.

## Verificação

- `pwsh tools/verificar.ps1`: tudo certo. Passaram 11 partes e 3 foram puladas (o app e o runtime ainda não existem). São 209 testes em 11 arquivos, contra 183 na 0.07.0 ([verificacao.md](evidencias-0.08.0/verificacao.md)).
- `python acompanhamento/conferir.py`: Tudo certo.
- Os 2 merges de etapa passaram pelo gancho, com a verificação completa ([merges/](evidencias-0.08.0/merges/)).

## Auditoria da entrega anterior

A 0.07.0 estava em ordem:

- a verificação passou no `main`;
- existe tudo o que o diário diz;
- a tag `v0.07.0` está no merge;
- o "pronto quando" foi medido nos perfis de 4 GB.

As linhas da captação continuam sem commit, como você deixou. Guardei de lado nos commits e devolvi sem mudança.

## O que deu diferente do plano

- **O Android não deixa o `adb` ler o registro de chamadas.** Por isso a conferência usa o histórico do serviço de telefonia, que esconde o número:
  - no Android 10, ele mostra os 2 últimos dígitos, e a conferência é feita por eles;
  - no Android 16, ele esconde o número inteiro, e a conferência só conta quantas chamadas perdidas chegaram.
- **O Android 16 recusa dois-pontos** nos dados de contato. A nota mudou de "fictício: Ana" para "fictício, Ana", e o conferidor passou a recusar `:` nesses campos.
- **Um erro do Android 16 passava em silêncio:** a primeira carga parecia certa, mas as notas não tinham entrado. A conferência do aparelho pegou isso. O script agora para no primeiro erro.
- **Os SMS vão sem acento** ("Voce", "farmacia"). Não testei se o console do emulador manda acento; deixei sem, por segurança.
- **Um commit de correção:** o primeiro merge falhou na verificação de licenças (os JSON sem licença). Acrescentei os JSON ao `REUSE.toml` e o merge passou.

## Limitações e o que ficou pendente

- **Só SMS recebido.** O SMS "enviado" pelo titular está no arquivo, mas não entra no aparelho: gravar um SMS enviado exige ser o app de SMS padrão.
- **O grupo da família só existe no arquivo** até a B4 instalar o WhatsApp.
- **No Android 16, a chamada é conferida só pela quantidade.**
- **Os números do bloco `9 0000-0xxx` foram escolhidos para não ser de ninguém**, mas o Brasil não tem uma faixa oficial de números de teste. Os números nunca saem do emulador.
- **Os perfis de 16 GB** continuam fora deste computador (limitação da B2).
- **A captura da agenda no Android 10** saiu em branco (o app de contatos ainda carregava). A agenda está conferida pela saída do comando.

## Decisões que precisam do dono

- Nenhuma nova. Falta só a aprovação para o merge e a tag `v0.08.0`. O push fica com você.

## Próxima subfase

0.09.0 · B4 · Apps-alvo no emulador. O prompt vai no chat no fechamento e fica copiado em [docs/metodo/proxima-sessao.md](../metodo/proxima-sessao.md).
