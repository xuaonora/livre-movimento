# Decisões do autor — questionário respondido (30/11/2026)

Fonte: `originais/word/Questionário de decisões (para responder).docx`, mais esclarecimentos em conversa no mesmo dia.
Toda pendência Q-01 a Q-37 está decidida, exceto Q-15 (fica em aberto, depende de financiamento).

| ID | Decisão |
|---|---|
| Q-01 | Execução híbrida: caminho direto do sistema (intents) quando existir; operador de tela no resto. |
| Q-02 | Ligar: sempre confirma ("Ligar para a Ana, sua filha?"); depois do sim, anuncia "Ligando para a Ana. Diga não para cancelar." e espera alguns segundos antes de discar. |
| Q-03 | Bloqueado com tela acesa: horas, data, cronômetro, foto pela câmera segura, alarme e "tem mensagem nova?" (nome de quem mandou só em casa ou no fone). Ler conteúdo e o resto pedem desbloqueio. |
| Q-04 | Retomar escuta: apagar e acender a tela, ou o widget grande "Ouvir" na tela inicial. |
| Q-05 | Só age com cerca de 95% de certeza. Com entendimento parcial, aproveita o que entendeu, confirma ("Era isso?") e, se não, pede para repetir. Nunca age sem certeza. |
| Q-06 | Rascunho não tem prazo: fica onde está; a assistente não mexe no app. Quando a pessoa volta à conversa/tarefa, pergunta: "Ainda tem um rascunho para a Ana. Quer enviar ou posso continuar?" |
| Q-07 | "Deixa pra lá" depois do envio: não apaga a mensagem enviada; cancela qualquer ação ainda engatilhada. |
| Q-08 | "Avisa que cheguei": por padrão pergunta "Quer dizer onde chegou?"; se a pessoa sempre responde igual, aprende e para de perguntar. |
| Q-09 | Canal preferido: depois de 2 ou 3 usos pergunta uma vez ("Com a Ana, uso sempre o WhatsApp?"); depois espaça as confirmações, dobrando o intervalo (ex.: a cada 10 usos, depois 20...). |
| Q-10 | Rotinas: para de sugerir após recusas seguidas, apaga após 60 dias sem acontecer, "esquece essa rotina" por voz; mais "essa semana não" (pausa sem esquecer). Novo: módulo de empatia para perdas ("essa pessoa morreu"): para a rotina e muda o tom para acolhimento. |
| Q-11 | Lugares de confiança por localização (GPS), com permissão. |
| Q-12 | Trocar pronomes: pergunta como ele quer ("Mando assim: Ele não vem? Ou quer dizer o nome?"). |
| Q-13 | Retenção: padrão de 45 dias; um gerenciador classifica cada tipo de dado e ajusta para mais ou menos. Dados antigos ficam compactados com um índice curto e são descompactados quando usados. |
| Q-14 | Familiar: controle gentil (configura voz, contatos, apelidos, preferências); toda mudança feita pelo familiar só vale depois que o titular aprova por voz, com resumo do que muda (ponto a ponto se ele quiser). |
| Q-15 | EM ABERTO: coleta de fala de idosos e de pessoas com Parkinson depende de financiamento; plano é buscar voluntários em clínicas e casas de repouso, e parcerias com universidades. |
| Q-16 | Runtime: começar com ExecuTorch; depois, runtime próprio inspirado nele, do projeto e portável para outros sistemas. |
| Q-17 | Linguagens: Kotlin + Rust + Python (Rust no lugar de C++). |
| Q-18 | Bibliotecas: regra curta (pode usar o que não aprende nem decide) mais a lista de casos cinzentos já decididos. |
| Q-19 | Licença dupla: GPL-3.0 para todos; licença comercial para quem comercializa, com parte da receita revertida ao projeto e repartida entre os responsáveis pelo desenvolvimento e pelo ecossistema. |
| Q-20 | Distribuição: sem loja de apps. O projeto é desenvolvedor da ferramenta (motor/sistema) para fabricantes e empresas incorporarem. Haverá um app de configuração, no início só para pessoas com acesso permitido (distribuição limitada a até 50 aparelhos, conforme regra de verificação de desenvolvedor). |
| Q-21 | Metas folgadas no início: até 3 s do fim da fala até agir, até 8 s do "pode" até "enviada", até 800 MB de RAM; apertar depois. |
| Q-22 | Reserva de armazenamento: 8, 16 e 32 GB (dobrando). |
| Q-23 | Sistema próprio: só quando uma função essencial provar que exige; depois, para alcançar aparelhos de 2–3 GB. |
| Q-24 | Desbloqueio por voz: abandonado nas versões não proprietárias; só num hardware/sistema próprio com identificação de voz de alta segurança. |
| Q-25 | Primeira versão só pronta com tudo aprovado: critério A (4 de 5 mensagens sozinho, nenhuma para pessoa errada), zero erro grave em todas as cenas e "sim" à pergunta "Você se sentiu seguro e confiaria nisso?". |
| Q-26 | Socorro: liga para o contato de emergência combinado na configuração (ou já salvo no aparelho) sem pedir "sim"; para se ele disser "não". A assistente explica por voz ao contato o que sabe. Preferência: o contato chama a ambulância. Se o contato pedir, a assistente abre o discador com 192, toca em ligar pelo operador de tela e fala na chamada (viva-voz) — a validar tecnicamente e juridicamente no emulador (ver ressalvas). |
| Q-27 | Mensagem com tela apagada: anuncia só o nome ("Mensagem da Ana"), em casa ou no fone, e acende a tela; a escuta começa porque a tela acendeu. |
| Q-28 | Sem certeza de que a voz é do titular: bloqueia e faz só o básico (horas, foto, cronômetro); o resto pede desbloqueio. |
| Q-29 | Primeiro aparelho real: Samsung Galaxy A71 (tem mais RAM que o alvo; o teste de 4 GB precisa de outro aparelho ou de limitar a memória). |
| Q-30 | Fim da fala: na v1 sempre espera a tolerância (~5 s); fechar antes só é medido em ensaio. |
| Q-31 | Tradutor de tela: modelo 100% do projeto que lê a árvore de acessibilidade e reconstrói a tela num formato de texto próprio, tipo terminal; só olha a imagem quando a tela exigir. |
| Q-32 | Reserva como pesos mapeados do armazenamento; swap só num sistema próprio. |
| Q-33 | Não pede para ser o assistente padrão na v1; SMS pelo app de mensagens, pela tela. |
| Q-34 | Desenvolver um detector que distingue voz humana natural de gravação/caixa de som/voz sintética; voz suspeita = tratada como outra pessoa. |
| Q-35 | Só português do Brasil na v1. |
| Q-36 | Política híbrida: regras escritas como trava; o modelo pode pedir MAIS confirmação, nunca menos. Exceção: pode dispensar confirmação de ações simples (ligar, alarme, abrir app) já confirmadas muitas vezes de forma igual. Mensagens SEMPRE pedem "sim". Benchmark opcional: quem quiser participa e envia métricas anônimas ao projeto (opt-in). |
| Q-37 | Pesquisa externa configurável: padrão sem conta (fontes abertas, inclusive busca pelo navegador do celular); com conta/pagamento (ex.: Google) só se o usuário quiser. Nada de OpenAI como padrão. |

