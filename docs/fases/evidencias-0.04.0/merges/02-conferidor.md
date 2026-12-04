Verificação do Livre Movimento · 2026-12-03 21:58:13 · branch fase/0.04.0-a4 (a6789dc) · merge de pr/a4-02-conferidor (8d020b2)

| Parte | Resultado | Tempo | Detalhe |
| --- | --- | --- | --- |
| Organização e acompanhamento | passou | 0.1 s |  |
| Licenças (REUSE) | passou | 1.5 s |  |
| Barreira (áudio, contatos, chaves) | passou | 0.1 s |  |
| Assinatura de origem (DCO) | passou | 0.1 s |  |
| Formatação dos textos | passou | 0.1 s |  |
| Workflows do GitHub (versões fixas) | passou | 0 s |  |
| Python: lint e formatação (ruff) | passou | 0.2 s |  |
| Python: testes | passou | 23.5 s | 73 testes em 5 arquivos |
| App: lint, formatação e testes (Gradle) | pulado | 0 s | ainda não há projeto Gradle do app (nasce na C1) |
| App: testes no emulador | pulado | 0 s | só com -Emulador (precisa de um emulador ligado) |
| Runtime: formatação, lint e testes (Rust) | pulado | 0 s | ainda não há projeto Rust (o runtime nasce depois da B1) |

Resultado: tudo certo. 8 partes passaram, 3 puladas (25.7 s).

## Saída de cada parte

### Organização e acompanhamento

```text
$ python acompanhamento/conferir.py
Catálogo: 20 etapas, 109 subfases.
Andamento: versão atual 0.03.0, 3 de 109 subfases feitas, 20 entradas no diário. Próxima: A4.
Tudo certo.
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
* Files with copyright information: 90 / 90
* Files with license information: 90 / 90

Congratulations! Your project is compliant with version 3.3 of the REUSE Specification :-)
```

### Barreira (áudio, contatos, chaves)

```text
$ python tools/ganchos/barreira.py tudo
Barreira: nenhum áudio, contato real ou chave nos arquivos do git.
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
61 files already formatted
```

### Python: testes

```text
$ python -m unittest tools/ganchos/test_barreira.py tools/ganchos/test_dco.py tools/qualidade/test_decisoes.py tools/qualidade/test_formatacao.py tools/qualidade/test_workflows.py
Workflows: 3 workflow(s) conferido(s), toda action fixa pelo código (SHA).
.........................................................................
----------------------------------------------------------------------
Ran 73 tests in 23.397s

OK
```
