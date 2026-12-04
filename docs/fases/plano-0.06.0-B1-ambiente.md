# Livre Movimento 0.06.0 · B1 · Máquina de desenvolvimento

04/12/2026 · Especificação da subfase B1 do catálogo. Feita direto na conversa, sem subagentes, no branch `fase/0.06.0-b1`.

## Por que agora

É a próxima na ordem do catálogo, e a única dependência (A1, o repositório) está feita. Antes do primeiro código (C1, o esqueleto do app, e o runtime em Rust), todo mundo precisa usar as mesmas versões das ferramentas, senão o que compila numa máquina falha noutra.

## O que entra, e de onde vem cada parte

Este plano só tem o que está nas tarefas do catálogo, nas decisões do dono (Q-xx) ou no que uma subfase anterior deixou anotado para esta. Nada além disso.

| # | O que entra | De onde vem |
| --- | --- | --- |
| 1 | **O arquivo de versões** `tools/ambiente/versoes.toml`: JDK, Android SDK (plataforma, build-tools, platform-tools, cmdline-tools), NDK, Gradle, Python e Rust, cada um com a versão exata e de onde baixar. É a fonte única: o guia, o script e o CI leem dele | Tarefa 1 do catálogo; Q-17 (Kotlin, Rust e Python) |
| 2 | **O guia de instalação** `docs/guias/instalacao.md`, para Windows, Linux e macOS, passo a passo, só pelo terminal, terminando em "rode `pwsh tools/verificar-ambiente.ps1`" | Tarefa 2; CLAUDE.md, seção 4 (tudo pelo terminal) |
| 3 | **O script `tools/verificar-ambiente.ps1`** (PowerShell 7, roda nos três sistemas): confere cada versão do arquivo, o `JAVA_HOME` (aqui o `java` do caminho é o Java 8), o `ANDROID_HOME`, os pacotes do SDK, a aceleração do emulador (`emulator -accel-check`) e a memória; diz o que falta e como corrigir, em português. Com testes (`test_versoes.py` para o arquivo de versões) | Tarefa 3 |
| 4 | **Rust próprio do projeto**, com `rustup` instalado fora da pasta e sem tocar no Rust do Buritelo (`%LOCALAPPDATA%\PlexaValidades\dev`), e as versões fixas também num `rust-toolchain.toml` | CLAUDE.md, seção 4 ("a B1 decide se o projeto usa uma instalação própria"); ajustes do checklist, parte B1 |
| 5 | **A prova da máquina limpa:** seguir o guia do zero, numa máquina sem nada instalado, e corrigir no guia cada passo que falhar. Cada falha e a correção vão para as evidências | Tarefa 4; "pronto quando" |
| 6 | **Um job novo no CI** (`ambiente.yml`) que segue o guia em máquinas novas do GitHub (Windows, Linux e macOS) e roda o `verificar-ambiente.ps1`: é a "máquina limpa" de Linux e macOS, que não temos aqui | Tarefa 4 e "pronto quando" (o guia é para os três sistemas); A3 (o CI roda o que a verificação roda) |
| 7 | Documentos em dia: `tools/LEIA-ME.md`, CONTRIBUTING (aponta para o guia), organização da pasta, LEIA-ME da raiz e CLAUDE.md, seção 4 | Organização da pasta (CLAUDE.md, seção 3, item 5) |

## O que fica de fora

- **O projeto do app de verdade** (Gradle, módulos, `gradlew check`): **C1** (esqueleto modular). Ver a decisão "O que a B1 compila", abaixo.
- **O projeto do runtime em Rust** (`runtime/`, `cargo fmt/clippy/test` na verificação): subfase do runtime. A B1 só instala e confere o Rust.
- **Os emuladores de referência** (AVDs de 4 GB e 16 GB, Android 10 e atual, snapshots): **B2**. A B1 só confere que a aceleração do emulador funciona.
- **Ambiente de treino** (PyTorch, GPU, CUDA): a subfase do primeiro treino (F3/F5). A B1 fixa só a versão do Python.
- **ExecuTorch** (Q-16): quando o runtime nascer.

## Decisões

