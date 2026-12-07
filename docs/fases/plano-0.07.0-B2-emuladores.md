# Livre Movimento 0.07.0 · B2 · Emuladores de referência

04/12/2026 · Especificação da subfase B2 do catálogo. Feita direto na conversa, sem subagentes, no branch `fase/0.07.0-b2`.

## Por que agora

É a próxima na ordem do catálogo, e a única dependência (B1, a máquina de desenvolvimento) está feita: a tag `v0.06.0` existe e a auditoria passou.

## O que entra, e de onde vem cada parte

Este plano só tem o que está nas tarefas do catálogo, nas decisões do dono (Q-xx) ou no que uma subfase anterior deixou anotado para esta. Nada além disso.

| # | O que entra | De onde vem |
| --- | --- | --- |
| 1 | **ADR da versão mínima do Android:** `docs/decisoes/ADR-0025-versao-minima-android.md`, Android 10 (API 29), com as APIs do Android 11 em diante como opcionais. Entra `proposto` e vira `aceito` com a sua resposta. A Q-29 passa a apontar para ele | Tarefa 1; Q-29 e ajuste de 01/12 |
| 2 | **Os 4 perfis:** Android 10 e Android 16 (o atual, API 36), cada um com 4 GB e com 16 GB de RAM. Tela igual à do Galaxy A71 (1080 × 2400), o primeiro aparelho real | Tarefa 2; Q-29 (Galaxy A71) |
| 3 | **As imagens do sistema, uma sem e outra com os serviços do Google,** com o motivo anotado (veja "Decisões"), e a versão exata de cada imagem no `tools/ambiente/versoes.toml`, conferida pela parte `versoes` da verificação | Tarefa 3; B1 (versões fixas num arquivo só) |
| 4 | **A configuração dos perfis em arquivo** (`tools/emuladores/perfis.toml`) e um script (`tools/emuladores/emuladores.ps1`) que cria, sobe, para, salva e volta ao snapshot de cada perfil, com testes | Tarefa 4; "pronto quando" |
| 5 | **Os snapshots:** "aparelho novo" (o aparelho logo depois de ligar pela primeira vez, em português do Brasil e no fuso de Brasília) e o lugar do "agenda carregada" (veja "Decisões") | Tarefa 5 |
| 6 | **A nota de limites do emulador** (`docs/guias/limites-do-emulador.md`): espera real, microfone, bateria e o que mais o emulador não mostra | Tarefa 6; Documento de Projeto, seções 15 e 19 ("o emulador compara comportamento") |
| 7 | Documentos em dia: LEIA-ME de `tools/` e de `tools/emuladores/`, o guia de instalação (um passo a mais), a organização da pasta, o LEIA-ME da raiz e o CLAUDE.md, seção 4 | Organização da pasta (CLAUDE.md, seção 3, item 5) |

## O que fica de fora

- **A agenda fictícia e o script que carrega os contatos:** **B3** (dados fictícios). Por isso o snapshot "agenda carregada" depende de você (veja "Decisões").
- **WhatsApp, apps-alvo e o segundo emulador que recebe a mensagem:** **B4**.
- **O comando `up|reset|down` do ambiente inteiro, gravação de tela, rede lenta e o reset no CI:** **B5**. A B2 entrega só os emuladores e o "volta ao snapshot limpo".
- **Gradle Managed Devices:** precisam do projeto Gradle do app, que nasce na **C1**. Veja "Decisões".
- **Medir espera, microfone e bateria:** só em aparelho real (**P1**, com o Galaxy A71).
- **O emulador `Pixel_9_API_36` que já existe nesta máquina:** fica como está; não é do projeto.

## Decisões

