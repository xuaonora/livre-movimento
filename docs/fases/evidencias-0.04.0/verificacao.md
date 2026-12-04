Verificação do Livre Movimento · 2026-12-03 22:07:19 · branch fase/0.04.0-a4 (aa52bce)

| Parte | Resultado | Tempo | Detalhe |
| --- | --- | --- | --- |
| Organização e acompanhamento | passou | 0.1 s |  |
| Registro de decisões (perguntas e ADRs) | passou | 0.1 s |  |
| Licenças (REUSE) | passou | 2.9 s |  |
| Barreira (áudio, contatos, chaves) | passou | 0.2 s |  |
| Assinatura de origem (DCO) | passou | 1.5 s |  |
| Formatação dos textos | passou | 0.1 s |  |
| Workflows do GitHub (versões fixas) | passou | 0.1 s |  |
| Python: lint e formatação (ruff) | passou | 0.2 s |  |
| Python: testes | passou | 39.3 s | 75 testes em 5 arquivos |
| App: lint, formatação e testes (Gradle) | pulado | 0 s | ainda não há projeto Gradle do app (nasce na C1) |
| App: testes no emulador | pulado | 0 s | só com -Emulador (precisa de um emulador ligado) |
| Runtime: formatação, lint e testes (Rust) | pulado | 0 s | ainda não há projeto Rust (o runtime nasce depois da B1) |

Resultado: tudo certo. 9 partes passaram, 3 puladas (44.7 s).

## Saída de cada parte

### Organização e acompanhamento

```text
$ python acompanhamento/conferir.py
Catálogo: 20 etapas, 109 subfases.
Andamento: versão atual 0.03.0, 3 de 109 subfases feitas, 21 entradas no diário. Próxima: A4.
Tudo certo.
```

### Registro de decisões (perguntas e ADRs)

```text
$ python tools/qualidade/decisoes.py
Decisões: 37 perguntas com registro (36 decididas, 1 em aberto), 3 ADR(s) (0 aceito(s)), ligadas a 133 citações do catálogo.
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
* Files with copyright information: 140 / 140
* Files with license information: 140 / 140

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
Certificação de origem (DCO): 9 commit(s) em main..HEAD, todos assinados.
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
110 files already formatted
```

### Python: testes

```text
$ python -m unittest tools/ganchos/test_barreira.py tools/ganchos/test_dco.py tools/qualidade/test_decisoes.py tools/qualidade/test_formatacao.py tools/qualidade/test_workflows.py
Workflows: 3 workflow(s) conferido(s), toda action fixa pelo código (SHA).
...........................................................................
----------------------------------------------------------------------
Ran 75 tests in 39.130s

OK
```
