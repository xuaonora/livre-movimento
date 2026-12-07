# O que o emulador não reproduz

Nota da B2 (0.07.0). Os [emuladores de referência](../../tools/emuladores/LEIA-ME.md) servem para testar o **comportamento** da assistente: se ela entende o pedido, se pergunta antes de errar, se o recado sai uma única vez para a pessoa certa. **Tempo, microfone e bateria só valem num aparelho real** (Documento de Projeto, seções 15 e 19). O primeiro aparelho real é o Samsung Galaxy A71 ([Q-29](../decisoes/perguntas/Q-29.md)), na P1.

Regra prática: um teste que passa no emulador prova que a lógica está certa. Ele não prova que a assistente é rápida, que ouve bem ou que não gasta bateria. Esses números só entram num relatório se vierem de um aparelho real, e o relatório diz qual aparelho foi.

## O que o emulador não mostra

| O quê | Por que o emulador não serve | Onde se mede |
| --- | --- | --- |
| **Espera real (latência)** | O emulador roda no processador do computador, que é bem mais rápido que o de um celular barato, e divide esse processador com o resto do computador. O tempo até a primeira palavra transcrita e o tempo até concluir a ação saem diferentes, para mais ou para menos | Aparelho real (P1, bancada) |
| **Microfone** | O microfone do emulador é o do computador, ou um áudio gravado injetado. Não tem o microfone do celular, o eco da caixa de som do próprio aparelho, a distância da boca nem o aparelho no bolso ou na mesa | Aparelho real; no emulador, só com áudio gravado e para testar o comportamento |
| **Bateria** | A bateria do emulador é falsa: o número é o que se mandar (`adb emu power capacity`). Não existe consumo de verdade | Aparelho real, com a tela acesa, por hora |
| **Processador de celular** | Os 4 perfis têm 4 núcleos de computador (x86_64). Um aparelho barato de 4 GB tem também um processador mais fraco, de celular (ARM), e esquenta e diminui a velocidade quando trabalha muito. O emulador não esquenta | Aparelho real |
| **Memória de 16 GB nesta máquina** | Este computador tem 15,7 GB. No Windows, o emulador reserva de uma vez, na memória virtual (a RAM mais o arquivo de paginação), toda a memória do perfil. O perfil de 16 GB precisa de uns 18 GB livres nela, e aqui há uns 15 GB: ele não liga (veja os achados abaixo). Mesmo quando liga, o computador não consegue dar os 16 GB de verdade: o perfil mostra o que o app "vê" num aparelho de 16 GB, não a folga real. Por isso o script nunca liga dois perfis de 16 GB juntos | Aparelho real de 16 GB, ou um computador com mais memória |
| **Falta de memória** | Num celular de 4 GB, o Android fecha apps em segundo plano quando falta memória e comprime páginas (zRAM). O emulador faz parecido, mas a velocidade e o momento em que isso acontece não são os de um celular | Aparelho real de 4 GB |
| **Armazenamento** | O "disco" do emulador é um arquivo no SSD do computador. A velocidade e o desgaste não são os da memória do celular (que importam para os pesos mapeados, seção 15) | Aparelho real |
| **Apps do fabricante** | As imagens são do Google (AOSP e Play Store), não da Samsung. O Relógio, a Câmera, o Telefone e as Mensagens de cada marca são outros apps, com outras telas | Aparelho real de pelo menos duas marcas |
| **Rede do celular** | Não há chip nem operadora. SMS e ligações são simulados pelo console do emulador (B3) e a rede pode ser deixada lenta de propósito (B5), mas não é a rede de verdade | Aparelho real |
| **Sensores e toque** | Acelerômetro, proximidade e localização são simulados; o toque é o mouse. O tremor da mão de quem tem Parkinson não aparece | Aparelho real, com pessoas (etapa de testes com pessoas) |

## O que o emulador mostra bem

- O que a assistente faz e diz, passo a passo, com a [agenda fictícia](../decisoes/ADR-0024-politica-de-dados.md) (B3).
- A diferença de comportamento entre o Android 10 e o Android 16 ([ADR-0025](../decisoes/ADR-0025-versao-minima-android.md)).
- Se a assistente funciona sem os serviços do Google (o perfil de Android 10 não tem nada do Google).
- Se algo quebra só com 4 GB de memória (por exemplo, um modelo que não cabe).
- Repetir o mesmo teste do mesmo ponto de partida, quantas vezes for preciso: o snapshot "aparelho-novo" volta em segundos.

## Achados desta máquina (04/12/2026)

- **O Android 10 trava sem janela.** Com o emulador 37.3, a imagem do Android 10 trava ou fecha uns 15 segundos depois de ligar se o emulador rodar sem janela (`-no-window`). Com a janela, ainda que escondida (`-qt-hide-window`), liga em uns 20 segundos. Por isso o script sempre liga com a janela escondida, e só a mostra com `-Janela`.
- **O Android 10 vai sem o Wi-Fi virtual.** Com o Wi-Fi do emulador, o Android 10 também trava ao ligar pelo snapshot: a tela aparece parada e o `adb` fica "offline". Sem ele (`-feature -Wifi`, nas `opcoes` dos dois perfis de Android 10 em `perfis.toml`), liga pelo snapshot em uns 6 segundos. A internet continua pelos dados móveis simulados. O Android 16 tem Wi-Fi normalmente.
- **A língua nas imagens com Play Store.** A opção do emulador que troca a língua (`-change-locale`) só funciona nas imagens sem a Play Store. No Android 16, o script grava a língua nos ajustes do sistema e reinicia o aparelho uma vez antes de salvar o snapshot.
- **O snapshot leva o tamanho da memória.** O snapshot "aparelho-novo" de um perfil de 4 GB ocupa uns 5 GB no disco; o de 16 GB ocupa mais. Os emuladores ficam fora do projeto, em `B:\ferramentas\avd`.
- **Os perfis de 16 GB não ligam nesta máquina.** O emulador reserva a memória toda de uma vez na memória virtual do Windows (RAM + arquivo de paginação, aqui 16 GB + 16 GB, quase metade já ocupada pelos programas abertos). Se não couber, ele fecha calado logo ao ligar. Agora o script confere antes e diz quanto precisa e quanto há; o `criar todos` pula só o perfil que não cabe. Decisão do dono (04/12/2026): fica como limitação. Para ligar os perfis de 16 GB, há dois caminhos: fechar programas até sobrarem uns 18 GB livres, ou aumentar o arquivo de paginação do Windows (Configurações > Sistema > Sobre > Configurações avançadas do sistema > Desempenho > Avançado > Memória virtual) para 32 GB, o que pede reiniciar o computador e ocupa mais 16 GB no disco C:.
- **Com o PowerShell lendo a saída por um "pipe".** O servidor do `adb` e o emulador herdam a saída do terminal. Se a saída do script for passada a outro comando (`| Tee-Object`, por exemplo), esse comando pode esperar até o `adb` fechar. Num terminal comum não acontece; para guardar a saída, grave direto num arquivo.
- **A versão do emulador muda o snapshot.** Um snapshot salvo numa versão do emulador pode não abrir em outra. Se o emulador for atualizado, rode `pwsh tools/emuladores/emuladores.ps1 criar todos -Recriar`.
