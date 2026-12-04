# data/ficticios

Os **dados de teste inventados** pelo projeto: a agenda com as duas Anas, as conversas de teste, os históricos fictícios. Nada aqui é de uma pessoa real.

Regras (da [política de dados de desenvolvimento](../../docs/decisoes/ADR-0024-politica-de-dados.md), ADR-0024):

- Todo arquivo diz **"fictício"** (ou "fictícia") nas 5 primeiras linhas: num título, num comentário ou num campo `"aviso"` do JSON.
- Número de telefone e CPF só com "fictício" na mesma linha. Use números que não existem.
- Nomes e conversas são inventados; nunca copie um contato, uma conversa ou um histórico real, nem "trocando o nome".
- Só texto (`.md`, `.txt`, `.json`, `.jsonl`, `.csv`, `.tsv`, `.yaml`, `.toml`). Nada de áudio: voz de teste é gerada na hora, nunca guardada aqui.

A barreira de commit e o conferidor `python tools/qualidade/dados.py` recusam o que estiver fora disso.

Ainda vazia: os primeiros dados fictícios nascem na B3 (dados fictícios).
