# tools

Os **scripts** do projeto, em PowerShell 7 (`pwsh`) ou Python. Tudo que se repete vira script aqui, com instrução de uso neste arquivo.

| Script | Para que serve | Como usar |
| --- | --- | --- |
| `instalar-ganchos.ps1` | Liga os ganchos de `ganchos/` no git desta máquina. Rode **uma vez** em cada cópia nova do repositório | `pwsh tools/instalar-ganchos.ps1` |
| `ganchos/barreira.py` | A **barreira de commit**: recusa áudio (pela extensão e pelo começo do arquivo), contatos (`.vcf`, cartão vCard, banco de contatos, número de telefone sem a marca "fictício" na mesma linha) e chaves ou senhas (`.pem`, `.jks`, `.keystore`, `.env`, chave privada, tokens conhecidos). Também barra **qualquer push**, até o dono decidir onde publicar | Os ganchos chamam sozinhos. Para conferir tudo o que já está no git: `python tools/ganchos/barreira.py tudo` |
| `ganchos/pre-commit`, `ganchos/pre-push` | Os ganchos do git, que só chamam a barreira | Ligados pelo `instalar-ganchos.ps1` |
| `ganchos/test_barreira.py` | Testes da barreira, em repositórios descartáveis na pasta temporária do sistema | `python -m unittest tools/ganchos/test_barreira.py -v` |

**Nunca** use `git commit --no-verify`: ele pula a barreira. A verificação completa da A3 vai rodar a barreira em modo `tudo` para pegar o que escapar.
