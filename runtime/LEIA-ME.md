# runtime

A **execução dos modelos no celular**, em **Rust** (Q-17, no lugar de C++). Começa com o ExecuTorch e depois vira um runtime próprio do projeto, portável para outros sistemas (Q-16).

**Vai aqui:** o código nativo que carrega os modelos e roda a inferência no aparelho, inclusive com 4 GB de memória, e a ponte com o app.

**Não vai aqui:** treino (vai para `ml/`) nem telas (vão para `app/`).

Ainda vazia: nasce nas subfases do runtime, na ordem do catálogo.
