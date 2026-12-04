# tools/emuladores · Os emuladores de referência (B2)

Os 4 emuladores em que o projeto testa o comportamento da assistente: Android 10 (a versão mínima, [ADR-0025](../../docs/decisoes/ADR-0025-versao-minima-android.md)) e Android 16 (a atual), cada um com 4 GB e com 16 GB de memória. O que o emulador não mostra (espera real, microfone, bateria) vai para a nota de limites do emulador (etapa 5 da B2).

| Arquivo | O que é | Como usar |
| --- | --- | --- |
| [perfis.toml](perfis.toml) | A **fonte única** dos perfis: a tela (a do Galaxy A71), os núcleos, o espaço, a língua e o fuso, e, para cada perfil, a imagem, a memória e a porta. As imagens do sistema (pacote e revisão) ficam no [versoes.toml](../ambiente/versoes.toml), em `[android.imagens]` | Só muda numa subfase, com o dono sabendo |
| [perfis.py](perfis.py) | Confere o `perfis.toml` (4 perfis, as duas versões do Android vezes 4 GB e 16 GB, nomes e portas) e grava os ajustes de cada perfil no `config.ini` do emulador | `python tools/emuladores/perfis.py` (ou `--json`, que o script usa) |
| `test_perfis.py` | Os testes do `perfis.py` | Rodam na verificação (parte `python`) |

| Perfil | Android | Imagem | Memória | Nome no adb |
| --- | --- | --- | --- | --- |
| `lm-android10-4gb` | 10 (API 29) | sem os serviços do Google (AOSP) | 4 GB | `emulator-5570` |
| `lm-android10-16gb` | 10 (API 29) | sem os serviços do Google (AOSP) | 16 GB | `emulator-5572` |
| `lm-android16-4gb` | 16 (API 36) | com a Play Store | 4 GB | `emulator-5574` |
| `lm-android16-16gb` | 16 (API 36) | com a Play Store | 16 GB | `emulator-5576` |

**Por que uma imagem sem e outra com o Google:** a do Android 10 não tem nada do Google e prova que a assistente não depende dele (o [ADR-0002](../../docs/decisoes/ADR-0002-local-primeiro.md), local primeiro); é também o pior caso de aparelho. A do Android 16 tem a Play Store, como os celulares de verdade, e a B4 instala os apps pela loja. As duas são x86_64, as que rodam rápido num computador comum.
