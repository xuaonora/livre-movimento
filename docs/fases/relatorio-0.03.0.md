# Livre Movimento 0.03.0 · A3 · Integração contínua e qualidade

03/12/2026 · Relatório da entrega. Plano: [plano-0.03.0-A3-integracao.md](plano-0.03.0-A3-integracao.md).

## Em uma frase

Agora nada entra no projeto sem passar pela verificação completa: um comando só confere tudo, o git recusa o merge se algo falhar, e o mesmo comando vai rodar no GitHub a cada PR e a cada envio para o `main`.

## O que foi feito

- **[tools/verificar.ps1](../../tools/verificar.ps1), a verificação num comando** (`pwsh tools/verificar.ps1`). Ela tem 11 partes:
  - a organização da pasta;
  - as licenças;
  - a barreira (áudio, contatos e chaves);
  - a assinatura dos commits;
  - a formatação dos textos;
  - as versões fixas dos workflows;
  - o Python: lint e formatação com o ruff, e todos os testes;
  - o app: lint do Android, formatação e testes;
  - o app no emulador;
  - o runtime em Rust.

  Cada parte termina como "passou", "falhou" ou "pulado", com o motivo. Hoje o app, o emulador e o Rust ficam "pulados" porque ainda não existem. Eles passam a rodar sozinhos quando a C1 criar o app e o runtime nascer. Se o projeto existir e a ferramenta faltar na máquina, a parte **falha**, não é pulada.
- **O gancho de merge** roda essa verificação e recusa o merge se alguma parte falhar. Cada merge pode gravar um relatório (o "relatório de testes por PR").
- **Formatação:** um `.editorconfig` com as regras, o fim de linha LF para todo texto (`.gitattributes`) e um conferidor próprio (`tools/qualidade/formatacao.py`). O ruff 0.17.6 cuida do Python, instalado com o seu ok, e todo o Python do projeto foi formatado com ele.
- **Workflows do GitHub** em `.github/`:
  - `ci.yml`: jobs separados para a verificação geral, os testes Python (ferramentas e treino), o app (com `setup-gradle`, cache e validação do Gradle Wrapper), o app no emulador (Android 10) e o Rust. Todos chamam o mesmo `verificar.ps1`.
  - `scorecard.yml`: o OpenSSF Scorecard.
  - `dependabot.yml`: pede a atualização das versões.
  - **Toda action tem a versão fixa pelo código (SHA)**, lida hoje com o seu ok, inclusive a do `dco.yml` da A2. Um conferidor novo (`tools/qualidade/workflows.py`) barra qualquer action sem versão fixa.
- **README** com as insígnias do CI e do Scorecard e uma tabela do que a verificação confere.
- CLAUDE.md (seção 9 e ferramentas), CONTRIBUTING, `tools/LEIA-ME.md` e o mapa da organização atualizados.

## Pronto quando: passou?

| Critério do catálogo (com o ajuste da A3) | Como foi medido | Resultado |
| --- | --- | --- |
| 10 PRs (merges) seguidos rodam o pipeline completo | Cada etapa entrou no branch da fase como um "PR" (`pr/a3-01` a `pr/a3-10`), com `git merge --no-ff` e o gancho ligado | **Passou.** Os 10 merges rodaram a verificação completa e passaram (8 partes ok e 3 puladas, cerca de 24 s cada). Os 10 relatórios estão em `merges/` |
| Um teste quebrado de propósito bloqueia o merge | O branch `teste/teste-quebrado` com um teste que diz 1 + 1 = 3 tentou entrar no branch da fase | **Passou.** O gancho recusou o merge (código 1, "Python: testes" falhou), o branch da fase ficou no mesmo commit de antes e o teste quebrado não entrou. O branch de teste foi apagado |

Os 10 merges:

| # | PR | Resultado |
| --- | --- | --- |
| 01 | CI (`ci.yml`) e `verificar.ps1` com `-Partes` | passou |
| 02 | Conferidor de workflows e `dco.yml` com SHA | passou |
| 03 | OpenSSF Scorecard | passou |
| 04 | Dependabot | passou |
| 05 | Estado do CI no README | passou |
| 06 | CONTRIBUTING | passou |
| 07 | `tools/LEIA-ME.md` | passou |
| 08 | Mapa da organização | passou |
| 09 | CLAUDE.md, seção 9 | passou |
| 10 | Evidências dos merges | passou |

## Verificação

