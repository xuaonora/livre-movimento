# Medições da B2 nesta máquina

Saídas do script `do-zero` (apagar todos, criar todos, listar, provar) em cada tentativa. O caminho do usuário foi trocado por `%USERPROFILE%`.

## 07/12/2026, 12:58 · 3ª tentativa (o computador travou durante o provar)

```text

### Desligar e apagar os 4 perfis: emuladores.ps1 apagar todos (07/12 12:58:45)

   lm-android10-4gb apagado
Emuladores na pasta agora: []
Memória virtual livre: 16,9 GB

### Criar do zero: emuladores.ps1 criar todos (07/12 12:58:47)

== lm-android10-16gb
   pulado: o lm-android10-16gb precisa de uns 18 GB livres na memória virtual do Windows (RAM + arquivo de paginação), e há 16.8 GB
== lm-android10-4gb
   ligando pela primeira vez (do zero, sem snapshot)
   ligou em 22 s
   em pt-BR, no fuso America/Sao_Paulo
   esperando o aparelho assentar
   pronto em 77 s, com o snapshot 'aparelho-novo'
== lm-android16-16gb
   pulado: o lm-android16-16gb precisa de uns 18 GB livres na memória virtual do Windows (RAM + arquivo de paginação), e há 16.8 GB
== lm-android16-4gb
   ligando pela primeira vez (do zero, sem snapshot)
   ligou em 99 s
   pondo o aparelho em pt-BR (reinicia uma vez)
   em pt-BR, no fuso America/Sao_Paulo
   esperando o aparelho assentar
   pronto em 283 s, com o snapshot 'aparelho-novo'

Faltou memória virtual para: lm-android10-16gb, lm-android16-16gb. Feche programas ou aumente o arquivo de paginação e rode de novo (veja docs/guias/limites-do-emulador.md).
código de saída 1; tempo total: 361 s

### Lista: emuladores.ps1 listar (07/12 13:04:48)

Emuladores de referência (em B:\ferramentas\avd)

Perfil              Android  Memória  Criado  Ligado  Snapshots
lm-android10-16gb   10       16 GB    não     não     
lm-android10-4gb    10       4 GB     sim     não     aparelho-novo
lm-android16-16gb   16       16 GB    não     não     
lm-android16-4gb    16       4 GB     sim     não     aparelho-novo

### Voltar ao limpo com um comando: emuladores.ps1 provar (07/12 13:04:49)

== lm-android10-16gb
   não deu para provar: não tem o snapshot 'aparelho-novo' (rode 'criar lm-android10-16gb')
== lm-android10-4gb
```

O computador travou às 13:04:56, logo depois desta última linha: o Windows registrou um desligamento inesperado sem tela azul (Kernel-Power 41, BugcheckCode 0). O dono reiniciou na mão às 13:18.



## 07/12/2026, 13:30 · Depois da troca do AEHD pelo WHPX, um perfil por vez

Com o vigia de memória ligado (desliga os emuladores se a RAM livre cair abaixo de 1 GB; depois, de 1,5 GB):

| Passo | Resultado |
| --- | --- |
| `criar lm-android16-4gb -Recriar` | pronto em 161 s (com o AEHD eram 283 s) |
| `criar lm-android10-4gb -Recriar` | pronto em 60 s |
| `provar lm-android10-4gb` | passou: subiu em 3 s, voltou ao limpo em 5 s (o passo que travou o computador às 13:04) |
| `provar lm-android16-4gb` | passou: subiu em 6 s, voltou ao limpo em 7 s |
| `criar lm-android10-16gb` (o dono autorizou tentar) | pronto em 65 s; a memória virtual livre caiu a 1,9 GB |
| `provar lm-android10-16gb` | **o vigia desligou o emulador**: ao voltar ao snapshot, a RAM livre do computador caiu a 0,1 GB |

## 07/12/2026, 13:38 · 4ª tentativa do zero (os 4 perfis)

O Android 10 de 16 GB foi criado em 68 s, mas o Android 16 de 16 GB esgotou a RAM ao reiniciar para trocar a língua (o vigia o desligou com 1,5 GB livres), e o `criar todos` parou ali, sem criar o Android 16 de 4 GB. Por isso o script passou a exigir um computador com a memória do perfil mais 4 GB de RAM.

## 07/12/2026, 13:49 · Medição final do zero (vale esta)

