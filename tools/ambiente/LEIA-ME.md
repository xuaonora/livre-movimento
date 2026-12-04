# tools/ambiente · A máquina de desenvolvimento (B1)

As versões fixas das ferramentas e os scripts que instalam, conferem e provam a máquina. O passo a passo para quem chega está no [guia de instalação](../../docs/guias/instalacao.md).

| Arquivo | O que é | Como usar |
| --- | --- | --- |
| [versoes.toml](versoes.toml) | A **fonte única** das versões: JDK, Android SDK e NDK, Gradle, plugin do Android, Kotlin, Python e Rust, com o link oficial e a soma de cada download, para Windows, Linux e macOS | Só muda numa subfase, com o dono sabendo |
| [versoes.py](versoes.py) | Confere o `versoes.toml` (todos os campos, versões exatas, links oficiais, somas) e se o projeto usa as mesmas versões: o wrapper do Gradle, o `rust-toolchain.toml` e os `build.gradle.kts`. É a parte `versoes` da verificação | `python tools/ambiente/versoes.py` (ou `--json`, que os scripts usam) |
| [instalar.ps1](instalar.ps1) | Instala o que falta, numa pasta só: JDK, Android SDK com o NDK, Rust com os alvos Android e um Python do projeto com o `ruff` e o `reuse`. Confere a soma de cada download e grava `<pasta>/ambiente.ps1` | `pwsh tools/ambiente/instalar.ps1 -Pasta C:\lm` |
| [compilar-prova.ps1](compilar-prova.ps1) | Compila a [prova](prova/LEIA-ME.md): o Rust (fmt, clippy, teste e a biblioteca para arm64-v8a e x86_64) e o app Android, e confere que o `.apk` leva a biblioteca | `pwsh tools/ambiente/compilar-prova.ps1` |
| [prova/](prova/LEIA-ME.md) | Um app Android vazio que chama uma função em Rust. Prova que a máquina compila; a C1 troca pelo app de verdade | — |
| `test_versoes.py`, `test_ambiente.py` | Os testes do conferidor de versões e do [verificar-ambiente.ps1](../verificar-ambiente.ps1) (com pastas falsas de JDK e de SDK) | Rodam na verificação (parte `python`) |

O conferidor da máquina fica em [tools/verificar-ambiente.ps1](../verificar-ambiente.ps1), com o nome que o catálogo dá.
