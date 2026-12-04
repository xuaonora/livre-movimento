# data

Só **dados fictícios** de teste e as **fichas** das bases de dados abertas. A regra está na [política de dados de desenvolvimento](../docs/decisoes/ADR-0024-politica-de-dados.md) (ADR-0024, E1).

| Pasta | O que vai |
| --- | --- |
| [ficticios/](ficticios/LEIA-ME.md) | Dados de teste inventados: a agenda com as duas Anas, as conversas de teste. Todo arquivo marcado "fictício" |
| [bases/](bases/LEIA-ME.md) | Uma ficha por base de dados aberta, com a origem e a licença conferida ([modelo](bases/modelo-ficha.md)). A base em si fica fora do projeto |

**Nunca vai aqui (nem em lugar nenhum do git):** áudio, gravação de voz, contato real, conversa real, CPF ou documento real, chave ou senha, pesos de modelo e os arquivos das bases. Fala de voluntários segue o protocolo da política e nunca chega perto do repositório.

Quem confere:

- a **barreira de commit** (`tools/ganchos/barreira.py`) recusa áudio, contatos, chaves, pesos, arquivos de base, compactados, telefone ou CPF sem "fictício" na linha e conversas exportadas;
- o **conferidor da pasta** (`tools/qualidade/dados.py`) recusa arquivo fora de `ficticios/` e `bases/`, arquivo que não é texto, dado de teste sem a marca "fictício" e ficha incompleta.

Os dois rodam no gancho de commit, na verificação (`pwsh tools/verificar.ps1`) e no CI.