```text

### Desligar e apagar os 4 perfis: emuladores.ps1 apagar todos (07/12 13:48:58)

   lm-android10-16gb apagado
   lm-android10-4gb apagado
   lm-android16-16gb apagado
Emuladores na pasta agora: []
Memória virtual livre: 19,8 GB

### Criar do zero: emuladores.ps1 criar todos (07/12 13:49:02)

== lm-android10-16gb
   pulado: o lm-android10-16gb precisa de um computador com pelo menos 20 GB de RAM, e este tem 15.7 GB (com menos, o computador pode travar)
== lm-android10-4gb
   ligando pela primeira vez (do zero, sem snapshot)
   ligou em 15 s
   em pt-BR, no fuso America/Sao_Paulo
   esperando o aparelho assentar
   pronto em 56 s, com o snapshot 'aparelho-novo'
== lm-android16-16gb
   pulado: o lm-android16-16gb precisa de um computador com pelo menos 20 GB de RAM, e este tem 15.7 GB (com menos, o computador pode travar)
== lm-android16-4gb
   ligando pela primeira vez (do zero, sem snapshot)
   ligou em 43 s
   pondo o aparelho em pt-BR (reinicia uma vez)
   em pt-BR, no fuso America/Sao_Paulo
   esperando o aparelho assentar
   pronto em 154 s, com o snapshot 'aparelho-novo'

Faltou memória para: lm-android10-16gb, lm-android16-16gb (o motivo de cada um está acima; veja docs/guias/limites-do-emulador.md).
código de saída 1; tempo total: 211 s

### Lista: emuladores.ps1 listar (07/12 13:52:32)

Emuladores de referência (em B:\ferramentas\avd)

Perfil              Android  Memória  Criado  Ligado  Snapshots
lm-android10-16gb   10       16 GB    não     não     
lm-android10-4gb    10       4 GB     sim     não     aparelho-novo
lm-android16-16gb   16       16 GB    não     não     
lm-android16-4gb    16       4 GB     sim     não     aparelho-novo

### Voltar ao limpo com um comando: emuladores.ps1 provar (07/12 13:52:33)

== lm-android10-16gb
   não deu para provar: não tem o snapshot 'aparelho-novo' (rode 'criar lm-android10-16gb')
== lm-android10-4gb
== lm-android16-16gb
   não deu para provar: não tem o snapshot 'aparelho-novo' (rode 'criar lm-android16-16gb')
== lm-android16-4gb

| Perfil | Android (API) | Memória vista | Língua e fuso | Subiu em | Voltou ao limpo em | Arquivo sumiu | Ajuste voltou | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lm-android10-16gb | — | — | — | — | — | — | — | não provado: não tem o snapshot 'aparelho-novo' (rode 'criar lm-android10-16gb') |
| lm-android10-4gb | 29 | 3.8 GB | sim | 3 s | 8 s | sim | sim | passou |
| lm-android16-16gb | — | — | — | — | — | — | — | não provado: não tem o snapshot 'aparelho-novo' (rode 'criar lm-android16-16gb') |
| lm-android16-4gb | 36 | 3.8 GB | sim | 6 s | 7 s | sim | sim | passou |

Resultado: 2 perfil(s) não passaram.
código de saída 1

### Espaço ocupado (07/12 13:53:05)

lm-android10-4gb.avd: 13,8 GB
lm-android16-4gb.avd: 9,1 GB

### Fim (07/12 13:53:05)

```

O vigia não precisou agir; a menor RAM livre do computador durante ela foi 3,5 GB (às 13:53:03).

## 07/12/2026, 14:09 · Repetição: ligar o Android 10 pelo snapshot 4 vezes seguidas

```text
tentativa 1 (14:09:30)
   lm-android10-4gb ligado em 3 s, no snapshot 'aparelho-novo' (emulator-5570)
  codigo=0
   lm-android10-4gb desligado
tentativa 2 (14:09:41)
   lm-android10-4gb ligado em 3 s, no snapshot 'aparelho-novo' (emulator-5570)
  codigo=0
   lm-android10-4gb desligado
tentativa 3 (14:09:52)
   lm-android10-4gb ligado em 3 s, no snapshot 'aparelho-novo' (emulator-5570)
  codigo=0
   lm-android10-4gb desligado
tentativa 4 (14:10:04)
   lm-android10-4gb ligado em 3 s, no snapshot 'aparelho-novo' (emulator-5570)
  codigo=0
   lm-android10-4gb desligado
codigo=fim
```

Às 13:53, logo depois da medição final, um `subir lm-android10-4gb` não ficou pronto em 300 s (o snapshot carregou em 1,4 s, mas o `adb` não conectou). Nas 4 tentativas seguidas acima, ligou em 3 s todas as vezes. Fica anotado na nota de limites como algo a observar.

## Capturas

[lm-android10-4gb.png](lm-android10-4gb.png) (Android 10, sem Google, em português, com "LTE": internet pelos dados móveis, sem o Wi-Fi virtual) e [lm-android16-4gb.png](lm-android16-4gb.png) (Android 16 com a Play Store, em português), cada um logo depois de ligar pelo snapshot `aparelho-novo`.
