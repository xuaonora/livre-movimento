# Livre Movimento 0.06.0 · B1 · Máquina de desenvolvimento

04/12/2026 · Relatório da entrega. Plano: [plano-0.06.0-B1-ambiente.md](plano-0.06.0-B1-ambiente.md).

## Em uma frase

Agora qualquer pessoa prepara um computador para o projeto seguindo um guia só, com as mesmas versões de todo mundo, e um comando diz se a máquina está certa; numa máquina zerada, o guia levou até um app Android com Rust compilado.

## O que foi feito

- **[O arquivo de versões](../../tools/ambiente/versoes.toml)**, a fonte única de todas as versões:
  - JDK 21.0.13 (Temurin), Android SDK (plataforma 36, build-tools 37.0.0, NDK r30), Gradle 9.9.3, plugin do Android 9.5.3, Kotlin 2.5.0, Python 3.12 e Rust 1.100.1;
  - para cada download, o link oficial e a soma que prova que o arquivo é o certo, em Windows, Linux e macOS.

  Um conferidor novo (`versoes.py`, parte `versoes` da verificação e do CI) recusa versão solta ("latest", "21") e confere que o resto do projeto usa os mesmos números: o Gradle, o Rust e os workflows do GitHub.
- **[O guia de instalação](../guias/instalacao.md)**, para Windows, Linux e macOS. São 10 passos, mais uma tabela de problemas comuns e o caminho para instalar tudo à mão.
- **Um instalador** (`tools/ambiente/instalar.ps1`), que o guia manda rodar:
  - instala, numa pasta só, o JDK, o Android SDK com o NDK, o Rust com os alvos Android e um Python do projeto;
  - confere a soma de cada download;
  - instala só o que falta;
  - **nunca mexe nas variáveis do sistema**: grava um `ambiente.ps1` que liga as ferramentas no terminal.
- **O conferidor da máquina** (`tools/verificar-ambiente.ps1`):
  - confere 22 itens: as versões, o `JAVA_HOME`, os pacotes do Android, a aceleração do emulador, o Rust e a memória;
  - diz o que falta e como corrigir.
- **A prova de compilação** (`tools/ambiente/prova/`): um app Android de uma tela que chama uma função escrita em Rust. O `compilar-prova.ps1` faz quatro coisas:
  - confere a formatação e o lint do Rust e roda o teste;
  - compila a biblioteca para celular e para emulador;
  - compila o app;
  - confere que o .apk leva a biblioteca.

  No emulador, a tela mostra "Rust diz: 2 + 3 = 5".
- **CI:** um workflow novo (`ambiente.yml`) segue o guia do zero em máquinas novas do GitHub, uma de cada sistema. O `ci.yml` deixou as versões provisórias da A3 e passou a usar as do arquivo.
- **Esta máquina** ficou pronta:
  - o NDK e o cmdline-tools 24.0 entraram no `B:\Android\Sdk`;
  - o Rust e o Python do projeto ficaram em `B:\ferramentas`, sem tocar no Rust do Buritelo;
  - para trabalhar, rode `. B:\ferramentas\ambiente.ps1` no terminal.
- Documentos atualizados:
  - os LEIA-ME de `tools/`, `tools/ambiente/` e da prova;
  - o CONTRIBUTING, o LEIA-ME da raiz, `docs/LEIA-ME.md` e a organização;
  - as saídas de compilação (`build/`, `target/`, `.gradle/`, `.apk`) entraram no `.gitignore`.

## Pronto quando: passou?

| Critério do catálogo | Como foi medido | Resultado |
| --- | --- | --- |
| Um contribuidor novo compila o app numa máquina limpa seguindo só o guia | Segui o guia do zero, só com os comandos dele, num terminal sem nenhuma variável desta máquina, com o PATH reduzido ao Windows, git, PowerShell e Python e uma pasta nova, baixando tudo de novo da internet. Como o app só nasce na C1, compilei a **prova**, que você aprovou no plano: um app Android de uma tela com uma biblioteca Rust. A 1ª tentativa falhou no passo 4, por causa das licenças do Android SDK; corrigi o instalador e o guia. Na 2ª, numa pasta nova, os **10 passos passaram em 4 min 41 s**: "ambiente certo", "Prova compilada" (.apk de 3,3 MB com a biblioteca para arm64-v8a e x86_64) e a verificação do projeto "tudo certo". Detalhes em [maquina-limpa-windows.md](evidencias-0.06.0/maquina-limpa-windows.md) | **Passou no Windows**; Linux e macOS esperam o CI (veja as limitações) |

As 4 tarefas do catálogo:

| # | Tarefa | Como ficou |
| --- | --- | --- |
| 1 | Fixar num arquivo as versões de JDK, Android SDK, NDK, Gradle e Python | `tools/ambiente/versoes.toml` (e também o Rust, o plugin do Android e o Kotlin), conferido pela parte `versoes` da verificação |
| 2 | Guia de instalação para Windows, Linux e macOS | `docs/guias/instalacao.md` |
| 3 | Script que confere versões e aceleração do emulador | `tools/verificar-ambiente.ps1` (11 testes); nesta máquina, a aceleração AEHD está "installed and usable" |
| 4 | Seguir o guia numa máquina limpa e corrigir cada passo que falhar | Feito no Windows: um passo falhou (licenças) e foi corrigido no instalador e no guia |

A prova também rodou no emulador desta máquina e mostrou "Rust diz: 2 + 3 = 5" ([captura](evidencias-0.06.0/prova-no-emulador.png)).

Os 8 "PRs" entraram no branch da fase pelo gancho, cada um com a verificação completa passando:

