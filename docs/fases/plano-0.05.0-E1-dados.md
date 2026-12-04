# Livre Movimento 0.05.0 · E1 · Política de dados de desenvolvimento

03/12/2026 · Especificação da subfase E1 do catálogo. Feita direto na conversa, sem subagentes, no branch `fase/0.05.0-e1`.

## Por que agora

É a próxima na ordem do catálogo, e a única dependência (A4, o registro de decisões) está feita. A política precisa existir antes de qualquer dado entrar no projeto: os primeiros dados fictícios nascem na B3 e as primeiras bases de fala na F1.

## O que entra, e de onde vem cada parte

Este plano só tem o que está nas tarefas do catálogo, nas decisões do dono (Q-xx) ou no que uma subfase anterior deixou anotado para esta. Nada além disso.

| # | O que entra | De onde vem |
| --- | --- | --- |
| 1 | **A regra base:** só dados fictícios no emulador e no repositório; nenhum dado real (áudio, contato, conversa, documento pessoal, chave) entra no git. Diz o que é "fictício" e como se marca | Tarefa 1 do catálogo; CLAUDE.md, seção 8; Documento de Projeto, seções 13 e 23 ("nenhum dado pessoal de usuário entra no repositório") |
| 2 | **As regras para bases de fala abertas:** nenhuma base entra no git, só a ficha dela; toda base usada tem uma ficha (modelo Datasheets for Datasets: motivação, composição, coleta, usos) com a origem e a licença conferida para treinar **e** para distribuir os pesos. O modelo da ficha fica em `data/bases/` | Tarefa 2; Documento de Projeto, seção 13 (governança dos dados) |
| 3 | **As regras para fala de voluntários:** nada se grava antes do protocolo aprovado no CEP/CONEP e do termo de consentimento; consentimento separado por uso; guarda fora do repositório, cifrada e com acesso restrito; prazo; apagamento quando a pessoa sai; nunca publicar áudio bruto | Tarefa 3; Q-15 (em aberto); Documento de Projeto, seção 17 |
| 4 | **O ADR-0024 · Política de dados de desenvolvimento**, com as três partes acima, `proposto` até o dono aprovar; o registro da Q-13, Q-15 e Q-18 aponta para ele | Tarefa 4; A4 (ADR novo começa em 0024; a política "nasce como ADR") |
| 5 | **O CI barra arquivo fora da política:** a barreira passa a recusar também pesos de modelo e arquivos de base de dados (ex.: `.pt`, `.onnx`, `.safetensors`, `.tflite`, `.parquet`), exportações de conversa (o texto "Conversa do WhatsApp com…") e CPF sem a marca "fictício"; um conferidor novo, `tools/qualidade/dados.py`, confere a pasta `data/`: só texto, cada arquivo de dado marcado como fictício e cada ficha de base com todos os campos (origem, licença, data e quem conferiu). Os dois rodam no gancho de commit, na verificação e no CI, com testes | "Pronto quando" do catálogo; Q-18 e ADR-0001 (nenhum peso pronto no produto) |
| 6 | Documentos em dia: `data/LEIA-ME.md`, `tools/LEIA-ME.md`, CONTRIBUTING (o que um contribuidor pode e não pode subir), a lista de `docs/decisoes/` | Organização da pasta (CLAUDE.md, seção 3, item 5) |

## O que fica de fora

- Escolher, baixar ou fichar uma base de fala de verdade: **F1** (bases de fala e licenças) e H1 (corpus de treino).
- Criar a agenda fictícia, as duas Anas e as conversas de teste: **B3** (dados fictícios). A E1 só diz como esses dados se marcam.
- O protocolo do CEP, o termo de consentimento e o recrutamento: dependem da Q-15 (em aberto, depende de financiamento) e vão para **R2** e E5.
- Retenção no aparelho (os 45 dias da Q-13, o gerenciador e a compactação): é dado do titular, não de desenvolvimento; vai para **E2**, I1 e M5.
- Inventário de dados do app e bases legais: **E2**. Controles técnicos de rede: **E3**.

## Decisões

| Assunto | Decisão |
| --- | --- |
| Onde fica a política | No próprio ADR-0024 (`docs/decisoes/ADR-0024-politica-de-dados.md`), que é o documento que o dono aprova. `data/LEIA-ME.md` resume e aponta para ele |
| Como se marca um dado fictício | Arquivo de dado dentro de `data/ficticios/` com a palavra "fictício" no cabeçalho; número de telefone ou CPF só com "fictício" na mesma linha (a regra que a barreira já usa para telefone) |
| Onde ficam as bases baixadas | Fora da pasta do projeto, num lugar que a F1 define; no git, só a ficha e o resumo (hash) de cada arquivo |
| Pesos de modelo no git | Barrados, os prontos e os do projeto: os do projeto serão publicados como anexo de versão, numa subfase futura |
| **Bases com licença "não comercial" (NC)** | **Decidido pelo dono (03/12):** proibidas para treinar os modelos do produto, porque a licença dupla (Q-19) vende o motor e os pesos; podem ser usadas só para medir (avaliação), sem os pesos aprenderem com elas |
| **Prazo de guarda da fala de voluntários** | **Decidido pelo dono (03/12):** o prazo do protocolo aprovado no CEP, no máximo 5 anos depois do fim da pesquisa (a guarda que a Resolução CNS 466/2012 pede, a confirmar com o CEP), e apagamento em até 30 dias quando a pessoa retira o consentimento, inclusive das cópias de trabalho. Modelos já treinados não são refeitos, mas o próximo treino já sai sem os dados dela |
| **Aprovação do ADR-0024** | **Aprovado pelo dono (04/12):** "Aprovado, pode fechar"; o ADR passou a `aceito` |

