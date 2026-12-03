# tools

Os **scripts** do projeto, em PowerShell 7 (`pwsh`) ou Python. Tudo que se repete vira script aqui, com instrução de uso neste arquivo.

| Script | Para que serve | Como usar |
| --- | --- | --- |
| `instalar-ganchos.ps1` | Liga os ganchos de `ganchos/` no git desta máquina. Rode **uma vez** em cada cópia nova do repositório | `pwsh tools/instalar-ganchos.ps1` |
| `ganchos/barreira.py` | A **barreira de commit**: recusa áudio (pela extensão e pelo começo do arquivo), contatos (`.vcf`, cartão vCard, banco de contatos, número de telefone sem a marca "fictício" na mesma linha) e chaves ou senhas (`.pem`, `.jks`, `.keystore`, `.env`, chave privada, tokens conhecidos). Também barra **qualquer push**, até o dono decidir onde publicar | Os ganchos chamam sozinhos. Para conferir tudo o que já está no git: `python tools/ganchos/barreira.py tudo` |
| `ganchos/pre-commit`, `ganchos/pre-push` | Os ganchos do git, que só chamam a barreira. O `pre-push` só deixa subir o `main` e as tags de versão para o repositório público aprovado | Ligados pelo `instalar-ganchos.ps1` |
| `ganchos/dco.py` | Confere a **certificação de origem (DCO)**: todo commit precisa de `Signed-off-by` com o nome e e-mail do autor (`git commit -s`). Recusa o commit sem assinatura e o merge de um branch com commit sem assinatura | Os ganchos chamam sozinhos. Para conferir um PR: `python tools/ganchos/dco.py faixa main..HEAD` |
| `ganchos/commit-msg`, `ganchos/pre-merge-commit` | Os ganchos do git que chamam o `dco.py`. O merge precisa ser `--no-ff` (avanço rápido não passa pelo gancho) | Ligados pelo `instalar-ganchos.ps1` |
| `ganchos/test_dco.py` | Testes do DCO, em repositórios descartáveis | `python -m unittest tools/ganchos/test_dco.py -v` |
| `ganchos/test_barreira.py` | Testes da barreira, em repositórios descartáveis na pasta temporária do sistema | `python -m unittest tools/ganchos/test_barreira.py -v` |

**Nunca** use `git commit --no-verify`: ele pula a barreira. A verificação completa da A3 vai rodar a barreira em modo `tudo` para pegar o que escapar.
