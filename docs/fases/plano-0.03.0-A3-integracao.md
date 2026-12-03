# Livre Movimento 0.03.0 · A3 · Integração contínua e qualidade

03/12/2026 · Especificação da subfase A3 do catálogo. Feita direto na conversa, sem subagentes, no branch `fase/0.03.0-a3`.

## Por que agora

É a próxima na ordem do catálogo e a única dependência (A1, repositório e licença) está feita, com a tag `v0.01.0`. A A2 também está feita (`v0.02.0`) e deixou o conferidor do DCO pronto para a A3 juntar ao resto.

## A situação de partida

- **Não há serviço de PR nem repositório público** (decisão do dono, 03/12/2026: git só local, sem push). Os [ajustes do checklist](../metodo/ajustes-ao-checklist.md), parte A3, já trocam o CI na nuvem por um `tools/verificar.ps1` **local** com gancho, e o critério por "10 merges seguidos com a verificação completa, e um teste quebrado de propósito barra o merge". As Actions entram quando houver remoto.
- **Ainda não há código do app nem do runtime.** O projeto Gradle nasce na **C1** (esqueleto modular, que depende desta A3 e diz "o app compila no CI") e as versões de JDK, Gradle e Rust são fixadas na **B1**. Então a parte do app e do Rust fica **preparada**: a verificação já sabe chamar o Gradle e o `cargo`, e passa a rodar sozinha quando os projetos existirem.
- O que existe para verificar hoje: os scripts Python (`tools/`, `acompanhamento/`), as licenças, a barreira, o DCO e os textos.

## O que entra, e de onde vem cada parte

| # | O que entra | De onde vem |
| --- | --- | --- |
| 1 | `tools/verificar.ps1`: a verificação completa num comando só, com uma linha "passou / falhou / pulado" por parte e código de saída 1 se algo falhar. Partes: organização (`conferir.py`), licenças (`reuse lint`), barreira em modo `tudo`, DCO do branch, formatação, testes Python, app (Gradle) e runtime (Rust) | Ajustes do checklist, parte A3; CLAUDE.md, seção 9 ("depois da A3, é o script dela") |
| 2 | **Gancho de merge**: o `pre-merge-commit` passa a rodar a verificação completa no resultado do merge, além do DCO. Se algo falhar, o merge é recusado | Ajustes do checklist, parte A3 ("mais um gancho de commit") |
| 3 | **Relatório por merge**: cada verificação grava um resumo (data, branch, cada parte, tempo) em `docs/fases/evidencias-<versão>/`, quando pedido, e sempre mostra na tela | Entregável do catálogo ("relatório de testes por PR") |
| 4 | **Formatação**: `.editorconfig` (UTF-8, fim de linha LF, linha final, sem espaço sobrando no fim da linha) e um conferidor próprio em `tools/qualidade/`, com testes. O `.gitattributes` passa a pedir LF para todos os textos | Tarefa 2 do catálogo; relatório da A1 ("fim de linha fica para a formatação da A3") |
| 5 | **App:** se houver `gradlew`, a verificação roda `gradlew lint`, a checagem de formatação do Kotlin e os testes de unidade; com `-Emulador`, também os testes instrumentados (`connectedCheck`). Sem `gradlew`, a parte aparece como "pulado: ainda não há app (nasce na C1)" | Tarefas 2 e 3 do catálogo |
| 6 | **Runtime:** se houver `Cargo.toml`, `cargo fmt --check`, `cargo clippy` e `cargo test`. Sem ele, "pulado (nasce com o runtime)" | Tarefa 4 do catálogo; Q-17 (Rust no lugar de C++) |
| 7 | **Python** em parte separada: todos os testes `test_*.py` de `tools/` e, quando existir, de `ml/` | Tarefa 4 do catálogo |
| 8 | **Workflows prontos para quando houver remoto**, em `.github/workflows/`: `ci.yml` com jobs separados (verificação, app com `gradle/actions/setup-gradle`, cache e validação do Gradle Wrapper, testes em emulador com `android-emulator-runner`, Python e Rust; os jobs do app e do Rust só rodam se os projetos existirem), `scorecard.yml` (OpenSSF Scorecard) e `.github/dependabot.yml` (alertas de dependências). **Toda action com versão fixa pelo código (SHA)**, inclusive a do `dco.yml` da A2 | Tarefas 1, 3, 4 e 5 do catálogo; relatório da A2 ("a A3 fixa a versão da action") |
| 9 | **Estado do CI no README**: o que a verificação confere, como rodar e o resultado da última versão entregue; a insígnia do CI fica pronta, comentada, para quando houver remoto | Tarefa 6 do catálogo |
| 10 | CLAUDE.md (seção 9 passa a ser `pwsh tools/verificar.ps1`), `CONTRIBUTING.md`, `tools/LEIA-ME.md` e o mapa da organização | Consequência dos itens 1 a 4 |