## Ajustes aceitos em 01/12/2026

- Socorro (Q-26) funciona também com o aparelho bloqueado.
- Ligar (Q-02) sempre pede confirmação; a exceção da Q-36 não vale para ligações.
- Lanterna volta à lista do que funciona com o aparelho bloqueado (Q-03).
- Versão mínima do Android: Android 10 (Q-29). APIs mais novas, como a captura de tela pela acessibilidade (Android 11), ficam opcionais.
- Voz da assistente: nunca clona nem usa voz de pessoa real. Voz própria de IA, natural e o mais parecida possível com a humana, sem copiar ninguém.

## Ressalvas técnicas registradas

- Q-26: o Android não deixa apps discarem números de emergência sozinhos (ACTION_CALL); só ACTION_DIAL. Tocar em "ligar" pelo serviço de acessibilidade precisa ser validado, e apps não injetam áudio na chamada: a fala da assistente só chega pelo viva-voz. Há risco de chamada falsa; o acionamento depende do pedido explícito do contato seguro.
- Q-19: licença dupla exige que o projeto detenha os direitos do código (acordo de cessão/CLA dos contribuidores).
- Q-20: mesmo sem loja, a instalação em aparelhos certificados segue a regra de verificação de desenvolvedor (distribuição limitada até 50 aparelhos para testes).
