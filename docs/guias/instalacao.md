# Guia de instalação da máquina de desenvolvimento

Este guia prepara um computador para compilar o Livre Movimento, do zero, em **Windows, Linux ou macOS**. Tudo se faz pelo terminal. No fim, a máquina compila Kotlin e Rust para Android com as mesmas versões de todo mundo. Quem chega pela primeira vez segue só este guia, de cima para baixo.

As versões de cada ferramenta estão num lugar só: [tools/ambiente/versoes.toml](../../tools/ambiente/versoes.toml). Este guia não repete os números, para nunca ficar desatualizado.

## Do que você precisa

| | |
| --- | --- |
| Sistema | Windows 10 ou 11 (x64), Linux x64 ou arm64 (o guia usa o Ubuntu 24.04), macOS 13 ou mais novo (Intel ou Apple Silicon). Windows em ARM não é atendido |
| Memória | 8 GB no mínimo; 16 GB para rodar o emulador com folga |
| Disco | uns 15 GB livres (as ferramentas ocupam uns 8 GB, o resto é para compilar) |
| Internet | só para baixar as ferramentas, uma vez (uns 3 GB) |
| Virtualização | ligada na BIOS do computador, para o emulador (passo 6) |

Escolha **uma pasta para as ferramentas**, com caminho curto, **sem espaço e sem acento** (as ferramentas do Android falham com eles). Exemplos: `C:\lm` no Windows, `~/lm` no Linux e no macOS. O guia chama essa pasta de `<pasta>`.

## Passo 1 · Os programas básicos

São quatro: **git**, **PowerShell 7** (`pwsh`), **Python 3.12** e, no Linux e no macOS, o `unzip`. Os scripts do projeto são em PowerShell 7, que roda igual nos três sistemas.

**Windows** (no PowerShell que já vem no Windows):

```powershell
winget install --id Git.Git -e
winget install --id Microsoft.PowerShell -e
winget install --id Python.Python.3.12 -e
```

Feche o terminal e abra o **PowerShell 7** (`pwsh`). Daqui em diante, use sempre ele.

**Linux** (Ubuntu 24.04):

```bash
sudo apt update
sudo apt install -y git unzip python3.12 python3.12-venv
sudo snap install powershell --classic
pwsh
```

