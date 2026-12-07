# tools/dados

Os **dados fictícios no emulador** (B3, 0.08.0): põem no aparelho a agenda inventada (as duas Anas e os outros), os SMS e as chamadas de entrada, e conferem que tudo chegou. Os dados ficam em [data/ficticios/](../../data/ficticios/LEIA-ME.md); aqui fica só o que os carrega.

| Arquivo | O que é |
| --- | --- |
| `ficticios.ps1` | O comando. `tudo <perfil>` faz tudo de uma vez |
| `ficticios.py` | A lógica: confere os arquivos, carrega pelo `adb` e lê o aparelho para conferir |
| `test_ficticios.py` | Os testes, que a verificação roda (`pwsh tools/verificar.ps1`) |

## Como usar

Antes, no terminal: `. B:\ferramentas\ambiente.ps1`. Ligue um emulador por vez.

```powershell
pwsh tools/dados/ficticios.ps1 tudo lm-android10-4gb
```

O `tudo` faz, nesta ordem:

1. confere os arquivos de `data/ficticios/`;
2. volta o perfil ao `aparelho-novo` (pelo `tools/emuladores/emuladores.ps1 limpar`);
3. carrega os 8 contatos pelo provedor de contatos do Android (`adb shell content insert`);
4. roda o roteiro: os SMS de entrada (`sms send`) e as chamadas perdidas (`gsm call` e `gsm cancel`), pelo console do emulador;
5. lê o aparelho e confere tudo, inclusive que as **duas Anas** são dois contatos diferentes, com números diferentes; se passar, salva o snapshot `agenda-carregada`.

Depois, para começar um teste com a agenda pronta: `pwsh tools/emuladores/emuladores.ps1 subir <perfil> agenda-carregada`.

Os outros comandos fazem um passo só: `arquivos`, `carregar <perfil>`, `mensagens <perfil>` e `conferir <perfil>`.

## A marca LMFIC

Todo dado fictício leva o prefixo **`LMFIC`**, que nunca aparece em dado real:

- no id de cada contato, conversa e remetente (`LMFIC-C01`);
- na nota de cada contato, no aparelho;
- no começo de cada mensagem.

O nome do contato fica sem o prefixo ("Ana"), porque é o que a assistente vai ouvir. Os números são do DDD 14 no bloco `9 0000-0xxx`. Foi escolhido para não ser de ninguém, mas não existe faixa oficial de números de teste no Brasil.

## Limites

- **Só SMS recebido.** Gravar um SMS "enviado" exige ser o app de SMS padrão do aparelho; as mensagens de saída ficam no arquivo e o comando as pula.
- **O grupo da família é do WhatsApp:** fica no arquivo até a B4 instalar o app.
- **SMS sem acento.** O console do emulador não garante acento (não foi testado); por segurança, os SMS vão sem acento e o conferidor recusa SMS com acento.
- **As chamadas são conferidas pelo `dumpsys telecom`.** O shell do `adb` não pode ler o registro de chamadas (pede `READ_CALL_LOG`). O histórico de chamadas da telefonia esconde o número: no Android 10 mostra os 2 últimos dígitos, e a conferência é por eles; no Android 16 esconde tudo, e a conferência só conta as chamadas perdidas.
- **Sem dois-pontos nos contatos.** O `content insert` do Android 16 recusa `:` no valor; o conferidor dos arquivos recusa também.
