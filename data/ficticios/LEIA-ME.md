# data/ficticios

Os **dados de teste inventados** pelo projeto: a agenda com as duas Anas, as conversas de teste, os históricos fictícios. Nada aqui é de uma pessoa real.

Regras (da [política de dados de desenvolvimento](../../docs/decisoes/ADR-0024-politica-de-dados.md), ADR-0024):

- Todo arquivo diz **"fictício"** (ou "fictícia") nas 5 primeiras linhas: num título, num comentário ou num campo `"aviso"` do JSON.
- Número de telefone e CPF só com "fictício" na mesma linha. Use números que não existem.
- Nomes e conversas são inventados; nunca copie um contato, uma conversa ou um histórico real, nem "trocando o nome".
- Só texto (`.md`, `.txt`, `.json`, `.jsonl`, `.csv`, `.tsv`, `.yaml`, `.toml`). Nada de áudio: voz de teste é gerada na hora, nunca guardada aqui.

A barreira de commit e o conferidor `python tools/qualidade/dados.py` recusam o que estiver fora disso.

## O que tem aqui (B3, 0.08.0)

| Arquivo | O que é |
| --- | --- |
| `agenda.json` | Os 8 contatos: Ana (filha), Ana (farmácia), Amanda, Marta (esposa), João, Pedro, Lucas e Cida (irmã) |
| `conversas.json` | O recado que pede resposta, o recado da outra Ana, a notificação bancária falsa (SMS) e o grupo da família (WhatsApp, para a B4) |
| `roteiro.json` | A ordem dos SMS e das chamadas de entrada no emulador |

Tudo leva o prefixo **`LMFIC`**, que nunca aparece em dado real. Para pôr no emulador: `pwsh tools/dados/ficticios.ps1 tudo <perfil>` ([tools/dados/](../../tools/dados/LEIA-ME.md)).
