# tools

Os **scripts** do projeto, em PowerShell 7 (`pwsh`) ou Python. Tudo que se repete vira script aqui, com instrução de uso neste arquivo.

| Script | Para que serve | Como usar |
| --- | --- | --- |
| `verificar.ps1` | A **verificação completa** (A3): organização, decisões (A4), licenças, barreira, DCO, formatação, workflows, Python (ruff e testes), app (Gradle) e runtime (Rust). O que ainda não existe aparece como "pulado". O gancho de merge e o CI do GitHub rodam este mesmo script | `pwsh tools/verificar.ps1` (opções: `-Partes`, `-Emulador`, `-Relatorio`, `-Base`) |
| `qualidade/formatacao.py` | Confere a formatação de todo texto do git, pelo índice: UTF-8, LF, quebra de linha no fim, sem espaço sobrando (as regras do `.editorconfig`) | `python tools/qualidade/formatacao.py` |
| `qualidade/workflows.py` | Confere os workflows do GitHub: toda action com versão fixa pelo código (SHA), `permissions:` no topo, sem tabulação | `python tools/qualidade/workflows.py` |
| `qualidade/decisoes.py` | Confere o **registro de decisões** (A4): as 37 perguntas têm registro, as subfases de cada uma batem com o catálogo, pergunta e ADR apontam um para o outro, os ADRs têm os campos e as seções do modelo, e o `docs/decisoes/LEIA-ME.md` lista tudo | `python tools/qualidade/decisoes.py` |
| `qualidade/ruff.toml` | Configuração do ruff (lint e formatação de Python) | `python -m ruff --config tools/qualidade/ruff.toml check .` |
| `qualidade/test_formatacao.py`, `qualidade/test_workflows.py`, `qualidade/test_decisoes.py` | Testes dos conferidores | `python -m unittest tools/qualidade/test_formatacao.py tools/qualidade/test_workflows.py tools/qualidade/test_decisoes.py -v` |
| `instalar-ganchos.ps1` | Liga os ganchos de `ganchos/` no git desta máquina. Rode **uma vez** em cada cópia nova do repositório | `pwsh tools/instalar-ganchos.ps1` |
| `ganchos/barreira.py` | A **barreira de commit**: recusa áudio (pela extensão e pelo começo do arquivo), contatos (`.vcf`, cartão vCard, banco de contatos, número de telefone sem a marca "fictício" na mesma linha) e chaves ou senhas (`.pem`, `.jks`, `.keystore`, `.env`, chave privada, tokens conhecidos). Também barra **qualquer push**, até o dono decidir onde publicar | Os ganchos chamam sozinhos. Para conferir tudo o que já está no git: `python tools/ganchos/barreira.py tudo` |
| `ganchos/pre-commit`, `ganchos/pre-push` | Os ganchos do git, que só chamam a barreira. O `pre-push` só deixa subir o `main` e as tags de versão para o repositório público aprovado | Ligados pelo `instalar-ganchos.ps1` |
| `ganchos/dco.py` | Confere a **certificação de origem (DCO)**: todo commit precisa de `Signed-off-by` com o nome e e-mail do autor (`git commit -s`). Recusa o commit sem assinatura e o merge de um branch com commit sem assinatura | Os ganchos chamam sozinhos. Para conferir um PR: `python tools/ganchos/dco.py faixa main..HEAD` |
| `ganchos/commit-msg`, `ganchos/pre-merge-commit` | O `commit-msg` chama o `dco.py`. O `pre-merge-commit` roda a verificação completa (`verificar.ps1`, que inclui o DCO) e recusa o merge se algo falhar. O merge precisa ser `--no-ff` (avanço rápido não passa pelo gancho) | Ligados pelo `instalar-ganchos.ps1` |
| `ganchos/test_dco.py` | Testes do DCO, em repositórios descartáveis | `python -m unittest tools/ganchos/test_dco.py -v` |
| `ganchos/test_barreira.py` | Testes da barreira, em repositórios descartáveis na pasta temporária do sistema | `python -m unittest tools/ganchos/test_barreira.py -v` |

**Nunca** use `git commit --no-verify`: ele pula a barreira. A verificação completa (`verificar.ps1`) roda a barreira em modo `tudo` para pegar o que escapar.
