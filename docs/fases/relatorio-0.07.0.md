# Livre Movimento 0.07.0 · B2 · Emuladores de referência

07/12/2026 · Relatório da entrega. Plano: [plano-0.07.0-B2-emuladores.md](plano-0.07.0-B2-emuladores.md).

## Em uma frase

Agora um comando cria do zero os emuladores do projeto, em português e no fuso de Brasília, e outro comando volta cada um ao "aparelho novo" em poucos segundos. Isso foi provado nos dois perfis de 4 GB. Os de 16 GB não cabem neste computador, e, no caminho, achamos e corrigimos o que travava o seu PC.

## O que foi feito

- **[ADR-0025](../decisoes/ADR-0025-versao-minima-android.md): a versão mínima é o Android 10.** Ele registra a sua decisão de 01/12. O que só existe do Android 11 em diante fica opcional. Está `proposto` e espera a sua aprovação.
- **Os 4 perfis num arquivo** ([perfis.toml](../../tools/emuladores/perfis.toml)): Android 10 e Android 16, cada um com 4 GB e com 16 GB.
  - Todos têm a tela do Galaxy A71 e os mesmos 4 núcleos: a única diferença entre 4 e 16 GB é a memória.
  - **Android 10 sem nada do Google:** prova que a assistente não depende do Google (ADR-0002).
  - **Android 16 com a Play Store:** como os celulares de verdade; a B4 instala os apps pela loja.
  - A versão exata de cada imagem ficou no `versoes.toml`, conferida pela verificação.
- **Um script** ([emuladores.ps1](../../tools/emuladores/LEIA-ME.md)) com 8 comandos:
  - `criar`: cria do zero, já em português e no fuso de Brasília, e salva o snapshot `aparelho-novo`;
  - `subir`, `parar` e `apagar`: ligam, desligam e apagam;
  - `limpar`: volta ao aparelho novo **com um comando**;
  - `salvar`: guarda o estado de agora com um nome (a B3 vai usar para o `agenda-carregada`);
  - `listar` e `provar`: mostram os perfis e medem o "pronto quando".
- **Proteções do computador no script** (vieram dos travamentos):
  - só liga um perfil se o computador tiver a memória dele mais 4 GB;
  - confere a memória livre antes de ligar e antes de voltar ao snapshot;
  - nunca liga dois perfis de 16 GB juntos;
  - liga o emulador sem estatísticas de uso nem relatório de falha para o Google.
- **[A nota de limites do emulador](../guias/limites-do-emulador.md):**
  - o que o emulador não mostra: espera real, microfone, bateria, processador de celular, apps da Samsung e rede de verdade;
  - os achados desta máquina.
- **O guia de instalação:**
  - o passo 6 troca o driver do Google (AEHD) pelo hipervisor do Windows (WHPX);
  - o passo 11 é novo: criar os emuladores.
  - O conferidor da máquina passa a avisar se o emulador ainda usa o AEHD, e o instalador grava onde ficam os emuladores (`ANDROID_AVD_HOME`).
- **Documentos em dia:** os LEIA-ME de `tools/`, `tools/emuladores/` e `docs/`, o da raiz e a organização da pasta.
- **Nesta máquina:**
  - a imagem do Android 10 sem Google (657 MB, do Google);
  - os dois emuladores de 4 GB em `B:\ferramentas\avd`, fora do projeto (uns 23 GB no disco);
  - o WHPX ligado e o AEHD desativado (por você).

## Pronto quando: passou?

| Critério do catálogo | Como foi medido | Resultado |
| --- | --- | --- |
| Os 4 perfis sobem do zero por script e voltam ao snapshot limpo com um comando | Medição final, num processo à parte, com um vigia de memória ligado. Primeiro, `apagar todos` deixou a pasta vazia. Depois, `criar todos` criou do zero. Por fim, o `provar` ligou cada perfil pelo snapshot e conferiu a versão do Android, a memória, a língua e o fuso. Em seguida "sujou" o aparelho (um arquivo e um ajuste), rodou o `limpar` e conferiu que a sujeira sumiu. Saídas em [medicoes.md](evidencias-0.07.0/medicoes.md) | **Passou nos 2 perfis de 4 GB.** Android 10: criado em 56 s, sobe em 3 s, volta ao limpo em 8 s. Android 16: criado em 154 s, sobe em 6 s, volta ao limpo em 7 s. **Os 2 de 16 GB não foram provados nesta máquina**: ela tem 15,7 GB de RAM, e o script os pula com um aviso. Foi a sua decisão de 04/12 ("deixar como limitação"); veja as limitações |

As 6 tarefas do catálogo:

| # | Tarefa | Como ficou |
| --- | --- | --- |
| 1 | Propor ao autor a versão mínima do Android e registrar em ADR | ADR-0025, `proposto`: **espera a sua aprovação** |
| 2 | Definir os AVDs: versão mínima e atual, cada uma com 4 GB e 16 GB | Os 4 perfis no `perfis.toml`, conferidos por 19 testes (`test_perfis.py`) |
| 3 | Imagens com e sem serviços Google, com o motivo | Android 10 sem Google e Android 16 com a Play Store; o motivo está no `perfis.toml`, no LEIA-ME e no `versoes.toml` |
| 4 | Versionar a configuração dos AVDs | Arquivos de configuração e o script, no git. Não usei o Gradle Managed Devices: ele precisa do projeto do app, que nasce na C1 |
| 5 | Snapshots "aparelho novo" e "agenda carregada" | O `aparelho-novo` existe e foi provado. O `agenda-carregada` fica para a **B3**, como você aprovou no plano: o nome está reservado e o comando `salvar` está pronto |
| 6 | Documentar o que o emulador não reproduz | [limites-do-emulador.md](../guias/limites-do-emulador.md) |

