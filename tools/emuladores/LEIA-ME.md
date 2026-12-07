# tools/emuladores · Os emuladores de referência (B2)

Os 4 emuladores em que o projeto testa o comportamento da assistente: Android 10 (a versão mínima, [ADR-0025](../../docs/decisoes/ADR-0025-versao-minima-android.md)) e Android 16 (a atual), cada um com 4 GB e com 16 GB de memória. O que o emulador não mostra (espera real, microfone, bateria) está na [nota de limites do emulador](../../docs/guias/limites-do-emulador.md).

| Arquivo | O que é | Como usar |
| --- | --- | --- |
| [perfis.toml](perfis.toml) | A **fonte única** dos perfis: a tela (a do Galaxy A71), os núcleos, o espaço, a língua e o fuso, e, para cada perfil, a imagem, a memória e a porta. As imagens do sistema (pacote e revisão) ficam no [versoes.toml](../ambiente/versoes.toml), em `[android.imagens]` | Só muda numa subfase, com o dono sabendo |
| [perfis.py](perfis.py) | Confere o `perfis.toml` (4 perfis, as duas versões do Android vezes 4 GB e 16 GB, nomes e portas) e grava os ajustes de cada perfil no `config.ini` do emulador | `python tools/emuladores/perfis.py` (ou `--json`, que o script usa) |
| [emuladores.ps1](emuladores.ps1) | Cria, liga, desliga e volta ao snapshot limpo cada perfil, e mede o "pronto quando" da B2 (`provar`) | Veja "Como usar", abaixo |
| `test_perfis.py`, `test_emuladores.py` | Os testes do `perfis.py` e do `emuladores.ps1` (este, com um Android SDK vazio: não liga nenhum emulador) | Rodam na verificação (parte `python`) |

| Perfil | Android | Imagem | Memória | Nome no adb |
| --- | --- | --- | --- | --- |
| `lm-android10-4gb` | 10 (API 29) | sem os serviços do Google (AOSP) | 4 GB | `emulator-5570` |
| `lm-android10-16gb` | 10 (API 29) | sem os serviços do Google (AOSP) | 16 GB | `emulator-5572` |
| `lm-android16-4gb` | 16 (API 36) | com a Play Store | 4 GB | `emulator-5574` |
| `lm-android16-16gb` | 16 (API 36) | com a Play Store | 16 GB | `emulator-5576` |

**Por que uma imagem sem e outra com o Google:** a do Android 10 não tem nada do Google e prova que a assistente não depende dele (o [ADR-0002](../../docs/decisoes/ADR-0002-local-primeiro.md), local primeiro); é também o pior caso de aparelho. A do Android 16 tem a Play Store, como os celulares de verdade, e a B4 instala os apps pela loja. As duas são x86_64, as que rodam rápido num computador comum.

## Como usar

Antes, em cada terminal: `. <pasta das ferramentas>/ambiente.ps1` (nesta máquina, `. B:\ferramentas\ambiente.ps1`). Ele liga o Android SDK e o `ANDROID_AVD_HOME`: os emuladores ficam em `<pasta das ferramentas>/avd`, fora do projeto.

| Para | Comando |
| --- | --- |
| Ver os perfis (criado? ligado? snapshots) | `pwsh tools/emuladores/emuladores.ps1 listar` |
| Criar do zero o que falta, já com o snapshot limpo `aparelho-novo` (em português, no fuso de Brasília) | `pwsh tools/emuladores/emuladores.ps1 criar todos` |
| Refazer um perfil | `pwsh tools/emuladores/emuladores.ps1 criar <perfil> -Recriar` |
| Ligar um perfil (no snapshot limpo, ou noutro) | `pwsh tools/emuladores/emuladores.ps1 subir <perfil> [snapshot]` |
| **Voltar ao aparelho limpo, com um comando** | `pwsh tools/emuladores/emuladores.ps1 limpar <perfil>` (ou `todos`) |
| Guardar o estado de agora num snapshot com nome | `pwsh tools/emuladores/emuladores.ps1 salvar <perfil> <nome>` |
| Desligar | `pwsh tools/emuladores/emuladores.ps1 parar <perfil>` (ou `todos`) |
| Apagar | `pwsh tools/emuladores/emuladores.ps1 apagar <perfil>` (ou `todos`) |
| Medir o "pronto quando" da B2 | `pwsh tools/emuladores/emuladores.ps1 provar` |

- A janela do emulador fica escondida; `-Janela` mostra a tela.
- O emulador nunca grava o estado ao desligar: o snapshot limpo só muda pelo `criar` ou pelo `salvar ... aparelho-novo -Forcar`.
- O snapshot `agenda-carregada` é criado pela B3: `pwsh tools/dados/ficticios.ps1 tudo <perfil>` volta ao aparelho novo, carrega a agenda e as conversas fictícias e salva ([tools/dados/](../dados/LEIA-ME.md)). Para ligar nele: `subir <perfil> agenda-carregada`.
- Cada perfil precisa de um computador com a memória dele mais 4 GB de RAM: os de 16 GB, de 20 GB ou mais. O script também confere a memória virtual livre antes de ligar e a RAM livre antes de voltar ao snapshot (que carrega a memória inteira de uma vez). Se não couber, ele pula ou recusa e diz o motivo, para o computador não travar. Veja a [nota de limites](../../docs/guias/limites-do-emulador.md).