| Assunto | Decisão |
| --- | --- |
| Nomes dos perfis | `lm-android10-4gb`, `lm-android10-16gb`, `lm-android16-4gb` e `lm-android16-16gb` |
| **Imagens: com e sem Google** | **Android 10 sem os serviços do Google** (imagem AOSP "default"): prova que a assistente não depende de nada do Google, como manda o ADR-0002 (local primeiro), e é o pior caso de aparelho. **Android 16 com a Play Store** (imagem "google_apis_playstore", a mesma que já está aqui): é como os celulares de verdade, e a B4 vai precisar da loja para instalar os apps. As duas são x86_64, as únicas que rodam rápido neste processador |
| Como versionar | Arquivos de configuração (`perfis.toml`) e o script, e não Gradle Managed Devices: estes só existem dentro de um projeto Gradle (C1) e não guardam snapshots com nome. Na C1 dá para ligar os perfis ao Gradle, se for útil |
| Onde ficam os emuladores | Fora do projeto e fora do disco C: em `B:\ferramentas\avd` (o script usa a variável `ANDROID_AVD_HOME`, sem mexer nas do sistema). Cada perfil ocupa uns 6 a 10 GB com os snapshots; há 170 GB livres no B: |
| Memória de 16 GB numa máquina de 16 GB | Medi hoje: um emulador de 16 GB sobe aqui em 30 s e o Android enxerga os 16 GB. Mas este computador tem 15,7 GB, então o perfil de 16 GB mostra o que o app "vê", não a folga real de um aparelho de 16 GB. O script nunca sobe dois perfis de 16 GB juntos. Isso entra na nota de limites |
| Processador e tela iguais nos 4 | Mesmo número de núcleos e mesma tela nos quatro, para que a única diferença entre 4 GB e 16 GB seja a memória. Que um aparelho barato de 4 GB também tem processador mais fraco entra na nota de limites |
| **Snapshot "agenda carregada"** (espera o dono) | A agenda fictícia e o script que carrega os contatos são da B3. **Proposta:** a B2 deixa pronto o comando que salva e volta a qualquer snapshot com nome, cria o "aparelho novo" de verdade e reserva o nome "agenda carregada"; a **B3** cria esse snapshot quando a agenda existir (fica anotado "para B3" no relatório e no diário). Alternativa: a B2 já carrega uma agenda provisória só com as duas Anas, que a B3 troca depois; mas isso adianta um pedaço da B3 |
| **Downloads** (espera o dono) | Só uma imagem nova, das fontes oficiais do Google: Android 10 AOSP x86_64 (uns 1 a 1,5 GB, fora da pasta do projeto). A do Android 16 com Play Store já está instalada. Nada de base de voz |
| Etapas como "PRs" | Como desde a A3: um `pr/b2-NN-<tema>` por etapa, com `git merge --no-ff` no branch da fase, passando pela verificação no gancho |
| As duas linhas da captação | Continuam sem commit no `main`, como você deixou. Se uma etapa mexer na organização ou no `docs/LEIA-ME.md`, guardo as linhas de lado e devolvo, como na B1 |

Decisões de peso grande (CLAUDE.md, seção 3, item 3) ficam marcadas "espera o dono" até ele responder.

## Pronto quando

> Os 4 perfis sobem do zero por script e voltam ao snapshot limpo com um comando.

Como vai ser medido:

1. **Do zero:** apago a pasta `B:\ferramentas\avd` e rodo `pwsh tools/emuladores/emuladores.ps1 criar` uma vez. O script cria os 4 perfis, sobe cada um, espera o Android terminar de ligar, ajusta língua e fuso, salva o snapshot "aparelho novo" e desliga. Conto o tempo de cada um e confiro dentro do Android a versão (`ro.build.version.sdk` = 29 ou 36) e a memória (`MemTotal` perto de 4 ou 16 GB).
2. **Volta ao limpo com um comando:** em cada perfil, subo, "sujo" o aparelho (crio um arquivo e mudo um ajuste) e rodo `pwsh tools/emuladores/emuladores.ps1 limpar <perfil>`. Passa se o arquivo e o ajuste somem e o aparelho volta em segundos, sem ligar do zero.
3. A saída inteira dos dois testes vai para `docs/fases/evidencias-0.07.0/perfis-do-zero.md`, com uma captura de cada perfil.
4. Os testes automáticos (`test_emuladores.py`) conferem que os 4 perfis estão no arquivo, com as memórias e as imagens certas, e que as imagens estão fixadas no `versoes.toml`.

## Etapas

1. **ADR da versão mínima:** o ADR-0025, `proposto`, a Q-29 ligada a ele e a lista do `docs/decisoes/LEIA-ME.md`. Testado pelo `decisoes.py`.
2. **Perfis e imagens em arquivo:** `tools/emuladores/perfis.toml`, as imagens em `versoes.toml` e os testes.
3. **O script:** `emuladores.ps1` com `criar`, `subir`, `parar`, `salvar`, `limpar` e `listar`, com testes do que não precisa de emulador.
4. **Criar os 4 perfis e o "aparelho novo"** nesta máquina e medir o "pronto quando".
5. **Nota de limites do emulador.**
6. **Documentos:** LEIA-MEs, guia de instalação, organização, LEIA-ME da raiz e CLAUDE.md.
7. **Evidências, revisão e relatório.**

## Andamento

