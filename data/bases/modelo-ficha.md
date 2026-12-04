# Modelo de ficha de base de dados

Toda base de dados aberta que o projeto usar (fala, texto, ruído) ganha uma ficha aqui, **antes** de ser baixada para treino ou avaliação. A ficha segue o formato de *Datasheets for Datasets* (Gebru e outros, 2018), como pede a seção 13 do Documento de Projeto, e a [política de dados de desenvolvimento](../../docs/decisoes/ADR-0024-politica-de-dados.md).

Copie o bloco abaixo para `data/bases/<nome-curto>.md` e preencha. O conferidor (`python tools/qualidade/dados.py`) recusa ficha com campo faltando, vazio ou "a conferir".

Regras:

- **A base em si nunca entra no git.** Fica fora da pasta do projeto; aqui só a ficha e o resumo (SHA-256) de cada arquivo, para provar que é a mesma base.
- **Licença conferida:** lida no texto da licença da própria base, não num resumo de terceiros. Diga se permite **treinar** e se permite **distribuir os pesos** treinados com ela, inclusive sob a licença comercial do projeto (Q-19).
- **Uso no projeto:** `treino` só se a base permite treinar e distribuir os pesos e não é "não comercial" (NC). Base NC, ou que não permite distribuir os pesos, é `só avaliação`: serve para medir os modelos, e os pesos nunca aprendem com ela.
- **Origem registrada:** o endereço de onde a base foi baixada, a versão e a data.
- Uma base com pessoas identificáveis (rosto, nome, voz ligada a nome) pede atenção redobrada: diga na seção Coleta como os participantes consentiram.

---

```markdown
# Ficha · <nome da base>

| Campo | Valor |
| --- | --- |
| Nome | <nome oficial da base> |
| Origem | <endereço de onde foi baixada> |
| Versão | <versão ou data da publicação> |
| Licença | <nome e versão da licença, com link para o texto> |
| Permite treinar | sim / não |
| Permite distribuir os pesos | sim / não (diga se vale também para a licença comercial) |
| Uso no projeto | treino / só avaliação |
| Conferida em | AAAA-MM-DD |
| Conferida por | <quem leu a licença> |
| Resumo dos arquivos (SHA-256) | <o resumo de cada arquivo baixado, ou o caminho do manifesto com eles> |

## Motivação

Para que a base foi criada, por quem, e para que o projeto vai usá-la (qual modelo, M1 a M8).

## Composição

O que tem dentro: quantas horas ou frases, quantos falantes, idiomas e sotaques, faixas de idade, condições de gravação. O que falta (ex.: idosos, Parkinson).

## Coleta

Como os dados foram coletados e como as pessoas consentiram. Se houver dado pessoal, qual e como foi protegido.

## Usos recomendados

Para que a base serve e para que não serve no projeto, e qualquer restrição da licença (atribuição, compartilhar igual, proibido identificar participantes).
```
