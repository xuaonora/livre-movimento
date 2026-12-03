# Livre Movimento 0.01.0 · A1 · Repositório e licença

03/12/2026 · Especificação da subfase A1 do catálogo. Feita direto na conversa, sem subagentes, no branch `fase/0.01.0-a1`.

## Por que agora

É a primeira subfase do catálogo e não depende de nenhuma outra. Tudo o que vem depois precisa de um repositório com licença, pastas estáveis e uma barreira contra dado sensível.

## O que entra, e de onde vem cada parte

Este plano só tem o que está nas tarefas do catálogo, nas decisões do dono (Q-xx) ou no que uma subfase anterior deixou anotado para esta. Nada além disso.

| # | O que entra | De onde vem |
| --- | --- | --- |
| 1 | Git local com o `main` e este branch. "Sem push direto" vira um gancho que barra **qualquer** push até o dono decidir onde publicar. A proteção do `main` é a regra do método: só entra merge `--no-ff` de branch aprovado pelo dono | Tarefa 1 do catálogo; ajustes do checklist, parte A1; decisão do dono de 03/12 |
| 2 | `LICENSE` com o texto da GPL-3.0, `LICENSES/` no padrão REUSE, `LICENSE-COMERCIAL.md` curto dizendo que existe a licença comercial para quem comercializa, e o cabeçalho SPDX em cada arquivo (comentário nos arquivos de código, `REUSE.toml` para os que não aceitam comentário, como os `.md`) | Tarefa 2; Q-19 |
| 3 | As pastas `app/`, `core/`, `feature/`, `ml/`, `runtime/`, `tools/` e `data/`, cada uma com um `LEIA-ME.md` dizendo o que vai ali e o que nunca vai (`data/`: só manifestos e dados fictícios, nunca áudio). `docs/` já existe | Tarefa 3; Q-17 (Kotlin, Rust, Python); organização da pasta, regra 2 |
| 4 | `README.md` com a visão em três frases, o primeiro recorte e a licença, apontando para o `LEIA-ME.md` (o mapa) | Tarefa 4 |
| 5 | Barreira de commit em `tools/ganchos/`: barra áudio (`.wav`, `.mp3`, `.m4a`, `.ogg`, `.opus`, `.flac`, `.aac`, `.amr`, `.3gp`…), contatos (`.vcf`, cartões vCard, bancos de contatos, números de celular brasileiros que não estejam marcados como fictícios) e chaves (`.pem`, `.key`, `.p12`, `.jks`, `.keystore`, `.env`, blocos de chave privada e formatos conhecidos de token). Um script `tools/instalar-ganchos.ps1` liga os ganchos no git da máquina, e um teste automático prova cada caso | Tarefa 5; CLAUDE.md, seção 8 |
| 6 | Mapa atualizado na [organização da pasta](../metodo/organizacao.md) e no `LEIA-ME.md` da raiz | Organização da pasta, regras 3 e 9 |

## O que fica de fora

- Regras de contribuição, código de conduta, DCO e o acordo de cessão (CLA): **A2**.
- `tools/verificar.ps1`, formatação, lint, testes do app e do Rust e a integração contínua: **A3**. (A barreira desta subfase entra depois no `verificar.ps1`.)
- Os ADRs das decisões Q-01 a Q-37: **A4**.
- Repositório remoto, push e proteção de branch num serviço: esperam o dono decidir onde publicar.
- Trocar os nomes dos PDFs de `originais/impressao/`: espera o dono e não é desta subfase.
- Padronizar o fim de linha dos arquivos (o git avisa da troca LF/CRLF): fica para a formatação da **A3**.

## Decisões

