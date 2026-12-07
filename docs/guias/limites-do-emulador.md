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
| **Memória de 16 GB nesta máquina** | Este computador tem 15,7 GB. Um perfil de 16 GB precisa de um computador com mais memória que ele: aqui, o Android 16 de 16 GB esgotou a RAM ao ligar, e voltar ao snapshot carrega os 16 GB inteiros de uma vez (veja os achados abaixo). Por isso o script só liga um perfil num computador com a memória dele mais 4 GB (20 GB para os de 16 GB), nunca liga dois perfis de 16 GB juntos e recusa voltar ao snapshot sem RAM livre para isso | Aparelho real de 16 GB, ou um computador com 32 GB ou mais |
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
- **O AEHD travava o computador; agora é o WHPX.** O driver de aceleração do Google (AEHD 2.2) travou o computador de vez em 07/12/2026, ao ligar um emulador pelo snapshot (o Windows registrou um desligamento inesperado, sem tela azul). O Google está aposentando esse driver. Com a Plataforma do Hipervisor do Windows (WHPX), que o dono ligou no mesmo dia, os perfis de 4 GB criam, ligam pelo snapshot e voltam ao limpo sem travar, e mais rápido (o Android 16 de 4 GB foi criado em 161 s, contra 283 s com o AEHD). O passo 6 do guia de instalação usa o WHPX.
- **A língua nas imagens com Play Store.** A opção do emulador que troca a língua (`-change-locale`) só funciona nas imagens sem a Play Store. No Android 16, o script grava a língua nos ajustes do sistema e reinicia o aparelho uma vez antes de salvar o snapshot.
- **O snapshot leva o tamanho da memória.** O snapshot "aparelho-novo" de um perfil de 4 GB ocupa uns 5 GB no disco; o de 16 GB ocupa mais. Os emuladores ficam fora do projeto, em `B:\ferramentas\avd`.
- **Os perfis de 16 GB: criam, mas não voltam ao snapshot aqui.** No Windows, o emulador reserva a memória toda de uma vez na memória virtual (RAM + arquivo de paginação). Com o AEHD, sobravam uns 15 GB e o perfil de 16 GB, que precisa de uns 18, fechava calado ao ligar. Com o WHPX, sobram uns 19,5 GB e ele liga do zero. Mas, ao voltar ao snapshot, o emulador carrega os 16 GB inteiros na RAM: em 07/12/2026 a RAM livre do computador caiu a 0,1 GB, e o vigia desligou o emulador antes de travar tudo. Na medição final, o Android 10 de 16 GB ainda foi criado do zero, mas o Android 16 de 16 GB esgotou a RAM ao reiniciar para trocar a língua (o vigia o desligou com 1,5 GB livres). Agora o script confere antes: o computador precisa ter a memória do perfil mais 4 GB de RAM (20 GB para os de 16 GB); para ligar, a memória virtual livre; para voltar ao snapshot, a RAM livre (a memória do perfil mais 1 GB). Sem isso, ele pula ou recusa e diz o motivo. Decisão do dono (04/12/2026): os perfis de 16 GB ficam como limitação nesta máquina. Para usá-los de verdade, é preciso um computador com 32 GB ou mais.
- **Com o PowerShell lendo a saída por um "pipe".** O servidor do `adb` e o emulador herdam a saída do terminal. Se a saída do script for passada a outro comando (`| Tee-Object`, por exemplo), esse comando pode esperar até o `adb` fechar. Num terminal comum não acontece; para guardar a saída, grave direto num arquivo.
- **Uma vez, o `adb` não conectou depois do snapshot.** Às 13:53 de 07/12/2026, logo depois da medição final, o Android 10 carregou o snapshot em 1,4 s, mas o `adb` não conectou em 300 s; o script esperou, avisou e desligou o emulador. Em seguida, 4 tentativas seguidas ligaram em 3 s cada uma. Se acontecer, rode o mesmo comando de novo; se repetir, `adb kill-server` antes.
- **A cópia de tela pelo `adb` pode sair em branco** logo depois de ligar o Android 10 pelo snapshot. A captura pelo console do emulador funciona: `adb -s emulator-5570 emu screenrecord screenshot <arquivo.png>`.
- **A versão do emulador muda o snapshot.** Um snapshot salvo numa versão do emulador pode não abrir em outra. Se o emulador for atualizado, rode `pwsh tools/emuladores/emuladores.ps1 criar todos -Recriar`.