Decisões de peso grande (CLAUDE.md, seção 3, item 3) ficam marcadas "espera o dono" até ele responder.

## Pronto quando

> A política está aprovada pelo autor e o CI barra arquivo fora dela.

Como vai ser medido:

1. **Aprovada:** o ADR-0024 passa de `proposto` para `aceito` com a resposta do dono no chat, registrada no diário (tipo `decisão`); `python tools/qualidade/decisoes.py` mostra 4 ADRs aceitos.
2. **O CI barra:** num branch de teste descartável, um arquivo de cada tipo proibido (um peso `.onnx` falso, um `data/` sem a marca, uma ficha sem licença, um CPF sem a marca, uma exportação de conversa) faz o gancho de commit recusar e `pwsh tools/verificar.ps1` falhar; sem eles, tudo passa. Os mesmos casos viram testes automáticos (`test_barreira.py` e `test_dados.py`), que o CI roda. A saída antes e depois fica em `docs/fases/evidencias-0.05.0/pronto-quando.md`.

## Etapas

Cada etapa entra no branch da fase como um "PR" (`pr/e1-NN-<tema>`, `git merge --no-ff`), passando pela verificação no gancho.

1. **Barreira:** pesos, arquivos de base, CPF e exportação de conversa; testes novos em `test_barreira.py`.
2. **Conferidor de dados:** `tools/qualidade/dados.py` e `test_dados.py`; entra em `verificar.ps1` e no `ci.yml`.
3. **Modelo da ficha de base:** `data/bases/modelo-ficha.md` e `data/LEIA-ME.md` (as pastas `ficticios/` e `bases/`).
4. **ADR-0024:** a política com as três partes, `proposto`; registros Q-13, Q-15 e Q-18 ligados a ele.
5. **Documentos:** CONTRIBUTING, `tools/LEIA-ME.md`, organização, lista das decisões.
6. **Pronto quando:** a prova num branch descartável e as evidências.
7. **Revisão, relatório e aprovação do ADR pelo dono.**

## Andamento

- [x] Plano escrito (03/12/2026). Auditoria da A4 registrada no diário. O dono deu o "pode ir" e aprovou as duas propostas (NC só para medir; guarda de até 5 anos e apagamento em 30 dias).
- [x] Etapa 1 · Barreira (03/12, PR 01): pesos (pela extensão e pelo começo do arquivo), bases, compactados, CPF e conversas exportadas; 45 testes da barreira passam. Achado: a regra da conversa conta 3 linhas no formato de exportação, para não barrar diários com datas.
- [x] Etapa 2 · Conferidor de dados (03/12, PR 02): `tools/qualidade/dados.py`, 22 testes (um deles faz um commit de verdade pelo gancho); entrou no `pre-commit`, na `verificar.ps1` (parte `dados`) e no `ci.yml`.
- [x] Etapa 3 · Modelo da ficha (03/12, PR 03): `data/bases/modelo-ficha.md` e os LEIA-ME de `data/`, `data/ficticios/` e `data/bases/`.
- [x] Etapa 4 · ADR-0024 (03/12, PR 04): `proposto`; Q-13, Q-15 e Q-18 apontam para ele; `decisoes.py` mostra 4 ADRs.
- [x] Etapa 5 · Documentos (03/12, PR 05): CONTRIBUTING, `tools/LEIA-ME.md`, LEIA-ME da raiz e a organização (só a linha de `data\`; as linhas da captação seguem sem commit, como estavam).
- [x] Etapa 6 · Pronto quando medido (03/12): os 7 arquivos fora da política foram recusados pelo gancho; com eles no índice a verificação falhou, sem eles passou (`evidencias-0.05.0/pronto-quando.md`). Falta a aprovação do ADR-0024.
- [x] Revisão e relatório (03/12): verificação completa (10 partes, 3 puladas, 122 testes), `conferir.py`, 113 `.md` sem link quebrado; `relatorio-0.05.0.md`. Esperando o dono aprovar o ADR-0024.
- [x] Aprovação do dono (04/12): ADR-0024 `aceito`; `decisoes.py` mostra 4 ADRs aceitos. Merge no `main` e tag `v0.05.0`.
