Verificação do Livre Movimento · 2026-12-04 07:54:56 · branch main (76b875f) · merge de fase/0.05.0-e1 (b89662e)

| Parte | Resultado | Tempo | Detalhe |
| --- | --- | --- | --- |
| Organização e acompanhamento | passou | 0.1 s |  |
| Registro de decisões (perguntas e ADRs) | passou | 0.1 s |  |
| Licenças (REUSE) | passou | 1.7 s |  |
| Barreira (áudio, contatos, chaves, pesos e bases) | passou | 0.2 s |  |
| Política de dados (pasta data/) | passou | 0.1 s |  |
| Assinatura de origem (DCO) | passou | 0.8 s |  |
| Formatação dos textos | passou | 0.1 s |  |
| Workflows do GitHub (versões fixas) | passou | 0.1 s |  |
| Python: lint e formatação (ruff) | passou | 0.2 s |  |
| Python: testes | passou | 65.9 s | 122 testes em 6 arquivos |
| App: lint, formatação e testes (Gradle) | pulado | 0 s | ainda não há projeto Gradle do app (nasce na C1) |
| App: testes no emulador | pulado | 0 s | só com -Emulador (precisa de um emulador ligado) |
| Runtime: formatação, lint e testes (Rust) | pulado | 0 s | ainda não há projeto Rust (o runtime nasce depois da B1) |

Resultado: tudo certo. 10 partes passaram, 3 puladas (69.2 s).

## Saída de cada parte

### Organização e acompanhamento

```text
$ python acompanhamento/conferir.py
Catálogo: 20 etapas, 109 subfases.
Andamento: versão atual 0.04.0, 4 de 109 subfases feitas, 27 entradas no diário. Próxima: E1.
Tudo certo.
```

### Registro de decisões (perguntas e ADRs)

```text
$ python tools/qualidade/decisoes.py
Decisões: 37 perguntas com registro (36 decididas, 1 em aberto), 4 ADR(s) (4 aceito(s)), ligadas a 133 citações do catálogo.
```

### Licenças (REUSE)

```text
$ python -m reuse lint
# SUMMARY

* Bad licenses: 0
* Deprecated licenses: 0
* Licenses without file extension: 0
* Missing licenses: 0
* Unused licenses: 0
* Used licenses: CC-BY-4.0, GPL-3.0-only, LicenseRef-DCO
* Read errors: 0
* Invalid SPDX License Expressions: 0
* Files with copyright information: 157 / 157
* Files with license information: 157 / 157

Congratulations! Your project is compliant with version 3.3 of the REUSE Specification :-)
```

### Barreira (áudio, contatos, chaves, pesos e bases)

```text
$ python tools/ganchos/barreira.py tudo
Barreira: nenhum áudio, contato real, chave, peso de modelo ou base de dados nos arquivos do git.
```

### Política de dados (pasta data/)

```text
$ python tools/qualidade/dados.py
Dados: 4 arquivo(s) em data/, todos dentro da política de dados (ADR-0024).
```

### Assinatura de origem (DCO)

```text
$ python tools/ganchos/dco.py pre-merge-commit
```

### Formatação dos textos

```text
$ python tools/qualidade/formatacao.py
Formatação: todos os arquivos de texto do git estão no padrão.
```

### Workflows do GitHub (versões fixas)

```text
$ python tools/qualidade/workflows.py
Workflows: 3 workflow(s) conferido(s), toda action fixa pelo código (SHA).
```

### Python: lint e formatação (ruff)

```text
$ python -m ruff --config tools/qualidade/ruff.toml check .
All checks passed!

$ python -m ruff --config tools/qualidade/ruff.toml format --check .
127 files already formatted
```

### Python: testes

```text
$ python -m unittest tools/ganchos/test_barreira.py tools/ganchos/test_dco.py tools/qualidade/test_dados.py tools/qualidade/test_decisoes.py tools/qualidade/test_formatacao.py tools/qualidade/test_workflows.py
Workflows: 3 workflow(s) conferido(s), toda action fixa pelo código (SHA).
..........................................................................................................................
----------------------------------------------------------------------
Ran 122 tests in 65.594s

OK
```