## O que fica de fora

- **Rodar os workflows de verdade, o Scorecard "ativo" e os alertas do serviço:** só com repositório público, que espera o dono. Os arquivos ficam prontos e conferidos (YAML válido, SHAs reais).
- **Projeto Gradle, lint do Android de verdade e teste em emulador de verdade:** não há app para checar. A **C1** cria o projeto e tem de deixar essas partes verdes ("o app compila no CI"). A configuração do formatador do Kotlin (ktlint ou outro) entra junto com o projeto Gradle, na C1.
- **Fixar versões de JDK, Gradle, Python e Rust e instalar o Rust do projeto:** é a **B1**.
- **Formatador e lint de Python baixados (ruff, black):** só se o dono aprovar baixar (ver decisões). Sem isso, a A3 usa o conferidor próprio de formatação, que vale para todos os textos.

## Decisões

| Assunto | Decisão |
| --- | --- |
| A A3 entrega a parte do app e do Rust só "preparada" e marca as tarefas 1 a 3 só quando puder medi-las | **Espera o dono** (mexe no escopo da subfase). Proposta: a A3 fecha com as tarefas 4, 5 e 6 verificadas e as tarefas 1, 2 e 3 feitas na parte que dá para medir; o que falta fica anotado "para a C1" no relatório e no diário, e a C1 marca o fechamento delas. A alternativa seria mudar o catálogo, o que eu não recomendo |
| Ler na internet o código (SHA) das versões das actions (`checkout`, `setup-gradle`, `setup-java`, `setup-python`, `android-emulator-runner`, `scorecard-action`, `upload-sarif`) | **Espera o dono.** É só leitura (`git ls-remote` nos repositórios públicos delas), não baixa nem instala nada e não manda nenhum dado do projeto. Sem isso, os workflows ficam com o campo marcado "a fixar" e a tarefa 5 não fecha |
| Instalar o `ruff` (lint e formatação de Python) pelo `pip` | **Espera o dono** (é baixar uma ferramenta). É ferramenta, não aprende nem decide (Q-18). Se não, a A3 fica com o conferidor próprio e o ruff entra depois |
| Gancho do commit continua leve | O `pre-commit` segue só com a barreira (rápido). A verificação completa (cerca de 40 segundos hoje) roda no **merge** e quando a pessoa chamar `pwsh tools/verificar.ps1` |
| Fim de linha | LF para todo texto no git (`* text=auto eol=lf`); o git já guarda tudo em LF, então nenhum arquivo muda de conteúdo, só a cópia de trabalho deixa de ficar em CRLF. Os `.ps1` também ficam em LF (o PowerShell 7 lê sem problema) |
| Verificação com parte "pulada" | "Pulado" não é falha, mas aparece escrito, com o motivo e a subfase que vai ligar. Se o `gradlew` ou o `Cargo.toml` existirem e a ferramenta faltar na máquina, é **falha**, não pulado |
| "PR" sem serviço | Como na A2: um PR é um branch `pr/...` que entra no branch da fase com `git merge --no-ff` |

## Pronto quando

Catálogo: "10 PRs seguidos rodam o pipeline completo e um teste quebrado de propósito bloqueia o merge." Pelos ajustes: "10 merges seguidos com a verificação completa, e um teste quebrado de propósito barra o merge".

Como vai ser medido, no repositório de verdade, com os ganchos ligados:

1. Cada etapa desta subfase entra no branch da fase como um "PR": um branch `pr/a3-<etapa>` com `git merge --no-ff`. Do momento em que o gancho de merge estiver ligado em diante, **10 merges seguidos** passam pela verificação completa; a saída de cada um fica em `docs/fases/evidencias-0.03.0/merges/`, numerados de 01 a 10, e uma tabela no relatório mostra os 10.
2. Um branch `teste/teste-quebrado` com um teste que falha de propósito: `git merge --no-ff` é **recusado** pelo gancho, o branch da fase não muda (o `git rev-parse` antes e depois é o mesmo). O branch de teste é apagado. Saída em `evidencias-0.03.0/teste-quebrado-barrado.txt`.
3. Os workflows são conferidos sem rodar: YAML válido (lido pelo Python) e cada `uses:` com um SHA de 40 caracteres.

