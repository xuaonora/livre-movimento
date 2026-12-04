# Livre Movimento

[![CI](https://github.com/xuaonora/livre-movimento/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/xuaonora/livre-movimento/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/xuaonora/livre-movimento/badge)](https://scorecard.dev/viewer/?uri=github.com/xuaonora/livre-movimento)

O Livre Movimento é uma assistente de voz que roda inteira no celular Android, para quem não consegue usar o aparelho pelas mãos ou pela tela: idosos com pouca familiaridade digital e pessoas com Parkinson, tremor ou perda de membros que ainda falam. A pessoa diz "avisa a Ana que eu chego às seis", confirma com as próprias palavras e o recado sai uma única vez, para a pessoa certa, sem tocar na tela, num celular de 4 GB e sem internet para entender o pedido. Toda a inteligência é feita pelo próprio projeto, do zero, e o código é aberto.

## Primeiro recorte

O que a assistente vai fazer primeiro:

- mandar mensagem pelo WhatsApp e por SMS;
- ligar;
- tirar foto pela câmera;
- pôr alarme e cronômetro;
- abrir os apps do aparelho.

Nenhuma mensagem nova sai sem o "sim" da pessoa, e ligar sempre confirma.

## Estado

Em construção, ainda sem código. Para ver onde o projeto está, abra [acompanhamento/checklist.html](acompanhamento/checklist.html) no navegador. O mapa da pasta está no [LEIA-ME.md](LEIA-ME.md).

### Verificação (integração contínua)

Nada entra no `main` sem passar pela verificação completa. Ela roda de dois jeitos, com o mesmo script:

- **no computador**, com `pwsh tools/verificar.ps1`, e sozinha a cada merge (o gancho do git recusa o merge se algo falhar);
- **no GitHub**, a cada PR e a cada envio para o `main` (as insígnias acima mostram o estado atual).

| Parte | O que confere | Estado |
| --- | --- | --- |
| Organização e acompanhamento | pasta arrumada e acompanhamento sem erro | ligada |
| Registro de decisões | toda pergunta do questionário tem registro, ligado às subfases e aos ADRs | ligada |
| Licenças (REUSE) | todo arquivo diz a licença | ligada |
| Barreira | nenhum áudio, contato real ou chave no git | ligada |
| Assinatura de origem (DCO) | todo commit assinado | ligada |
| Formatação dos textos | UTF-8, fim de linha LF, sem espaço sobrando | ligada |
| Workflows | toda action do GitHub com versão fixa | ligada |
| Python | lint e formatação (ruff) e todos os testes | ligada |
| App | lint do Android, formatação e testes de unidade | liga quando o app existir |
| App no emulador | testes instrumentados no Android 10 | liga quando o app existir |
| Runtime (Rust) | formatação, lint (clippy) e testes | liga quando o runtime existir |

Última versão entregue: veja o relatório mais recente em [docs/fases/](docs/fases/). Como contribuir: [CONTRIBUTING.md](CONTRIBUTING.md). As decisões do projeto (ADRs e as perguntas ao autor) ficam em [docs/decisoes/](docs/decisoes/LEIA-ME.md).

## Licença

Licença dupla: [GPL-3.0](LICENSE) (só a versão 3) para todos e uma [licença comercial](LICENSE-COMERCIAL.md) para quem comercializa. Um projeto da Buritelo, de Botucatu/SP.
