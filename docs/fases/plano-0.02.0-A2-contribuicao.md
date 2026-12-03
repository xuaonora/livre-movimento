# Livre Movimento 0.02.0 · A2 · Regras de contribuição

03/12/2026 · Especificação da subfase A2 do catálogo. Feita direto na conversa, sem subagentes, no branch `fase/0.02.0-a2`.

## Por que agora

É a próxima na ordem do catálogo e a única dependência (A1, repositório e licença) está feita, com a tag `v0.01.0`.

## O que entra, e de onde vem cada parte

Este plano só tem o que está nas tarefas do catálogo, nas decisões do dono (Q-xx) ou no que uma subfase anterior deixou anotado para esta. Nada além disso.

| # | O que entra | De onde vem |
| --- | --- | --- |
| 1 | `CONTRIBUTING.md` em português: como abrir issue, propor mudança, assinar os commits e rodar a verificação | Tarefa 1 do catálogo |
| 2 | `CODE_OF_CONDUCT.md`: o Contributor Covenant na tradução oficial em português, com um contato para denúncias | Tarefa 2 do catálogo |
| 3 | DCO exigido: o texto do DCO, um gancho que recusa commit sem `Signed-off-by` e um conferidor que olha todos os commits de um PR (o que um serviço de PR vai rodar) | Tarefa 3 do catálogo |
| 4 | Modelos de issue (erro, ideia, ensaio) e de PR, com itens de privacidade (nada de áudio, contato real, conversa real ou chave) | Tarefa 4 do catálogo |
| 5 | `GOVERNANCE.md`: o dono decide comportamento, dados e escopo; quem revisa o quê. Enquanto só houver o dono, revisão = auditor-chefe + aprovação do dono antes do merge | Tarefa 5 do catálogo e ajustes do checklist, parte A2 |
| 6 | `CLA.md`: rascunho do acordo de cessão de direitos, exigido de todo contribuidor além do DCO, por causa da licença dupla | Q-19 e ajustes do checklist (A1, A2, U3) |
| 7 | Regra de commit assinado (`git commit -s`) no CLAUDE.md, seção 9, e no mapa da pasta | Consequência da tarefa 3; relatório da A1 ("DCO e CLA na A2") |

## O que fica de fora

- **Rodar o conferidor num serviço de PR de verdade** (GitHub, GitLab ou Codeberg): espera a decisão de onde publicar. O arquivo do workflow fica pronto, mas ninguém roda nada fora do computador.
- **Integração contínua** (build, lint, testes em todo PR): é a **A3**. A A2 só deixa o conferidor do DCO pronto para a A3 chamar.
- **Texto jurídico final do CLA e da licença comercial:** o rascunho sai aqui, marcado "precisa de revisão jurídica antes de publicar". A revisão é com o dono (e a **U3**, que cuida da parte legal do lançamento).
- **Assinar os commits antigos** (A1 e antes): não se reescreve o histórico. O DCO passa a valer a partir desta versão.

## Decisões