## Etapas

1. **Formatação:** `.editorconfig`, `.gitattributes` com LF, `tools/qualidade/formatacao.py` e testes. Arrumar o que ele acusar nos arquivos de hoje.
2. **`tools/verificar.ps1`** com as partes do item 1 e as partes "app" e "runtime" que se ligam sozinhas; opção `-Relatorio <arquivo>` e `-Emulador`. Testado nos três casos: tudo passa, uma parte falha, parte pulada.
3. **Gancho de merge:** `pre-merge-commit` chama o DCO e a verificação. Daqui em diante, cada etapa entra por um `pr/a3-...` e conta para os 10 merges.
4. **Workflows:** `ci.yml`, `scorecard.yml`, `dependabot.yml`, SHAs fixos (com o ok do dono) e o `dco.yml` com SHA.
5. **README** com o estado da verificação; CLAUDE.md, CONTRIBUTING, `tools/LEIA-ME.md` e a organização.
6. **Pronto quando:** completar os 10 merges, o teste quebrado barrado e as evidências.
7. **Revisão e relatório.**

## Andamento

- [x] Plano escrito (03/12/2026). Auditoria da 0.02.0 registrada no diário: nada errado. O dono deu o "pode ir" e aprovou as três propostas (tarefas 1 a 3 "para a C1", ler os SHAs, instalar o ruff).
- [x] Etapa 1 · Formatação (03/12): `.editorconfig`, `.gitattributes` com LF, `tools/qualidade/formatacao.py` (confere o índice do git) com testes, ruff 0.17.6 em `tools/qualidade/ruff.toml`. Achados: o `conferir.py` escrevia em Latin-1 no Windows (corrigido, e a evidência `verificacao.txt` da 0.02.0 regravada em UTF-8); as evidências guardam a saída como saiu, então só conferem UTF-8 e LF.
- [x] Etapa 2 · `tools/verificar.ps1` (03/12): 11 partes, `-Partes`, `-Base`, `-Relatorio`, `-Emulador`. Testado nos três casos (evidência `verificar-tres-casos.txt`). Achados: o `reuse` da A1 só existia para o Bash do agente (reinstalado no Python da máquina); `docs/captacao/` apareceu durante a sessão e, por decisão do dono, ficou fora do git.
- [x] Etapa 3 · Gancho de merge (03/12): o `pre-merge-commit` roda a verificação completa. Achado: as variáveis `GITHEAD_*` do merge vazavam para os testes do DCO e o gancho barrava a si mesmo (corrigido).
- [x] Pausa (03/12): o projeto ficou público (0.02.1) e o histórico foi reescrito. O `main` entrou no branch da A3 (conflito só no `andamento.js`, resolvido com as entradas dos dois lados).
- [x] Etapa 4 · Workflows (03/12), cada um por um PR que passou pelo gancho: 01 `ci.yml` (jobs de verificação, Python, app, emulador e Rust), 02 conferidor de workflows e `dco.yml` com SHA, 03 `scorecard.yml`, 04 `dependabot.yml`. O YAML não é lido por um leitor de YAML (não há PyYAML na máquina): o conferidor próprio olha as versões fixas, as permissões e as tabulações.
- [x] Etapa 5 · README e documentos (03/12): PR 05 README (insígnias e tabela), 06 CONTRIBUTING, 07 tools/LEIA-ME, 08 mapa da organização (a linha da captação do dono foi posta de lado com `git stash` e devolvida igual), 09 CLAUDE.md, seção 9.
- [x] Etapa 6 · Pronto quando (03/12): 10 merges seguidos (PR 01 a 10) passaram pela verificação completa no gancho, cada um com o relatório em `evidencias-0.03.0/merges/`. O branch `teste/teste-quebrado` (1 + 1 == 3) teve o merge recusado com código 1 e o branch da fase não mudou (`teste-quebrado-barrado.txt`).
- [x] Revisão e relatório (03/12): verificação completa passa (8 partes, 3 puladas), 20 commits assinados, conferir.py, links. Relatório em `relatorio-0.03.0.md`. A3 em revisão.
- [ ] Aprovação do dono, merge e tag `v0.03.0`.