**macOS** (com o [Homebrew](https://brew.sh)):

```bash
brew install git python@3.12
brew install --cask powershell
pwsh
```

## Passo 2 · O projeto

```powershell
git clone https://github.com/xuaonora/livre-movimento.git
cd livre-movimento
pwsh tools/instalar-ganchos.ps1
```

O último comando liga os ganchos do git: a barreira contra dado real, a assinatura DCO e a verificação antes do merge. Leia também o [CONTRIBUTING](../../CONTRIBUTING.md).

## Passos 3 a 5 · JDK, Android SDK com o NDK, Rust e Python do projeto

Um comando instala tudo, dentro da `<pasta>`:

```powershell
pwsh tools/ambiente/instalar.ps1 -Pasta <pasta>
```

O que ele faz, nesta ordem (e o que você faria à mão, se preferir: veja "Instalar à mão", no fim):

- **Passo 3 · JDK:** baixa o Eclipse Temurin da versão fixa, confere a soma sha256 e abre em `<pasta>/jdk-<versão>`.
- **Passo 4 · Android SDK:** baixa as cmdline-tools do Google, confere a soma e instala, pelo `sdkmanager`, a plataforma, as build-tools, as platform-tools, o emulador e o **NDK**, em `<pasta>/android-sdk`. Antes, o script mostra o link dos [termos do Android SDK](https://developer.android.com/studio/terms) e pergunta se você **leu e aceita**: responda `s`. (Desde a versão 24.0, o próprio `sdkmanager` aceita os termos sozinho na primeira instalação, sem perguntar; por isso a pergunta vem do script.)
- **Passo 5 · Rust e Python:** instala o `rustup` e o Rust da versão fixa, com os alvos Android, o `rustfmt` e o `clippy`, em `<pasta>/rust`. Também cria um Python só do projeto, em `<pasta>/python`, com o `ruff` e o `reuse` que a verificação usa.

O script **não muda nada fora da `<pasta>`**: nem as variáveis do sistema, nem o PATH fixo, nem um Rust ou um Java que você já tenha. Ele instala só o que falta, então pode rodar de novo sem medo. Já tem um Android SDK? Use `-AndroidSdk <pasta do SDK>`, e o script só completa o que falta. Para um JDK que já esteja instalado na versão certa, use `-Jdk <pasta do JDK>`.

## Passo 6 · A aceleração do emulador

O emulador do Android só fica usável com a virtualização do processador. Os emuladores do projeto vêm depois, no passo 11; aqui só se liga a aceleração.

- **Windows:** ligue a virtualização na BIOS (Intel VT-x ou AMD-V). Depois, num PowerShell **como administrador**, ligue a Plataforma do Hipervisor do Windows (WHPX) e **reinicie o computador**:

  ```powershell
  dism.exe /Online /Enable-Feature /FeatureName:HypervisorPlatform /All /NoRestart
  ```

  Use o `dism.exe`: no PowerShell 7, o `Enable-WindowsOptionalFeature` pode falhar com "Classe não registrada". **Não use o driver AEHD do Google** (`Android_Emulator_Hypervisor_Driver`): o Google está aposentando esse driver, e na B2 ele travou de vez o computador do projeto ao ligar um emulador. Se ele já estiver instalado, desligue-o (`sc.exe config aehd start= disabled`, como administrador) antes de reiniciar. O passo 8 avisa se o emulador ainda estiver usando o AEHD.
- **Linux:** o KVM. Confira com `ls /dev/kvm` e entre no grupo dele: `sudo usermod -aG kvm $USER` (saia e entre de novo na sessão).
- **macOS:** nada a fazer; o emulador usa o Hypervisor.framework do próprio sistema.

## Passo 7 · Ligar as ferramentas no terminal

O instalador grava o arquivo `<pasta>/ambiente.ps1`, que aponta o `JAVA_HOME`, o `ANDROID_HOME`, o Rust e o Python do projeto e põe os programas no começo do PATH. Rode-o **em cada terminal novo**, antes de trabalhar:

```powershell
. <pasta>/ambiente.ps1
```

(O ponto e o espaço no começo são de propósito: eles ligam as variáveis no terminal aberto.) Para não precisar repetir, acrescente essa linha ao seu perfil do PowerShell: `notepad $PROFILE` no Windows, `code $PROFILE` ou outro editor no Linux e no macOS.

## Passo 8 · Conferir a máquina

```powershell
pwsh tools/verificar-ambiente.ps1
```

Ele confere cada versão contra o `versoes.toml`, o `JAVA_HOME`, os pacotes do Android, a aceleração do emulador, o Rust com os alvos e a memória. Precisa terminar com **"Resultado: ambiente certo"**. Se faltar algo, ele diz o quê e mostra o comando para corrigir, em `Como corrigir`.

## Passo 9 · Compilar a prova

```powershell
pwsh tools/ambiente/compilar-prova.ps1
```

A [prova](../../tools/ambiente/prova/LEIA-ME.md) é um app Android vazio, de uma tela, que chama uma função escrita em Rust. O script confere a formatação e o lint do Rust, roda o teste, compila a biblioteca para o celular (arm64-v8a) e para o emulador (x86_64) com o NDK e depois o app, pelo Gradle. Precisa terminar com **"Prova compilada"**. A primeira vez demora mais (uns 5 minutos), porque o Gradle baixa o que o app usa.

Quando o app de verdade existir (C1), este passo passa a compilar o app.

## Passo 10 · A verificação do projeto

```powershell
pwsh tools/verificar.ps1
```

É a verificação que o gancho de merge e o CI rodam. Precisa terminar com **"Resultado: tudo certo"**. Pronto: a máquina está igual à de todo mundo.

## Passo 11 · Os emuladores de referência

Para testar o app, o projeto usa 4 emuladores: Android 10 e Android 16, cada um com 4 GB e com 16 GB de memória (B2). Um comando cria todos, do zero, já em português e com o snapshot limpo `aparelho-novo`:

```powershell
pwsh tools/emuladores/emuladores.ps1 criar todos
```

Ele baixa as duas imagens do Android que faltarem (uns 1 a 2 GB cada) e guarda os emuladores em `<pasta>/avd`, fora do projeto. Cada perfil de 4 GB ocupa uns 5 GB no disco, e a primeira criação leva de 1 a 3 minutos por perfil. Os perfis de 16 GB pedem um computador com pelo menos 20 GB de RAM: numa máquina de 16 GB, o script os pula com um aviso, para o computador não travar. Como usar cada comando: [tools/emuladores](../../tools/emuladores/LEIA-ME.md). O que o emulador não mostra: [limites do emulador](limites-do-emulador.md).

## Problemas comuns

| O que aparece | O que fazer |
| --- | --- |
| `JDK (JAVA_HOME): 25… em …Android Studio\jbr` ou `1.8.0…` | Um programa (o Android Studio, um Java antigo) deixou o `JAVA_HOME` apontando para outro Java. Rode `. <pasta>/ambiente.ps1` neste terminal: ele aponta para o JDK do projeto |
| `[aviso] java do caminho (PATH): o primeiro java do caminho é outro` | O Gradle usa o `JAVA_HOME` e funciona. Só o `java` digitado à mão seria o outro. O `ambiente.ps1` também resolve |
| `use uma pasta sem espaço e sem acento` | Escolha outra `<pasta>`, como `C:\lm`. É comum no Windows, quando o nome do usuário tem acento ou espaço |
| `Package ndk not found` ao rodar o `sdkmanager` à mão, no Windows | O PowerShell corta o nome no `;`. Ponha o pacote entre aspas duplas dentro de aspas simples: `sdkmanager '"ndk;<versão>"'` |
| Já há outro Rust na máquina | Não tem problema: o do projeto fica em `<pasta>/rust`, e o `ambiente.ps1` liga só ele neste terminal (`RUSTUP_HOME` e `CARGO_HOME`) |
| No Linux, `não consegui criar o Python do projeto` | Falta o `python3.12-venv`: `sudo apt install python3.12-venv` |
| `Aceleração do emulador: não funciona` | Volte ao passo 6. Em máquina virtual, ligue a virtualização aninhada |

## Instalar à mão (sem o script)

O `instalar.ps1` só junta os passos abaixo. Quem quiser, ou precisar, faz assim. Os números de versão e as somas estão no [versoes.toml](../../tools/ambiente/versoes.toml):

1. **JDK:** baixe o arquivo do seu sistema em `[jdk.arquivos]` e confira a soma (`Get-FileHash <arquivo> -Algorithm SHA256`). Abra-o numa pasta e aponte o `JAVA_HOME` para ela (no macOS, para `Contents/Home`).
2. **cmdline-tools:** baixe o arquivo de `[android.cmdline_tools_arquivos]` e confira a soma (`-Algorithm SHA1`). Abra-o e mova a pasta `cmdline-tools` para `<sdk>/cmdline-tools/latest`.
3. **Pacotes do Android:** leia os [termos do Android SDK](https://developer.android.com/studio/terms) (instalar um pacote é aceitá-los) e rode `sdkmanager --sdk_root=<sdk> "platforms;<plataforma>" "build-tools;<build_tools>" platform-tools emulator "ndk;<ndk>"` (no PowerShell do Windows, cada pacote entre `'"…"'`). Aponte o `ANDROID_HOME` para `<sdk>`.
4. **Rust:** instale o `rustup` pelo [rustup.rs](https://rustup.rs) com `--default-toolchain <versão>` (no Windows, também `--default-host x86_64-pc-windows-gnu`, que não precisa do Visual Studio). Depois, `rustup target add <alvos>` e `rustup component add rustfmt clippy`.
5. **Python:** `python3.12 -m venv <pasta>/python`, e depois o `pip install` das versões de `[python.pacotes]` dentro dele.
6. Ponha no PATH: `<venv>/bin` (no Windows, `Scripts`), `$JAVA_HOME/bin`, o `bin` do cargo, `<sdk>/platform-tools`, `<sdk>/emulator` e `<sdk>/cmdline-tools/latest/bin`. Depois, siga do passo 6.

O **Gradle** não se instala: o `gradlew` de cada projeto baixa a versão fixa sozinho e confere a soma.

## Trocar a versão de uma ferramenta

É uma mudança do projeto, não da sua máquina. Mude no `versoes.toml` (e nos arquivos que o `python tools/ambiente/versoes.py` apontar), rode a verificação, o `verificar-ambiente.ps1` e o `compilar-prova.ps1`, e anote no plano da subfase. O CI (`ambiente.yml`) segue este guia em máquinas novas de Windows, Linux e macOS a cada mudança nesses arquivos.