- [x] Auditoria da 0.06.0 (04/12/2026): verificação "tudo certo" no `main`, o que o diário diz existe e o "pronto quando" da B1 foi medido. Entrada no diário.
- [x] Teste rápido antes do plano (04/12/2026): o emulador `Pixel_9_API_36` subiu aqui com 16 GB, sem gravar nada nele (`-read-only`), em 30 s; o Android viu 16 GB.
- [x] Plano escrito (04/12/2026). O dono deu o "pode ir" com as duas propostas: o snapshot "agenda carregada" fica para a B3 e a imagem do Android 10 sem Google pode ser baixada (657 MB, do Google).
- [x] Etapa 1 · ADR da versão mínima (04/12): ADR-0025 `proposto`, ligado à Q-29 e listado. Espera a aprovação do dono na entrega.
- [x] Etapa 2 · Perfis e imagens em arquivo (04/12): `perfis.toml`, `perfis.py`, as imagens em `versoes.toml` (`[android.imagens]`, conferidas pelo `versoes.py`) e 22 testes novos.
- [x] Etapa 3 · O script (04/12): `emuladores.ps1` com `listar`, `criar`, `subir`, `limpar`, `salvar`, `parar`, `apagar` e `provar`, e 8 testes sem emulador. O instalador passa a gravar o `ANDROID_AVD_HOME` no `ambiente.ps1` (nesta máquina, acrescentado à mão em `B:\ferramentas\ambiente.ps1`). Achados:
  - **o Android 10 trava sem janela** (`-no-window`) com o emulador 37.3; liga com a janela escondida (`-qt-hide-window`), e só se o emulador ficar no mesmo console (`-NoNewWindow`);
  - **a língua**: o `-change-locale` só funciona na imagem sem Play Store; no Android 16, o script grava a língua nos ajustes e reinicia uma vez;
  - **os perfis de 16 GB não ligam aqui**: o emulador reserva a memória toda de uma vez na memória virtual do Windows, e falta espaço (uns 15 GB livres, precisa de 18). O script avisa antes. **Decisão do dono: fica como limitação** (diário).
- [x] Etapa 4 · Os perfis do zero e o "pronto quando" (07/12). O caminho:
  - 1ª medição: a sessão foi cortada no meio;
  - 2ª: os dois perfis de 4 GB foram criados do zero, mas o Android 10 não ligou pelo snapshot: tela parada e `adb` "offline". Causa: o Wi-Fi virtual. O Android 10 passou a ir sem ele (`opcoes` em `perfis.toml`) e então ligou pelo snapshot em 6 s;
  - achado: o script tomava o fim do `emulator.exe`, que só dá a partida, por um emulador fechado. Corrigido: agora ele olha o processo do qemu. O emulador também passou a ligar sem estatísticas e sem relatório de falha para o Google;
  - 3ª (12:58): os dois perfis de 4 GB foram criados do zero (77 s e 283 s), e **o computador travou de vez às 13:04:56**, ao ligar o Android 10 pelo snapshot. Provável culpado: o driver AEHD 2.2. **Decisão do dono: trocar pelo hipervisor do Windows (WHPX)**. Ele liga a "Plataforma do Hipervisor do Windows" como administrador e reinicia; depois eu desligo o AEHD e meço de novo, um emulador por vez. Saídas em `evidencias-0.07.0/medicoes.md`.
- [x] Etapa 5 · Nota de limites (`docs/guias/limites-do-emulador.md`), com os achados desta máquina.
- [x] Etapa 6 · Documentos: LEIA-ME de `tools/` e de `tools/emuladores/`, guia de instalação (passo 11), organização, LEIA-ME da raiz e de `docs/`. Falta o CLAUDE.md, no fechamento.
  - depois do WHPX (13:30), um perfil por vez e com um vigia de memória: os dois de 4 GB criam e voltam ao limpo sem travar. O dono autorizou tentar os de 16 GB: o Android 10 de 16 GB foi criado, mas voltar ao snapshot esgotou a RAM (0,1 GB livre, o vigia desligou), e o Android 16 de 16 GB esgotou a RAM ao reiniciar. O script passou a exigir um computador com a memória do perfil mais 4 GB;
  - **medição final do zero (13:49): os 2 perfis de 4 GB passaram**; os de 16 GB foram pulados com aviso. Capturas e saídas em `evidencias-0.07.0/`.
- [x] Revisão e relatório (07/12): verificação completa "tudo certo" (183 testes), conferir.py "Tudo certo", ambiente certo com o WHPX. Relatório em `relatorio-0.07.0.md`. A B2 está "em revisão".
- [ ] Aprovação do dono, merge e tag `v0.07.0`.