- `pwsh tools/verificar.ps1`: tudo certo, com 8 partes passando e 3 puladas (app, emulador e Rust). O Python tem 52 testes em 4 arquivos.
- `python acompanhamento/conferir.py`: Tudo certo.
- Assinatura: os 20 commits desta versão estão assinados.
- Links de todos os `.md`: nenhum quebrado. Só os dois do modelo de relatório, que são exemplos de propósito.
- Evidências em [evidencias-0.03.0/](evidencias-0.03.0/):
  - [merges/](evidencias-0.03.0/merges/): o relatório de cada um dos 10 merges;
  - [teste-quebrado-barrado.txt](evidencias-0.03.0/teste-quebrado-barrado.txt);
  - [verificar-tres-casos.txt](evidencias-0.03.0/verificar-tres-casos.txt): tudo passa, teste quebrado, e app e Rust sem ferramenta;
  - [versoes-das-actions.txt](evidencias-0.03.0/versoes-das-actions.txt);
  - [verificacao.md](evidencias-0.03.0/verificacao.md).

## Auditoria da entrega anterior

A 0.02.0 estava em ordem. A verificação passou, o que o diário dizia existia, e o "pronto quando" tinha sido medido de verdade. No meio da A3 entrou a 0.02.1, com o projeto público e o histórico reescrito. Trouxe o `main` para o branch da A3 e só o `andamento.js` deu conflito. Resolvi juntando as entradas do diário dos dois lados.

## O que deu errado no caminho (já corrigido)

- **O `conferir.py` escrevia em Latin-1 no Windows** (por isso o "Cat�logo" na tela), e uma evidência da 0.02.0 tinha saído assim. Agora ele escreve em UTF-8, e a evidência foi regravada em UTF-8 sem mudar o texto.
- **O `reuse` da A1 só existia para o terminal Bash do agente.** Pelo PowerShell, que é o seu terminal e também o caminho dos ganchos, ele não existia. Reinstalei a mesma versão, 6.3.0, no Python da máquina.
- **O gancho de merge barrava a si mesmo.** As variáveis que o git cria durante um merge vazavam para os testes do DCO. A verificação agora limpa essas variáveis antes dos testes.
- **A pasta `docs/captacao/` apareceu durante a sessão.** Por decisão sua, ela ficou fora do git.

## Limitações e o que ficou pendente

- **Tarefas 1, 2 e 3 (Gradle, lint do Android, emulador), como você aprovou:** o CI e a verificação já sabem rodar o app. Mas ainda não há app, então isso só pode ser medido na **C1**, cujo "pronto quando" já diz "o app compila no CI". A formatação do Kotlin (ktlint ou outro) entra junto com o projeto Gradle, na C1. No `andamento.js`, só as tarefas 4, 5 e 6 estão marcadas como verificadas.
- **O CI e o Scorecard ainda não rodaram no GitHub.** Eles rodam no primeiro push do `main` com esta versão, que espera a sua aprovação. Como o pre-push só deixa subir o `main` e as tags, um PR de verdade no GitHub só acontece quando alguém de fora mandar um. Os 10 "PRs" foram locais.
- **Dois ajustes no GitHub que só você pode fazer** (são configurações da conta):
  - ligar os alertas de dependência vulnerável, em Settings > Code security > Dependabot alerts;
  - se quiser que o GitHub também barre o merge, proteger o `main` pedindo que o CI passe, em Settings > Branches.
- **O YAML dos workflows não foi lido por um leitor de YAML.** A máquina não tem o PyYAML, que não foi pedido. O conferidor próprio olha só as versões fixas, as permissões e as tabulações. O primeiro push mostra se o GitHub aceita os arquivos.
- **As versões de JDK (21), Python (3.12) e Rust (stable) do CI são provisórias.** A **B1** fixa as versões do projeto. O Rust usa o `dtolnay/rust-toolchain` fixado num commit do `master`, porque esse projeto não publica etiquetas de versão.
- **`git merge --no-verify` pula o gancho.** O CI do GitHub pega o que escapar, depois do push.
- **As duas linhas sobre a captação** em `docs/LEIA-ME.md` e `docs/metodo/organizacao.md` continuam sem commit, como você decidiu.

## Decisões que precisam do dono

- Aprovar o merge desta versão no `main` e a tag `v0.03.0`.
- Depois do merge: aprovar o push do `main` e da tag para o GitHub. É ele que liga o CI e o Scorecard de verdade.
- Quando puder, e sem travar a próxima subfase: ligar os alertas do Dependabot e, se quiser, a proteção do `main`.

## Próxima subfase

0.04.0 · A4 · Registro de decisões e rastreio. O prompt vai no chat no fechamento e fica copiado em [docs/metodo/proxima-sessao.md](../metodo/proxima-sessao.md).
