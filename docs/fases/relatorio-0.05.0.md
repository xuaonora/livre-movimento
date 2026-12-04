# Livre Movimento 0.05.0 · E1 · Política de dados de desenvolvimento

03/12/2026 · Relatório da entrega. Plano: [plano-0.05.0-E1-dados.md](plano-0.05.0-E1-dados.md).

## Em uma frase

Agora está escrito o que pode e o que não pode entrar no projeto como dado, e o computador recusa sozinho o que estiver fora da regra, antes mesmo do commit.

## O que foi feito

- **[ADR-0024 · Política de dados de desenvolvimento](../decisoes/ADR-0024-politica-de-dados.md)**, proposto para a sua aprovação. Tem três partes:
  - **Regra base:** só dados fictícios. Nenhum dado real entra no git: áudio, contato, conversa, CPF, foto de pessoa, chave, peso de modelo, arquivo de base ou compactado. Dado de teste fica em `data/ficticios/` e diz "fictício" nas primeiras linhas.
  - **Bases abertas:** toda base tem uma ficha antes de ser usada, com a origem, o resumo dos arquivos e a licença conferida para treinar e para distribuir os pesos. A base em si fica fora do projeto. Base "não comercial" (NC) só serve para medir, nunca para treinar (a sua decisão).
  - **Voluntários:** enquanto a Q-15 estiver em aberto, ninguém é gravado. Quando houver coleta, ela segue estas regras:
    - antes de gravar, o comitê de ética e o termo de consentimento, com um consentimento para cada uso;
    - as gravações ficam cifradas, fora do repositório e com nome separado da voz;
    - guarda de no máximo 5 anos depois da pesquisa, e apagamento em até 30 dias para quem sair (a sua decisão);
    - áudio bruto nunca é publicado.
- **A barreira de commit ficou maior.** Ela já recusava áudio, contatos e chaves. Agora recusa também pesos de modelo (mesmo com o nome trocado), arquivos de base, compactados, CPF sem "fictício" e conversas exportadas do WhatsApp.
- **Um conferidor novo da pasta `data/`** (`tools/qualidade/dados.py`). Ele aceita só `ficticios/` e `bases/` e só arquivos de texto. Confere que todo dado de teste tem a marca "fictício" e que toda ficha está completa. Ele roda:
  - no commit;
  - na verificação;
  - no CI do GitHub.
- **O [modelo de ficha](../../data/bases/modelo-ficha.md)**, para a F1 usar, e os LEIA-ME de `data/`, `data/ficticios/` e `data/bases/`.
- As perguntas Q-13, Q-15 e Q-18 apontam para o ADR-0024. O CONTRIBUTING, o `tools/LEIA-ME.md`, o LEIA-ME da raiz e a organização foram atualizados.

## Pronto quando: passou?

| Critério do catálogo | Como foi medido | Resultado |
| --- | --- | --- |
| A política está aprovada pelo autor | Você respondeu "Aprovado, pode fechar" no chat (04/12); o ADR-0024 passou a `aceito` e `decisoes.py` mostra 4 ADRs aceitos | **Passou** |
| O CI barra arquivo fora dela | Tentei commitar 7 arquivos proibidos, um de cada vez: um peso `.onnx`, um dado de teste sem a marca, uma ficha "a conferir", uma base NC marcada para treino, um CPF, uma conversa exportada e um `.parquet`. O gancho recusou os 7. Com eles no índice, a verificação (o mesmo script que o CI roda) falhou; sem eles, passou. Detalhes em [pronto-quando.md](evidencias-0.05.0/pronto-quando.md) | **Passou** |

Os 5 "PRs" entraram no branch da fase pelo gancho, cada um com a verificação completa passando:

| # | PR | Resultado |
| --- | --- | --- |
| 01 | Barreira da política de dados | passou |
| 02 | Conferidor da pasta `data/` | passou |
| 03 | Modelo da ficha e pastas de `data/` | passou |
| 04 | ADR-0024 | passou |
| 05 | Documentos | passou |

## Verificação

- `pwsh tools/verificar.ps1`: tudo certo. 10 partes passaram, uma delas nova (a política de dados), e 3 foram puladas (app, emulador e Rust, que ainda não existem). Rodaram 122 testes Python em 6 arquivos, contra 75 na 0.04.0.
- `python acompanhamento/conferir.py`: Tudo certo. `python tools/qualidade/decisoes.py`: 37 perguntas e 4 ADRs, todos aceitos (o ADR-0024 desde a sua aprovação, 04/12).
- Todos os commits do branch estão assinados (DCO). Os links dos 113 arquivos `.md` foram conferidos e nenhum está quebrado.
- Evidências em [evidencias-0.05.0/](evidencias-0.05.0/):
  - [pronto-quando.md](evidencias-0.05.0/pronto-quando.md): os 7 casos recusados, a verificação falhando e depois passando;
  - [merges/](evidencias-0.05.0/merges/): a verificação de cada um dos 5 merges;
  - [verificacao.md](evidencias-0.05.0/verificacao.md): a verificação completa no fim.

## Auditoria da entrega anterior

A 0.04.0 estava em ordem:

- a verificação passou;
- tudo o que o diário diz existe;
- o "pronto quando" foi medido;
- a tag `v0.04.0` aponta para o merge.

O `main` tinha as duas linhas da captação sem commit, como você tinha decidido. Elas continuam assim: nenhum commit desta sessão as levou. Para o merge do PR 05, que mexia no mesmo arquivo da organização, guardei as duas linhas de lado (`git stash`) e devolvi logo depois, sem mudança.

## O que deu diferente do plano

- **A regra da conversa exportada pede 3 linhas** no formato do WhatsApp (data, hora, nome). Com uma linha só, o diário e os relatórios, que têm datas, seriam barrados por engano.
- **Compactados também são barrados** (`.zip`, `.tar`, `.7z`…), porque podem esconder uma base, áudio ou contatos. O `.jar` do Gradle, que vem na C1, não entra nessa lista.

## Limitações e o que ficou pendente

- **O CI do GitHub ainda não rodou com estas regras:** só roda depois do push, que é com você. Medi aqui, com o mesmo script.
- **A máquina não confere tudo.** Não dá para provar por máquina que um dado "fictício" é mesmo inventado, nem conferir o protocolo do comitê de ética ou a guarda das gravações dos voluntários. Isso fica para as revisões e para as auditorias antes de pessoas (E6) e do recrutamento (R2).
- **O prazo de 5 anos** é o que lembro da Resolução CNS 466/2012 e precisa ser confirmado com o comitê de ética quando houver o protocolo.
- **Onde ficam as bases baixadas e onde publicar os pesos:** a F1 define a pasta das bases, e a subfase do primeiro modelo decide onde publicar os pesos.
- **A Q-15 continua em aberto** (depende de financiamento). As linhas da captação seguem sem commit.

## Decisões que precisam do dono

- **ADR-0024:** aprovado por você em 04/12, com o merge no `main` e a tag `v0.05.0`.
- **O push** do `main` e da tag fica com você, quando quiser.

## Próxima subfase

0.06.0 · B1 · Máquina de desenvolvimento. O prompt vai no chat no fechamento e fica copiado em [docs/metodo/proxima-sessao.md](../metodo/proxima-sessao.md).
