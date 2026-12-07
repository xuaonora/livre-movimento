Verificação do Livre Movimento · 2026-12-07 15:44:00 · branch main (26b3c6d) · merge de fase/0.08.0-b3 (363fdba)

| Parte | Resultado | Tempo | Detalhe |
| --- | --- | --- | --- |
| Organização e acompanhamento | passou | 0.1 s |  |
| Registro de decisões (perguntas e ADRs) | passou | 0.1 s |  |
| Licenças (REUSE) | passou | 1.6 s |  |
| Barreira (áudio, contatos, chaves, pesos e bases) | passou | 0.2 s |  |
| Política de dados (pasta data/) | passou | 0.1 s |  |
| Versões fixas das ferramentas | passou | 0.2 s |  |
| Assinatura de origem (DCO) | passou | 0.6 s |  |
| Formatação dos textos | passou | 0.1 s |  |
| Workflows do GitHub (versões fixas) | passou | 0 s |  |
| Python: lint e formatação (ruff) | passou | 0.2 s |  |
| Python: testes | passou | 50.1 s | 209 testes em 11 arquivos |
| App: lint, formatação e testes (Gradle) | pulado | 0 s | ainda não há projeto Gradle do app (nasce na C1) |
| App: testes no emulador | pulado | 0 s | só com -Emulador (precisa de um emulador ligado) |
| Runtime: formatação, lint e testes (Rust) | pulado | 0 s | ainda não há projeto Rust (o runtime nasce depois da B1) |

Resultado: tudo certo. 11 partes passaram, 3 puladas (53.3 s).

## Saída de cada parte

### Organização e acompanhamento

```text
$ python acompanhamento/conferir.py
Catálogo: 20 etapas, 109 subfases.
Andamento: versão atual 0.07.0, 7 de 109 subfases feitas, 44 entradas no diário. Próxima: B3.
Tudo certo.
```

### Registro de decisões (perguntas e ADRs)

```text
$ python tools/qualidade/decisoes.py
Decisões: 37 perguntas com registro (36 decididas, 1 em aberto), 5 ADR(s) (5 aceito(s)), ligadas a 133 citações do catálogo.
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
* Used licenses: Apache-2.0, CC-BY-4.0, GPL-3.0-only, LicenseRef-DCO
* Read errors: 0
* Invalid SPDX License Expressions: 0
* Files with copyright information: 232 / 232
* Files with license information: 232 / 232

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
Dados: 7 arquivo(s) em data/, todos dentro da política de dados (ADR-0024).
```

### Versões fixas das ferramentas

```text
$ python tools/ambiente/versoes.py
Versões: tudo certo. JDK 21.0.13.1+2, Android android-36 (NDK 30.0.16248370), Gradle 9.9.3, Python 3.12, Rust 1.100.1.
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
Workflows: 4 workflow(s) conferido(s), toda action fixa pelo código (SHA).
```

### Python: lint e formatação (ruff)

```text
$ python -m ruff --config tools/qualidade/ruff.toml check .
All checks passed!

$ python -m ruff --config tools/qualidade/ruff.toml format --check .
169 files already formatted
```

### Python: testes

```text
$ python -m unittest tools/ambiente/test_ambiente.py tools/ambiente/test_versoes.py tools/dados/test_ficticios.py tools/emuladores/test_emuladores.py tools/emuladores/test_perfis.py tools/ganchos/test_barreira.py tools/ganchos/test_dco.py tools/qualidade/test_dados.py tools/qualidade/test_decisoes.py tools/qualidade/test_formatacao.py tools/qualidade/test_workflows.py
Workflows: 4 workflow(s) conferido(s), toda action fixa pelo código (SHA).
.................................................................................................................................................................................................................
----------------------------------------------------------------------
Ran 209 tests in 49.879s

OK
```