As capturas mostram os dois perfis logo depois de ligar pelo snapshot, em português: [Android 10](evidencias-0.07.0/lm-android10-4gb.png) e [Android 16](evidencias-0.07.0/lm-android16-4gb.png).

## O que travava o seu computador

- **O que aconteceu:** às 13:04 de 07/12, o PC travou de vez, 7 segundos depois de o script ligar o Android 10 pelo snapshot. O Windows registrou um desligamento inesperado sem tela azul, que é a marca de um driver de baixo nível preso.
- **O culpado provável era o AEHD,** o driver de aceleração do Google, que o próprio Google está aposentando. Você trocou pelo WHPX, do Windows.
- **Com o WHPX:**
  - o mesmo passo funcionou várias vezes sem travar;
  - os emuladores ficaram mais rápidos (o Android 16 foi criado em 161 s, contra 283 s).
- **O segundo perigo era a RAM.** Ao voltar um perfil de 16 GB ao snapshot, a RAM livre caiu a 0,1 GB, e o vigia desligou o emulador antes de travar.
- **Por isso o script agora confere a memória antes de ligar.** Na medição final, a RAM livre do computador nunca ficou abaixo de 3,5 GB.

## Verificação

- `pwsh tools/verificar.ps1`: tudo certo.
  - 11 partes passaram e 3 foram puladas (o app e o runtime ainda não existem).
  - São 183 testes Python em 10 arquivos, contra 151 em 8 na 0.06.0.
  - Relatório em [verificacao.md](evidencias-0.07.0/verificacao.md).
- `pwsh tools/verificar-ambiente.ps1`: ambiente certo, com a aceleração pelo WHPX.
- `python acompanhamento/conferir.py`: Tudo certo.
- Os 4 merges de etapa passaram pelo gancho, com a verificação completa ([merges/](evidencias-0.07.0/merges/)).
- Nas evidências, a sua pasta de usuário foi trocada por `%USERPROFILE%`.

## Auditoria da entrega anterior

A 0.06.0 estava em ordem:

- a verificação passou no `main` (151 testes) e o conferidor da máquina deu "ambiente certo";
- existe tudo o que o diário diz;
- a tag `v0.06.0` aponta para o merge;
- o "pronto quando" foi medido.

As linhas da captação seguem sem commit, como você deixou. Nos commits e no merge, guardei as linhas de lado e devolvi sem mudança.

## O que deu diferente do plano

- **O Android 10 precisou de dois ajustes nesta versão do emulador (37.3):**
  - ele trava sem janela, então liga com a janela escondida;
  - ele trava com o Wi-Fi virtual, então vai sem ele. A internet continua pelos dados móveis: a captura mostra "LTE".
- **A língua no Android 16:** a opção do emulador não funciona na imagem com a Play Store. O script grava a língua nos ajustes do sistema e reinicia o aparelho uma vez.
- **Os travamentos levaram a duas mudanças fora do plano:** a troca do AEHD pelo WHPX (decisão sua) e as proteções de memória no script.
- **Os emuladores ocupam mais disco que o previsto:** uns 14 GB o de Android 10 e 9 GB o de Android 16. O plano dizia de 6 a 10 GB.
- **Commits de correção no branch:**
  - um commit de documentos tirou por engano a linha do `.gitignore` da organização; outro commit devolveu;
  - dois arquivos ganharam caracteres de controle (o problema do `\f` e do `\a` que o CLAUDE.md avisa) e foram corrigidos antes do commit.

## Limitações e o que ficou pendente

- **Os perfis de 16 GB não rodam neste computador.**
  - Eles estão definidos e testados no arquivo, e o script os cria numa máquina com 20 GB ou mais de RAM.
  - Aqui, o Android 16 de 16 GB esgotou a RAM ao ligar.
  - O Android 10 de 16 GB chegou a ser criado, mas voltar ao snapshot esgotou a RAM.
  - Até haver um computador com 32 GB, o "pronto quando" vale só para os de 4 GB.
- **Uma vez, o `adb` não conectou** depois de ligar o Android 10 pelo snapshot, logo depois de outra medição. Em 4 tentativas seguidas, ligou normalmente. Está anotado na nota de limites, para observar.
- **O snapshot `agenda-carregada` é da B3**, como combinado.
- **Linux e macOS:** o script tem os caminhos, mas só foi provado no Windows. Rodar os emuladores no CI é da B5.
- **O CLAUDE.md** é atualizado no fechamento, depois da sua aprovação.

## Decisões que precisam do dono

- **Aprovar o [ADR-0025](../decisoes/ADR-0025-versao-minima-android.md)** (Android 10 como versão mínima). Com a aprovação, ele vira `aceito` e a tarefa 1 fica feita.
- O merge no `main` e a tag `v0.07.0`. O push fica com você.

## Próxima subfase

0.08.0 · B3 · Dados fictícios. O prompt vai no chat no fechamento e fica copiado em [docs/metodo/proxima-sessao.md](../metodo/proxima-sessao.md).
