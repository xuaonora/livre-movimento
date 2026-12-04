# Máquina limpa no Windows (B1, 0.06.0)

04/12/2026 · O guia [docs/guias/instalacao.md](../../guias/instalacao.md) seguido do zero, com os comandos que estão nele.

## Como foi a "máquina limpa"

Este Windows 11 Home não tem Windows Sandbox, WSL nem Docker. Por isso, como o dono aprovou no plano, a máquina limpa foi simulada assim:

- um terminal novo (`pwsh -NoProfile`) sem nenhuma variável desta máquina (`JAVA_HOME`, `ANDROID_HOME`, `RUSTUP_HOME`, `CARGO_HOME`, `GRADLE_USER_HOME`…);
- o caminho (PATH) só com o Windows e os três programas do passo 1 (git, PowerShell 7 e Python 3.12); sem `java`, sem `cargo`, sem `sdkmanager`;
- uma pasta nova, com tudo baixado de novo da internet: o JDK, o Android SDK com o NDK, o Rust, o Python do projeto e o Gradle com tudo o que o app usa;
- o projeto clonado do branch da fase (o guia clona do GitHub, onde a B1 ainda não está).

O que não é limpo de verdade: o git, o PowerShell e o Python 3.12 já estavam instalados (o passo 1 do guia instala os três pelo `winget`), e o driver de aceleração do emulador (passo 6) também, porque ele é do Windows, não da pasta. Linux e macOS de verdade ficam com o CI (`ambiente.yml`), que só roda depois do push.

## 1ª tentativa: falhou no passo 4, e o guia foi corrigido

Pasta `B:\maquina-limpa`. O JDK e as cmdline-tools baixaram e as somas bateram, mas o instalador parou nas licenças do Android SDK:

```text
########## Passos 3 a 5 · JDK, Android SDK com o NDK, Rust e Python do projeto ##########
[09:11:36]
PS> pwsh tools/ambiente/instalar.ps1 -Pasta B:\maquina-limpa\lm -AceitarLicencas
Instalador do Livre Movimento · 2026-12-04 09:11:36 · windows-x64
   pasta das ferramentas: B:\maquina-limpa\lm

== JDK 21.0.13.1+2 (Eclipse Temurin)
   baixando https://github.com/adoptium/temurin21-binaries/releases/download/jdk-21.0.13.1%2B2/OpenJDK21U-jdk_x64_windows_hotspot_21.0.13.1_2.zip
   OpenJDK21U-jdk_x64_windows_hotspot_21.0.13.1_2.zip: soma SHA256 conferida
   instalado: B:\maquina-limpa\lm\jdk-21.0.13.1+2

== Android SDK (android-36, build-tools 37.0.0, NDK 30.0.16248370)
   baixando https://dl.google.com/android/repository/commandlinetools-win-17093898_latest.zip
   commandlinetools-win-17093898_latest.zip: soma SHA1 conferida
   cmdline-tools 24.0 em B:\maquina-limpa\lm\android-sdk/cmdline-tools/latest
   aceitando as licenças do Android SDK (-AceitarLicencas)
WARNING: The SDK Manager CLI tool (sdkmanager) is deprecated. Android CLI will be used instead.
The 'android' binary can also be found in the cmdline-tools directory, and 'android sdk' is the replacement for 'sdkmanager'.
To learn more about the Android CLI and how to use it, see the documentation (https://d.android.com/tools/agents/android-cli)

Tip: For the best experience using Android CLI with agents, we strongly recommend running android init to install the necessary skills and resources.

Warning: The --licenses option is no longer needed.

ERRO: as licenças do Android SDK não foram aceitas; sem elas o sdkmanager não instala nada.
(código de saída: 1)
```

**O que aconteceu:** o cmdline-tools 24.0, baixado do zero, já é o "Android CLI" do Google. Ele não tem mais a opção `--licenses` e aceita os termos sozinho, na primeira instalação. Nesta máquina isso nunca apareceria, porque o `B:\Android\Sdk` já tinha as licenças aceitas.

**A correção (PR 08):** o instalador mostra o link dos termos e pergunta antes de instalar (com `-AceitarLicencas`, segue sem perguntar, como no CI). O guia mudou junto, nos passos 4 e "instalar à mão".

## 2ª tentativa: os 10 passos passaram

