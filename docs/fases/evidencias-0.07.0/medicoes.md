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