| Assunto | Decisão |
| --- | --- |
| Contato para denúncias do código de conduta | **Espera o dono.** Precisa ser um contato que ele aceite deixar público quando o repositório abrir (um e-mail da Buritelo, por exemplo). Enquanto não houver, fica um campo marcado "a definir" e o relatório avisa |
| Baixar da internet o texto oficial do Contributor Covenant 2.1 em português e o texto da licença CC-BY-4.0 dele (para o `reuse lint` continuar passando) | **Espera o dono** (é baixar arquivo). São dois textos pequenos, de contributor-covenant.org e pelo `python -m reuse download CC-BY-4.0` |
| Nome na assinatura (`Signed-off-by`) | **Espera o dono.** Hoje o git assina como `xuaonora`. O DCO pede uma identidade conhecida; dá para manter o apelido ou usar o nome. O e-mail aparece no histórico de qualquer jeito |
| Como "um PR é bloqueado" sem serviço de PR | O PR vira um branch que quer entrar no `main`. Três camadas: (1) gancho `commit-msg` recusa o commit sem assinatura; (2) gancho `pre-merge-commit` recusa o merge se algum commit do branch não for assinado; (3) `tools/ganchos/dco.py` confere um intervalo de commits, igual ao que o workflow do serviço vai rodar |
| Formato dos modelos de issue e PR | Pasta `.github/`. O GitHub lê, e o Codeberg (Forgejo) também. Se o dono escolher o GitLab, a A3 ou a publicação copia para `.gitlab/` |
| Onde ficam os arquivos | Na raiz, por serem os arquivos padrão de repositório aberto: `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `GOVERNANCE.md`, `CLA.md`, `DCO.txt`. Os modelos em `.github/`. O mapa da organização e o `LEIA-ME.md` da raiz são atualizados |
| Linguagem dos textos | Português do Brasil, simples. Os nomes dos arquivos ficam em inglês, porque os serviços só reconhecem esses nomes |

## Pronto quando

"Um PR de teste sem Signed-off-by é bloqueado e um assinado passa."

Como vai ser medido, no repositório de verdade, com os ganchos ligados:

1. Branch de teste `teste/dco-sem-assinatura` com um commit feito sem `-s`: o `git commit` é recusado pelo gancho; com `--no-verify` o commit entra, e então o `git merge --no-ff` no `main` é recusado e `python tools/ganchos/dco.py main..teste/dco-sem-assinatura` sai com código 1.
2. Branch de teste `teste/dco-assinado` com um commit feito com `-s`: o commit passa, o conferidor sai com código 0 e o merge seria aceito (testado numa cópia temporária do repositório, fora do projeto, para não sujar o `main`).
3. Os dois branches de teste são apagados depois. Saídas em `docs/fases/evidencias-0.02.0/`.
4. Testes automáticos do conferidor (assinado, sem assinatura, assinatura de outra pessoa, intervalo vazio) somados aos 15 da barreira.

## Etapas

1. **Conferidor e ganchos do DCO:** `tools/ganchos/dco.py`, ganchos `commit-msg` e `pre-merge-commit`, `DCO.txt`, testes, `.gitattributes` com LF nos ganchos novos. Testado com `unittest`.
2. **Workflow do DCO** em `.github/workflows/`, que chama o mesmo `dco.py` (fica pronto, não roda).
3. **CONTRIBUTING.md** e **CLA.md** (rascunho).
4. **CODE_OF_CONDUCT.md** (com o texto baixado, se o dono aprovar) e a licença CC-BY-4.0 em `LICENSES/`.
5. **Modelos de issue e de PR** em `.github/`.
6. **GOVERNANCE.md.**
7. **Medir o "pronto quando"**, guardar as evidências, atualizar mapa, LEIA-ME e CLAUDE.md (seção 9: commit com `-s`).
8. **Revisão e relatório.**

## Andamento

- [x] Auditoria da 0.01.0 registrada no diário (03/12/2026): tudo em ordem.
- [x] Plano escrito (03/12/2026). O dono deu o "pode ir" sem responder as três decisões: contato fica "a definir", assinatura com o apelido atual; baixar o código de conduta ainda precisa do sim dele.
- [x] Etapa 1 · Conferidor e ganchos do DCO (03/12/2026): `dco.py`, ganchos `commit-msg` e `pre-merge-commit`, `DCO.txt` (licença `LicenseRef-DCO`), 10 testes passam; os 15 da barreira passam (agora com `-s`). Achado: no pre-merge-commit o git não grava MERGE_HEAD; os commits que entram vêm pelas variáveis GITHEAD_. Achado 2: há um JDK 21 instalado (Eclipse Adoptium), o CLAUDE.md diz que falta; anotar no fechamento. Próximo: etapa 2.
- [x] Etapa 2 · Workflow do DCO (03/12/2026): `.github/workflows/dco.yml` roda `dco.py faixa base..topo` em todo PR. Não roda em lugar nenhum até o dono decidir onde publicar; a A3 fixa a versão da action pelo SHA. Próximo: etapa 3.
- [x] Etapa 3 · CONTRIBUTING e CLA (03/12/2026): `CONTRIBUTING.md` (o que nunca entra, issue, PR, assinatura, CLA, preparar a máquina, verificação) e `CLA.md` marcado como rascunho para revisão jurídica. Próximo: etapa 4, que precisa do sim do dono para baixar o texto oficial.
- [x] Etapa 4 · Código de conduta (03/12/2026): o dono aprovou baixar. `CODE_OF_CONDUCT.md` é o Contributor Covenant 2.1 oficial em português, com o contato 'a definir' (decisão do dono); licença CC-BY-4.0 em `LICENSES/` e no `REUSE.toml`. O dono pediu o nome João Pedro Nora Bueno na assinatura, configurado só neste repositório.
- [x] Etapa 5 · Modelos de issue e PR (03/12/2026): `.github/ISSUE_TEMPLATE/` com erro, ideia e ensaio (issue em branco desligada) e `.github/PULL_REQUEST_TEMPLATE.md`, todos com itens de privacidade. Feita antes da etapa 4, que espera o sim do dono para baixar o texto. Próximo: etapa 6.
- [x] Etapa 6 · GOVERNANCE (03/12/2026): papéis (autor, revisor, contribuidor), o que só o autor decide, quem revisa o quê e como uma mudança entra. Próximo: medir o pronto quando.
- [ ] Etapa 7 · Pronto quando medido e evidências.
- [x] Revisão e relatório (03/12/2026): verificação completa passa, os dois lados do pronto quando medidos, nenhum link quebrado. Relatório em `relatorio-0.02.0.md`. Esperando a aprovação do dono para o merge e a tag.
- [ ] Aprovação do dono, merge e tag `v0.02.0`.
