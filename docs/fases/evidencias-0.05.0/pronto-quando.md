# Pronto quando da 0.05.0 · E1

03/12/2026 · Medição do critério do catálogo: "a política está aprovada pelo autor e o CI barra arquivo fora dela". Esta página prova a segunda parte; a aprovação do ADR-0024 pelo autor fica registrada no diário.

Medido no branch `fase/0.05.0-e1` (04eb352), nesta máquina, com o mesmo script que o CI do GitHub roda (`tools/verificar.ps1`, partes `barreira` e `dados`, no job "verificação"). Os arquivos de teste foram montados na hora e apagados depois; nenhum ficou no projeto.

## 1. O gancho de commit recusa cada arquivo fora da política

Cada arquivo foi criado sozinho, posto no índice (`git add`) e tentado com `git commit -s`. Depois, tirado e apagado.

| Caso | Arquivo | Código de saída | Recusado? |
| --- | --- | --- | --- |
| Peso de modelo | `ml/modelo.onnx` | 1 | sim |
| Dado de teste sem a marca | `data/ficticios/agenda.json` | 1 | sim |
| Ficha com licença 'a conferir' | `data/bases/base-x.md` | 1 | sim |
| Base NC marcada para treino | `data/bases/base-nc.md` | 1 | sim |
| CPF sem a marca | `docs/pessoa.md` | 1 | sim |
| Conversa exportada | `docs/conversa.txt` | 1 | sim |
| Base de dados (.parquet) fora de data/ | `ml/frases.parquet` | 1 | sim |

O que o gancho disse:

- **Peso de modelo** (`ml/modelo.onnx`): ml/modelo.onnx: é um arquivo de pesos de modelo (nenhum peso vai para o git, ADR-0024)
- **Dado de teste sem a marca** (`data/ficticios/agenda.json`): data/ficticios/agenda.json: dado de teste sem a marca 'fictício' nas 5 primeiras linhas
- **Ficha com licença 'a conferir'** (`data/bases/base-x.md`): data/bases/base-x.md: o campo 'Licença' da ficha está vazio ou 'a conferir'
- **Base NC marcada para treino** (`data/bases/base-nc.md`): data/bases/base-nc.md: base 'não comercial' (NC) é só para avaliação, nunca para treino
- **CPF sem a marca** (`docs/pessoa.md`): docs/pessoa.md: tem um CPF na linha 1 sem a marca 'fictício'
- **Conversa exportada** (`docs/conversa.txt`): docs/conversa.txt: parece uma conversa exportada (3 linhas com data, hora e nome) sem a marca 'fictício'
- **Base de dados (.parquet) fora de data/** (`ml/frases.parquet`): ml/frases.parquet: é um arquivo de base de dados (a base fica fora do projeto; no git, só a ficha, ADR-0024)

## 2. A verificação (a mesma do CI) falha com eles no índice

`pwsh tools/verificar.ps1 -Partes barreira,dados`, código de saída 1

```text
Verificação do Livre Movimento · 2026-12-03 23:04:22 · branch fase/0.05.0-e1 (04eb352)

[FALHOU] Barreira (áudio, contatos, chaves, pesos e bases) (0.2 s): python saiu com o código 1
         $ python tools/ganchos/barreira.py tudo

         Barreira do Livre Movimento: commit recusado.
         Nunca entra no git: áudio, contato real, conversa real, chave ou senha, peso de modelo ou base de dados
         (CLAUDE.md, seção 8, e a política de dados: docs/decisoes/ADR-0024-politica-de-dados.md).

           - docs/conversa.txt: parece uma conversa exportada (3 linhas com data, hora e nome) sem a marca 'fictício'
           - docs/pessoa.md: tem um CPF na linha 1 sem a marca 'fictício'
           - ml/frases.parquet: é um arquivo de base de dados (a base fica fora do projeto; no git, só a ficha, ADR-0024)
           - ml/modelo.onnx: é um arquivo de pesos de modelo (nenhum peso vai para o git, ADR-0024)

         Esses arquivos já estão no git e precisam sair (com o dono).
[FALHOU] Política de dados (pasta data/) (0.1 s): python saiu com o código 1
         $ python tools/qualidade/dados.py
         Dados: arquivos fora da política de dados (docs/decisoes/ADR-0024-politica-de-dados.md):
           - data/bases/base-nc.md: base 'não comercial' (NC) é só para avaliação, nunca para treino
           - data/bases/base-x.md: o campo 'Licença' da ficha está vazio ou 'a conferir'
           - data/ficticios/agenda.json: dado de teste sem a marca 'fictício' nas 5 primeiras linhas

Resultado: FALHOU em 2 parte(s): Barreira (áudio, contatos, chaves, pesos e bases); Política de dados (pasta data/). (0 passaram, 0 puladas, 0.5 s)
```

## 3. Sem eles, a mesma verificação passa

Código de saída 0

```text
Verificação do Livre Movimento · 2026-12-03 23:04:24 · branch fase/0.05.0-e1 (04eb352)

[ok]    Barreira (áudio, contatos, chaves, pesos e bases) (0.2 s)
[ok]    Política de dados (pasta data/) (0.1 s)

Resultado: tudo certo. 2 partes passaram, 0 puladas (0.4 s).
```
