Verificação do Livre Movimento · 2026-12-03 18:00:04 · branch fase/0.03.0-a3 (37e4deb)

| Parte | Resultado | Tempo | Detalhe |
| --- | --- | --- | --- |
| Organização e acompanhamento | passou | 0.1 s |  |
| Licenças (REUSE) | passou | 1.5 s |  |
| Barreira (áudio, contatos, chaves) | passou | 0.1 s |  |
| Assinatura de origem (DCO) | passou | 1.7 s |  |
| Formatação dos textos | passou | 0.1 s |  |
| Workflows do GitHub (versões fixas) | passou | 0 s |  |
| Python: lint e formatação (ruff) | passou | 0.1 s |  |
| Python: testes | passou | 24 s | 52 testes em 4 arquivos |
| App: lint, formatação e testes (Gradle) | pulado | 0 s | ainda não há projeto Gradle do app (nasce na C1) |
| App: testes no emulador | pulado | 0 s | só com -Emulador (precisa de um emulador ligado) |
| Runtime: formatação, lint e testes (Rust) | pulado | 0 s | ainda não há projeto Rust (o runtime nasce depois da B1) |

Resultado: tudo certo. 8 partes passaram, 3 puladas (27.9 s).

## Saída de cada parte

### Organização e acompanhamento

```text
$ python acompanhamento/conferir.py
Catálogo: 20 etapas, 109 subfases.
Andamento: versão atual 0.02.1, 2 de 109 subfases feitas, 16 entradas no diário. Próxima: A3.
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
* Files with copyright information: 82 / 82
* Files with license information: 82 / 82

Congratulations! Your project is compliant with version 3.3 of the REUSE Specification :-)
```

### Barreira (áudio, contatos, chaves)

```text
$ python tools/ganchos/barreira.py tudo
Barreira: nenhum áudio, contato real ou chave nos arquivos do git.
```

### Assinatura de origem (DCO)

```text
$ python tools/ganchos/dco.py faixa main..HEAD
Certificação de origem (DCO): 20 commit(s) em main..HEAD, todos assinados.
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
53 files already formatted
```

### Python: testes

```text
$ python -m unittest tools/ganchos/test_barreira.py tools/ganchos/test_dco.py tools/qualidade/test_formatacao.py tools/qualidade/test_workflows.py
Workflows: 3 workflow(s) conferido(s), toda action fixa pelo código (SHA).
....................................................
----------------------------------------------------------------------
Ran 52 tests in 23.900s

OK
```