| Assunto | Decisão |
| --- | --- |
| Onde ficam as versões | `tools/ambiente/versoes.toml` (TOML, que o Python lê sem biblioteca e uma pessoa entende). Na raiz só entra o que as ferramentas exigem lá: nada nesta subfase (o `rust-toolchain.toml` fica em `runtime/`, onde o Rust vai morar) |
| Versões propostas | JDK **21** (Temurin 21.0.13, o que já está aqui); Android SDK: plataforma **android-36**, build-tools **37.0.0**, platform-tools **37.0.3**, cmdline-tools **24.0**; NDK **30.0.16248370** (a última estável); Python **3.12** (o que já está aqui); Rust **estável**, com o número exato fixado no dia; Gradle: a última estável no dia, fixada pelo wrapper na C1 e aqui no arquivo. Versão mínima do app (Android 10, API 29) já é decisão do dono (ajuste de 01/12) |
| Onde se instala o Rust do projeto | `RUSTUP_HOME` e `CARGO_HOME` numa pasta própria fora do projeto (proposta: `B:\ferramentas\rust`), para nunca misturar com o do Buritelo |
| **O que a B1 compila** (espera o dono) | O "pronto quando" pede "compila o app", mas o app só nasce na C1. **Proposta:** a B1 cria uma **prova de compilação** mínima em `tools/ambiente/prova/` (um app Android vazio, de uma tela, mais uma biblioteca Rust de uma função compilada pelo NDK), que o guia manda compilar no fim. Ela prova que as ferramentas fixadas compilam Kotlin e Rust para Android. A C1 troca a prova pelo app de verdade e o guia passa a compilar o app. Alternativa: medir só o ambiente agora e deixar "compila o app" para a C1 |
| **Como fazer a máquina limpa** (espera o dono) | Este Windows 11 Home não tem Windows Sandbox, WSL nem Docker. **Proposta:** (a) aqui, um "Windows limpo simulado": tudo baixado de novo para uma pasta nova (`B:\maquina-limpa\`), num terminal com o caminho e as variáveis zerados, sem usar nada do que já está instalado; (b) Windows, Linux e macOS de verdade, novos, nas máquinas do GitHub (item 6), que só rodam depois do push, que é com você. Alternativa mais fiel aqui: você cria uma conta de usuário nova no Windows e eu sigo o guia nela |
| **Downloads** (espera o dono) | Para a prova é preciso baixar, das fontes oficiais: JDK 21 Temurin (Adoptium, ~190 MB), cmdline-tools do Android (Google, ~150 MB), plataforma 36, build-tools e platform-tools (~200 MB), NDK 30 (Google, ~1,8 GB depois de instalado), rustup e a toolchain Rust com os alvos Android (~700 MB) e o Gradle (~150 MB). Uns **3 a 4 GB** no total, tudo fora da pasta do projeto. Nada de base de voz |
| Etapas como "PRs" | Como desde a A3: um `pr/b1-NN-<tema>` por etapa, com `git merge --no-ff` no branch da fase, passando pela verificação no gancho |
| As duas linhas da captação | Continuam sem commit no `main`, como você deixou. Se uma etapa mexer no mesmo arquivo (a organização), guardo as linhas de lado e devolvo, como na E1 |

Decisões de peso grande (CLAUDE.md, seção 3, item 3) ficam marcadas "espera o dono" até ele responder.

## Pronto quando

> Um contribuidor novo compila o app numa máquina limpa seguindo só o guia.

Como vai ser medido (se a proposta da prova de compilação for aceita):

1. **Windows, aqui:** sigo o guia linha por linha na máquina limpa (simulada ou conta nova), copiando só os comandos que estão nele. Cada passo que falhar é corrigido no guia, e a falha e a correção são anotadas. No fim, `pwsh tools/verificar-ambiente.ps1` diz "ambiente certo" e a prova compila: sai um `.apk` e a biblioteca Rust para `arm64-v8a`. A saída inteira fica em `docs/fases/evidencias-0.06.0/maquina-limpa-windows.md`.
2. **Linux e macOS:** o job `ambiente.yml` faz o mesmo em máquinas novas do GitHub. Aqui ele é conferido pela verificação dos workflows (versões fixas); rodar de verdade só depois do push, que é com você. O relatório diz isso com todas as letras.
3. **O script pega o erro:** tirar o `JAVA_HOME` ou usar o Java 8 do caminho faz o `verificar-ambiente.ps1` falhar dizendo o que corrigir (vira teste).

## Etapas

1. **Arquivo de versões:** `tools/ambiente/versoes.toml` e `test_versoes.py` (o arquivo tem todos os campos e as versões são exatas).
2. **Script de verificação do ambiente:** `tools/verificar-ambiente.ps1`, com os testes do que ele recusa.
3. **Guia de instalação:** `docs/guias/instalacao.md` para os três sistemas.
4. **Prova de compilação** (se aceita): `tools/ambiente/prova/` e o comando para compilar.
5. **Job do CI:** `.github/workflows/ambiente.yml`.
6. **Máquina limpa:** seguir o guia do zero aqui, corrigir o guia, guardar as evidências.
7. **Documentos:** `tools/LEIA-ME.md`, CONTRIBUTING, organização, LEIA-ME da raiz, CLAUDE.md.
8. **Revisão e relatório.**

## Andamento

- [x] Plano escrito (04/12/2026). Auditoria da 0.05.0 registrada no diário. O dono deu o "pode ir" com as três propostas: a prova de compilação, a máquina limpa simulada aqui mais o CI, e os downloads.
- [x] Etapa 1 · Arquivo de versões (04/12, PR 01): `tools/ambiente/versoes.toml` com os links oficiais e as somas de cada download para 5 sistemas; o conferidor `tools/ambiente/versoes.py` (16 testes) virou a parte `versoes` da verificação e do CI. Ele também confere que o wrapper do Gradle, o `rust-toolchain.toml` e os `build.gradle.kts` usam as mesmas versões. Achados: entrou o plugin do Android (9.5.3) e o Kotlin (2.5.0), que a prova precisa; o Rust no Windows usa o alvo GNU, porque esta máquina não tem o Visual Studio.
- [x] Etapa 2 · Script de verificação do ambiente (04/12, PR 02): `tools/verificar-ambiente.ps1` (11 testes com pastas falsas de JDK e SDK). Nesta máquina ele achou 4 faltas reais: o `JAVA_HOME` aponta para o Java 25 do Android Studio (`B:\Android\Android Studio\jbr`), o cmdline-tools está na 23, não há NDK e não há Rust. O Java 8 do caminho vira só aviso, porque o Gradle usa o `JAVA_HOME`.
- [x] Etapa 3 · Guia de instalação (04/12, PRs 03 e 05): `docs/guias/instalacao.md` (10 passos, os três sistemas, problemas comuns, instalação à mão) e o instalador `tools/ambiente/instalar.ps1`, que o guia manda rodar. Achados: o instalador não estava no plano, mas o guia ficaria com dezenas de comandos por sistema; ele confere a soma de cada download e nunca mexe nas variáveis do sistema (grava um `ambiente.ps1`). O `sdkmanager.bat` do Windows corta o nome do pacote no ";" quando vem do PowerShell (resolvido com a lista em arquivo). O `rustup-init` precisa manter o nome original. No Ubuntu não há o comando `python` e o `pip` não instala no Python do sistema: o instalador cria um Python do projeto (venv). Nesta máquina, o instalador pôs o NDK e o cmdline-tools 24.0 em `B:\Android\Sdk` e o Rust e o Python do projeto em `B:\ferramentas`; o verificador passou nos 22 itens.
- [x] Etapa 4 · Prova de compilação (04/12, PR 04): `tools/ambiente/prova/` (app de uma tela que chama uma função Rust pelo JNI) e `tools/ambiente/compilar-prova.ps1` (cargo fmt, clippy, teste, a biblioteca para arm64-v8a e x86_64 e o app). Compilou de primeira; o .apk tem 3,3 MB e leva as duas bibliotecas. No emulador, a tela mostra "Rust diz: 2 + 3 = 5" (`evidencias-0.06.0/prova-no-emulador.png`). Achado: no Android 15 o texto ficava embaixo da barra do título; foi para o meio da tela.
- [x] Etapa 5 · Job do CI (04/12, PR 06): `.github/workflows/ambiente.yml` segue o guia em Windows, Linux e macOS novos (sem o Java e o Android SDK que o GitHub deixa instalados). Também cumpre a nota da A3 no `ci.yml` ("as versões são provisórias: a B1 fixa"): JDK 21.0.13 e Rust 1.100.1, e o `versoes.py` passa a conferir os workflows.
- [x] Etapa 6 · Máquina limpa (04/12): terminal sem as variáveis desta máquina, PATH só com o Windows e os programas do passo 1, pasta nova e tudo baixado de novo. A 1ª tentativa (`B:\maquina-limpa`) falhou no passo 4: o cmdline-tools 24.0 não tem mais `--licenses` e aceita os termos sozinho; o instalador passou a perguntar antes (PR 08), e o dono autorizou o `-AceitarLicencas`. A 2ª (`B:\maquina-limpa-2`) passou nos 10 passos em 4 min 41 s (`evidencias-0.06.0/maquina-limpa-windows.md`). O agente não pôde apagar a pasta da 1ª tentativa: fica para o dono.
- [x] Etapa 7 · Documentos (04/12, PR 07): `tools/LEIA-ME.md`, `tools/ambiente/LEIA-ME.md`, `tools/ambiente/prova/LEIA-ME.md`, CONTRIBUTING (aponta para o guia), LEIA-ME da raiz, `docs/LEIA-ME.md` e a organização. As linhas da captação ficaram de lado no commit e voltaram sem mudança. O CLAUDE.md muda no fechamento.
- [x] Revisão e relatório (04/12): verificação completa (11 partes, 3 puladas, 151 testes), `conferir.py`, 129 `.md` sem link quebrado, nenhum dado pessoal nas evidências; `relatorio-0.06.0.md`. B1 em revisão, esperando o dono.
- [x] Aprovação do dono (04/12): "Aprovado, pode fechar". Merge no `main` e tag `v0.06.0`.