Pasta nova, `B:\maquina-limpa-2`, com tudo baixado de novo (a pasta da 1ª tentativa não pôde ser apagada pelo agente: fica para o dono apagar). Do passo 1 ao 10 em 4 minutos e 41 segundos. O registro inteiro, só sem as barras de progresso dos downloads:

```text

########## Terminal limpo ##########
[09:14:24]
PATH = C:\WINDOWS\System32;C:\WINDOWS;C:\WINDOWS\System32\Wbem;C:\WINDOWS\System32\WindowsPowerShell\v1.0;C:\Program Files\WindowsApps\Microsoft.PowerShell_7.7.0.0_x64__8wekyb3d8bbwe;C:\Program Files\Git\cmd;%USERPROFILE%\AppData\Local\Programs\Python\Python312
JAVA_HOME = ''  ANDROID_HOME = ''  RUSTUP_HOME = ''
java no caminho:
cargo no caminho:
sdkmanager no caminho:

########## Passo 1 · os programas básicos (git, PowerShell 7, Python 3.12) ##########
[09:14:25]
PS> git --version
git version 2.56.1.windows.1
(código de saída: 0)
PS> $PSVersionTable.PSVersion.ToString()
7.7.0
(código de saída: 0)
PS> python --version
Python 3.12.10
(código de saída: 0)

########## Passo 2 · o projeto ##########
[09:14:25]
PS> git clone --quiet -b fase/0.06.0-b1 'B:\buritelo - livre movimento' B:\maquina-limpa-2\livre-movimento
(código de saída: 0)
PS> git config user.name "Teste da máquina limpa"; git config user.email "teste@exemplo.invalid"
(código de saída: 0)
PS> pwsh tools/instalar-ganchos.ps1
Ganchos ligados: o git agora usa tools/ganchos/ (barreira de commit, assinatura DCO e push barrado).
(código de saída: 0)

########## Passos 3 a 5 · JDK, Android SDK com o NDK, Rust e Python do projeto ##########
[09:14:25]
PS> pwsh tools/ambiente/instalar.ps1 -Pasta B:\maquina-limpa-2\lm -AceitarLicencas
Instalador do Livre Movimento · 2026-12-04 09:14:26 · windows-x64
   pasta das ferramentas: B:\maquina-limpa-2\lm

== JDK 21.0.13.1+2 (Eclipse Temurin)
   baixando https://github.com/adoptium/temurin21-binaries/releases/download/jdk-21.0.13.1%2B2/OpenJDK21U-jdk_x64_windows_hotspot_21.0.13.1_2.zip
   OpenJDK21U-jdk_x64_windows_hotspot_21.0.13.1_2.zip: soma SHA256 conferida
   instalado: B:\maquina-limpa-2\lm\jdk-21.0.13.1+2

== Android SDK (android-36, build-tools 37.0.0, NDK 30.0.16248370)
   baixando https://dl.google.com/android/repository/commandlinetools-win-17093898_latest.zip
   commandlinetools-win-17093898_latest.zip: soma SHA1 conferida
   cmdline-tools 24.0 em B:\maquina-limpa-2\lm\android-sdk/cmdline-tools/latest
   O Android SDK é do Google e vem com os termos de uso dele: https://developer.android.com/studio/terms
   termos aceitos pelo -AceitarLicencas
   sdkmanager platforms;android-36 build-tools;37.0.0 platform-tools emulator ndk;30.0.16248370
WARNING: The SDK Manager CLI tool (sdkmanager) is deprecated. Android CLI will be used instead.
The 'android' binary can also be found in the cmdline-tools directory, and 'android sdk' is the replacement for 'sdkmanager'.
To learn more about the Android CLI and how to use it, see the documentation (https://d.android.com/tools/agents/android-cli)

Tip: For the best experience using Android CLI with agents, we strongly recommend running android init to install the necessary skills and resources.












== Python 3.12 do projeto, com as ferramentas da verificação
   criando B:\maquina-limpa-2\lm\python
   pip install ruff==0.17.6 reuse[charset-normalizer]==6.3.0

== Rust 1.100.1 e os alvos Android
   baixando https://static.rust-lang.org/rustup/dist/x86_64-pc-windows-gnu/rustup-init.exe
   rustup-init.exe: soma SHA256 conferida
info: profile set to minimal
info: setting default host tuple to x86_64-pc-windows-gnu
info: syncing channel updates for 1.100.1-x86_64-pc-windows-gnu
info: latest update on 2026-11-27 for version 1.100.1 (20ddd0171 2026-11-25)
info: downloading 4 components

info: default toolchain set to 1.100.1-x86_64-pc-windows-gnu
  1.100.1-x86_64-pc-windows-gnu installed - rustc 1.100.1 (20ddd0171 2026-11-25)


Rust is installed now. Great!

To get started you need Cargo's bin directory (B:\maquina-limpa-2\lm\rust\cargo
\bin) in your PATH
environment variable. This has not been done automatically.
info: syncing channel updates for 1.100.1-x86_64-pc-windows-gnu

  1.100.1-x86_64-pc-windows-gnu unchanged - rustc 1.100.1 (20ddd0171 2026-11-25)

info: checking for self-update (current version: 1.29.3)
info: downloading 2 components
info: downloading 2 components

== Variáveis do terminal
   gravado: B:\maquina-limpa-2\lm\ambiente.ps1

Pronto. Agora, neste terminal (e em cada terminal novo):
   . B:\maquina-limpa-2\lm\ambiente.ps1
   pwsh tools/verificar-ambiente.ps1
(código de saída: 0)

########## Passo 7 · ligar as ferramentas no terminal ##########
[09:16:29]
PS> . B:\maquina-limpa-2\lm\ambiente.ps1
(código de saída: 0)

########## Passo 8 · conferir a máquina ##########
[09:16:29]
PS> pwsh tools/verificar-ambiente.ps1
Ambiente do Livre Movimento · 2026-12-04 09:16:29 · windows-x64

[ok]     Sistema: windows-x64
[ok]     git: git version 2.56.1.windows.1
[ok]     PowerShell: 7.7.0
[ok]     Python: 3.12.10
[ok]     Python: ruff: 0.17.6
[ok]     Python: reuse: 6.3.0
[ok]     JDK (JAVA_HOME): 21.0.13.1+2 (Eclipse Adoptium)
[ok]     java do caminho (PATH): B:\maquina-limpa-2\lm\jdk-21.0.13.1+2\bin\java.exe
[ok]     Android SDK (ANDROID_HOME): B:\maquina-limpa-2\lm\android-sdk
[ok]     Android: cmdline-tools: 24.0
[ok]     Android: platform-tools: 37.0.3
[ok]     Android: plataforma android-36: 2
[ok]     Android: build-tools: 37.0.0
[ok]     Android: NDK: 30.0.16248370
[ok]     Emulador: 37.3.10
[ok]     Aceleração do emulador: AEHD (version 2.2) is installed and usable.
[ok]     Rust 1.100.1: 1.100.1 (x86_64-pc-windows-gnu)
[ok]     Rust: alvo aarch64-linux-android: instalado
[ok]     Rust: alvo x86_64-linux-android: instalado
[ok]     Rust: rustfmt: instalado
[ok]     Rust: clippy: instalado
[ok]     Memória: 15.7 GB

Resultado: ambiente certo. Versões de tools/ambiente/versoes.toml.
(código de saída: 0)

########## Passo 9 · compilar a prova ##########
[09:16:31]
PS> pwsh tools/ambiente/compilar-prova.ps1

== Rust 1.100.1: formatação, lint e testes no computador

running 1 test
.
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s


== Rust: biblioteca para arm64-v8a (aarch64-linux-android, API 29)
   B:\maquina-limpa-2\livre-movimento\tools\ambiente\prova\rust\target\aarch64-linux-android\release\libprova.so (293 KB)

== Rust: biblioteca para x86_64 (x86_64-linux-android, API 29)
   B:\maquina-limpa-2\livre-movimento\tools\ambiente\prova\rust\target\x86_64-linux-android\release\libprova.so (314 KB)

== App: Gradle 9.9.3, plugin do Android 9.5.3, Kotlin 2.5.0
Fetching distribution.
Downloading https://services.gradle.org/distributions/gradle-9.9.3-bin.zip
............10%.............20%.............30%.............40%.............50%.............60%.............70%............80%.............90%.............100%

Welcome to Gradle 9.9.3!

Here are the highlights of this release:
 - Performance improvements for Kotlin DSL compilation
 - Test filtering for non-method JUnit Platform tests
 - Wrapper settings preserved on upgrade
 - Predefined groups in the Problems API

For more details see https://docs.gradle.org/9.9.3/release-notes.html

To honour the JVM settings for this build a single-use Daemon process will be forked. For more on this, please refer to https://docs.gradle.org/9.9.3/userguide/gradle_daemon.html#sec:disabling_the_daemon in the Gradle documentation.
Daemon will be stopped at the end of the build
> Task :app:preBuild UP-TO-DATE
> Task :app:preDebugBuild UP-TO-DATE
> Task :app:mergeDebugNativeDebugMetadata NO-SOURCE
> Task :app:generateDebugResources
> Task :app:packageDebugResources
> Task :app:processDebugNavigationResources
> Task :app:generateDebugAssets UP-TO-DATE
> Task :app:javaPreCompileDebug
> Task :app:mergeDebugAssets
> Task :app:compressDebugAssets
> Task :app:parseDebugLocalResources
> Task :app:generateDebugGlobalSynthetics
> Task :app:generateDebugRFile
> Task :app:checkDebugDuplicateClasses
> Task :app:desugarDebugFileDependencies
> Task :app:checkDebugAarMetadata
> Task :app:mergeLibDexDebug
> Task :app:mapDebugSourceSetPaths
> Task :app:mergeExtDexDebug
> Task :app:compileDebugNavigationResources
> Task :app:compileDebugKotlin
> Task :app:mergeDebugResources
> Task :app:compileDebugJavaWithJavac NO-SOURCE
> Task :app:compressDebugJavaRes
> Task :app:createDebugCompatibleScreenManifests
> Task :app:mergeDebugJavaResource
> Task :app:extractDeepLinksDebug
> Task :app:processDebugMainManifest
> Task :app:processDebugManifest
> Task :app:mergeDebugJniLibFolders
> Task :app:processDebugManifestForPackage
> Task :app:mergeDebugNativeLibs
> Task :app:validateSigningDebug
> Task :app:writeDebugAppMetadata
> Task :app:writeDebugSigningConfigVersions
> Task :app:processDebugResources
> Task :app:stripDebugDebugSymbols
> Task :app:dexBuilderDebug
> Task :app:mergeProjectDexDebug
> Task :app:packageDebug
> Task :app:createDebugApkListingFileRedirect
> Task :app:assembleDebug

BUILD SUCCESSFUL in 1m 21s
36 actionable tasks: 36 executed
Consider enabling configuration cache to speed up this build: https://docs.gradle.org/9.9.3/userguide/configuration_cache_enabling.html

Prova compilada: B:\maquina-limpa-2\livre-movimento\tools\ambiente\prova\app\build\outputs\apk\debug\app-debug.apk (3.3 MB), com a biblioteca Rust para arm64-v8a e x86_64.
(código de saída: 0)

########## Passo 10 · a verificação do projeto ##########
[09:17:56]
PS> pwsh tools/verificar.ps1 -Base origin/main
Verificação do Livre Movimento · 2026-12-04 09:17:56 · branch fase/0.06.0-b1 (06ba6df)

[ok]    Organização e acompanhamento (0.1 s)
[ok]    Registro de decisões (perguntas e ADRs) (0.2 s)
[ok]    Licenças (REUSE) (1.7 s)
[ok]    Barreira (áudio, contatos, chaves, pesos e bases) (0.2 s)
[ok]    Política de dados (pasta data/) (0.1 s)
[ok]    Versões fixas das ferramentas (0.2 s)
[ok]    Assinatura de origem (DCO) (1.4 s)
[ok]    Formatação dos textos (0.2 s)
[ok]    Workflows do GitHub (versões fixas) (0.1 s)
[ok]    Python: lint e formatação (ruff) (0.2 s)
[ok]    Python: testes (63.8 s): 151 testes em 8 arquivos
[pulado] App: lint, formatação e testes (Gradle) (0 s): ainda não há projeto Gradle do app (nasce na C1)
[pulado] App: testes no emulador (0 s): só com -Emulador (precisa de um emulador ligado)
[pulado] Runtime: formatação, lint e testes (Rust) (0 s): ainda não há projeto Rust (o runtime nasce depois da B1)

Resultado: tudo certo. 11 partes passaram, 3 puladas (68.4 s).
(código de saída: 0)

########## Fim ##########
[09:19:05]
```
