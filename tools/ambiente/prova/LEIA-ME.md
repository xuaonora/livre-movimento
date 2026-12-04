# tools/ambiente/prova · Prova de compilação (B1)

Um app Android vazio, de uma tela, que mostra uma conta feita em Rust ("Rust diz: 2 + 3 = 5"). Ele existe só para provar que uma máquina compila Kotlin e Rust para Android com as versões de [versoes.toml](../versoes.toml). Não é o app do Livre Movimento: esse nasce na C1, que troca a prova pelo app de verdade e o passo 9 do [guia](../../../docs/guias/instalacao.md) passa a compilar o app.

| Caminho | O que é |
| --- | --- |
| `settings.gradle.kts`, `build.gradle.kts`, `gradle.properties` | O projeto Gradle: plugin do Android e Kotlin nas versões fixas |
| `gradlew`, `gradlew.bat`, `gradle/wrapper/` | O wrapper do Gradle, que baixa a versão fixa e confere a soma (gerado pelo `gradle wrapper`, licença Apache-2.0) |
| `app/` | O app: uma tela (`MainActivity.kt`) que chama `soma()` pelo JNI; API mínima 29 (Android 10) |
| `rust/` | A biblioteca `libprova.so`: uma função sem dependências, com um teste |
| `rust-toolchain.toml` | O Rust da versão fixa, com os alvos Android |

Para compilar: `pwsh tools/ambiente/compilar-prova.ps1`. As saídas (`app/build/`, `rust/target/`, `.gradle/`) ficam fora do git.