| # | PR | Resultado |
| --- | --- | --- |
| 01 | Arquivo de versões | passou |
| 02 | Verificação do ambiente | passou |
| 03 | Instalador | passou |
| 04 | Prova de compilação | passou |
| 05 | Guia de instalação | passou |
| 06 | CI da máquina limpa | passou |
| 07 | Documentos | passou |
| 08 | Termos do Android SDK (achado da máquina limpa) | passou |

## Verificação

- `pwsh tools/verificar.ps1`: tudo certo. Agora são 11 partes: a nova é a das versões fixas. 3 foram puladas (app, emulador e Rust do runtime, que ainda não existem). Rodaram 151 testes Python em 8 arquivos, contra 122 na 0.05.0.
- `pwsh tools/verificar-ambiente.ps1`: ambiente certo nesta máquina (22 itens, depois de `. B:\ferramentas\ambiente.ps1`) e na máquina limpa.
- `pwsh tools/ambiente/compilar-prova.ps1`: prova compilada aqui e na máquina limpa.
- `python acompanhamento/conferir.py`: Tudo certo. Os links dos 129 arquivos `.md` foram conferidos e nenhum está quebrado. Todos os commits do branch estão assinados (DCO).
- Nas evidências e nos registros não há o seu nome nem a sua pasta de usuário (o caminho foi trocado por `%USERPROFILE%`).
- Evidências em [evidencias-0.06.0/](evidencias-0.06.0/):
  - [maquina-limpa-windows.md](evidencias-0.06.0/maquina-limpa-windows.md): as duas tentativas, com a falha, a correção e os 10 passos;
  - [prova-no-emulador.png](evidencias-0.06.0/prova-no-emulador.png): a prova rodando;
  - [merges/](evidencias-0.06.0/merges/): a verificação de cada um dos 8 merges;
  - [verificacao.md](evidencias-0.06.0/verificacao.md): a verificação completa no fim.

## Auditoria da entrega anterior

A 0.05.0 estava em ordem:

- a verificação passou no `main` (9 partes e 122 testes);
- existe tudo o que o diário diz: o ADR-0024 aceito, o conferidor de dados, a ficha, as evidências e a tag `v0.05.0`, que aponta para o merge;
- o "pronto quando" foi medido.

As duas linhas da captação seguem sem commit no `main`, como você deixou. Para o commit dos documentos, guardei as duas de lado e devolvi sem mudança.

## O que deu diferente do plano

- **Entrou um instalador**, que o plano não tinha. Sem ele, o guia teria dezenas de comandos diferentes por sistema. O guia continua com o caminho à mão.
- **Entraram o plugin do Android e o Kotlin** no arquivo de versões: a prova precisa deles para compilar.
- **O Rust no Windows usa o alvo GNU.** Assim ele não precisa do Visual Studio, que esta máquina não tem e que tem mais de 5 GB.
- **O Python do projeto virou um ambiente próprio (venv)**, por dois motivos:
  - no Ubuntu não existe o comando `python`;
  - o `pip` do Ubuntu não deixa instalar nada no Python do sistema.
- **A nota da A3 no `ci.yml`** ("as versões daqui são provisórias: a B1 fixa") foi cumprida.
- Achados no caminho, já corrigidos e anotados no guia:
  - o `JAVA_HOME` desta máquina apontava para o Java 25 do Android Studio;
  - o `sdkmanager` do Windows corta o nome do pacote no ";" quando é chamado pelo PowerShell;
  - no Android 15, o texto da prova ficava escondido embaixo da barra do título.

## Limitações e o que ficou pendente

- **Linux e macOS não foram testados numa máquina de verdade.** O guia e o instalador têm os passos e os downloads desses sistemas, com as somas conferidas, mas quem prova é o CI (`ambiente.yml`), que só roda depois do push, e o push é com você. Até lá, o "pronto quando" vale para o Windows.
- **A máquina limpa daqui foi simulada**, não é um Windows novo. O git, o PowerShell, o Python e o driver de aceleração já estavam instalados; todo o resto veio do zero. Se quiser uma prova mais fiel, dá para repetir numa conta nova do Windows.
- **O platform-tools não se fixa de verdade:** o Google só entrega o mais novo. Hoje é o 37.0.3, o do arquivo; quando mudar, o verificador acusa e a versão do arquivo sobe.
- **O `sdkmanager` está sendo trocado pelo "Android CLI"** (`android sdk`). Ele ainda funciona; quando sair, o instalador muda de comando.
- **O `JAVA_HOME` do seu Windows aponta para o Java 25 do Android Studio.** Não mexi: o `ambiente.ps1` corrige só no terminal em que você o roda.
- **Duas pastas fora do projeto** ficaram desta subfase:
  - `B:\maquina-limpa`, da 1ª tentativa: o ambiente não me deixou apagá-la; você pode apagar à vontade;
  - `B:\maquina-limpa-2`, que você pode apagar também.

  A `B:\ferramentas` fica: é o Rust e o Python do projeto nesta máquina.
- A C1 troca a prova pelo app de verdade e o passo 9 do guia passa a compilar o app. Os emuladores de 4 e 16 GB são da B2.
- As linhas da captação seguem sem commit no `main`, como você deixou.

## Decisões que precisam do dono

- O merge no `main` e a tag `v0.06.0`, com a sua aprovação.
- O push fica com você. É ele que faz o CI da máquina limpa rodar no Linux e no macOS.

## Próxima subfase

0.07.0 · B2 · Emuladores de referência. O prompt vai no chat no fechamento e fica copiado em [docs/metodo/proxima-sessao.md](../metodo/proxima-sessao.md).