| Assunto | Decisão |
| --- | --- |
| Git e publicação | Só local, sem push (decidido pelo dono em 03/12). O gancho barra push |
| `originais/` | Fora do git, só o `LEIA-ME.md` entra (decidido pelo dono em 03/12) |
| Qual GPL | **GPL-3.0-only** (só a versão 3). Com a licença dupla da Q-19, o projeto precisa controlar os termos; "ou posterior" deixaria uma versão futura da GPL, escrita por outros, valer automaticamente. **Espera o dono confirmar** |
| Titular dos direitos | `SPDX-FileCopyrightText: 2026 Buritelo` em tudo, porque a licença dupla exige que o projeto tenha os direitos (Q-19) |
| Licença comercial | Só um texto curto dizendo que ela existe e que os termos são combinados com a Buritelo, sem contrato e sem contato pessoal no arquivo. O contrato de verdade é com o dono e um advogado (U3) |
| Cabeçalho nos `.md` | Pelo `REUSE.toml`, para não pôr linhas técnicas no topo dos textos que o dono lê |
| Ferramenta `reuse` | Instalar pelo `pip` (vem da internet) e baixar com ela o texto oficial da GPL-3.0. **Espera o ok do dono** (sai do computador) |
| Números de telefone | Um número de celular brasileiro só passa na barreira se a linha disser "fictício" (ou "ficticio"). Os dados de teste das duas Anas usam isso |
| Ganchos | Em Python, porque o projeto já usa Python e funciona igual no Windows e noutras máquinas. Ficam versionados em `tools/ganchos/` e são ligados com `git config core.hooksPath` pelo script de instalação |

## Pronto quando

"`reuse lint` passa sem erro e um commit de teste com um `.wav` é barrado."

Como vai ser medido:

1. `reuse lint` no repositório, com a saída gravada em `docs/fases/evidencias-0.01.0/reuse-lint.txt`. Precisa terminar dizendo que o projeto está em conformidade.
2. No próprio repositório, com os ganchos ligados: criar `um.wav` na pasta temporária da sessão, copiar para `data/`, `git add` e `git commit`. O commit precisa ser recusado, com a mensagem da barreira gravada em `docs/fases/evidencias-0.01.0/commit-wav-barrado.txt`. Depois o arquivo sai do índice e da pasta.
3. O teste automático da barreira (áudio, contato, chave, telefone fictício que passa, push barrado), em repositórios de teste na pasta temporária, com a saída em `docs/fases/evidencias-0.01.0/teste-barreira.txt`.
4. `python acompanhamento/conferir.py` com "Tudo certo".

## Etapas

1. **Licença:** instalar o `reuse`, baixar a GPL-3.0, escrever `LICENSE`, `LICENSE-COMERCIAL.md` e `REUSE.toml`, pôr o cabeçalho SPDX nos arquivos de código. Teste: `reuse lint`.
2. **Pastas:** criar as sete pastas com o `LEIA-ME.md` de cada uma, atualizar o mapa. Teste: `conferir.py`.
3. **README:** escrever o `README.md`. Teste: links conferidos.
4. **Barreira:** escrever os ganchos, o script de instalação, o `LEIA-ME.md` de `tools/` e o teste. Teste: o teste automático e o commit com `um.wav`.
5. **Revisão e relatório:** medir o "pronto quando", gravar as evidências e escrever `docs/fases/relatorio-0.01.0.md`.

## Andamento

- [x] Git criado no `main`, primeiro commit com o método (`f8fdf21`) e este branch aberto (03/12).
- [x] Plano escrito (03/12).
- [x] "Pode ir" do dono, com a GPL-3.0-only e o ok para baixar o `reuse` (03/12).
- [x] Etapa 1 · Licença (03/12). `reuse` 6.3.0 instalado pelo `pip`; precisou do extra `charset-normalizer` (sem ele a ferramenta não abre no Windows). GPL-3.0-only baixada pelo `reuse download`. O catálogo ficou sem cabeçalho no topo (só muda com o dono) e entrou no `REUSE.toml`. `reuse lint` passa.
- [x] Etapa 2 · Pastas (03/12). Sete pastas com `LEIA-ME.md`, mapa atualizado na organização e no `LEIA-ME.md` da raiz. `conferir.py` passa.
- [x] Etapa 3 · README (03/12). Links conferidos.
- [x] Etapa 4 · Barreira de commit (03/12). Ganchos `pre-commit` e `pre-push` em `tools/ganchos/`, `barreira.py`, `instalar-ganchos.ps1` e 15 testes, todos passando. Achados: o próprio `barreira.py` seria barrado por ter o texto do cartão de contato, então o padrão foi partido em dois; e os ganchos precisaram de fim de linha LF fixo (`.gitattributes`) para não quebrar noutra máquina.
- [x] Revisão e relatório (03/12). `reuse lint` passa (34/34), o commit com `um.wav` foi barrado, `conferir.py` passa e não há link quebrado. Relatório em `relatorio-0.01.0.md`.
- [ ] Aprovação do dono, merge e tag `v0.01.0`.
