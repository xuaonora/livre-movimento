# docs/decisoes

O **registro de decisões** do Livre Movimento (A4): cada decisão tem registro, dono e ligação com o questionário.

| O que | Onde |
| --- | --- |
| Modelo de ADR | [modelo-adr.md](modelo-adr.md) |
| ADRs (decisões de arquitetura e de produto) | `ADR-NNNN-<tema>.md`, nesta pasta (lista abaixo) |
| Uma "issue" por pergunta do questionário, Q-01 a Q-37 | [perguntas/](perguntas/) (lista abaixo) |
| As respostas do dono, como ele escreveu | [../projeto/decisoes-do-autor-2026-11-30.md](../projeto/decisoes-do-autor-2026-11-30.md) |

**Por que as issues são arquivos, e não issues do GitHub** (decisão do dono, 03/12/2026): o repositório já é público, então qualquer pessoa lê; tudo continua pelo terminal, sem depender de login no GitHub; e o histórico de cada decisão fica no git, junto com o código. Cada registro leva o rótulo `decisão-do-autor`.

**Como propor uma decisão nova:** copie o [modelo](modelo-adr.md) com o próximo número livre (de `ADR-0024` em diante), situação `proposto`, e leve ao dono. Pergunta nova para o dono entra como `perguntas/Q-38.md` em diante. Rode `python tools/qualidade/decisoes.py`: ele confere os campos, as ligações entre perguntas, ADRs e subfases do catálogo, e se esta lista está completa.

## ADRs

A numeração segue a seção 22 do Documento de Projeto, que já lista as decisões ADR00 a ADR23: a ADR06 de lá é a `ADR-0006` daqui. Os números de 0000 a 0023 ficam reservados a elas e entram nesta pasta quando a subfase que mexe em cada uma chegar. ADR novo começa em `ADR-0024`.

| ADR | Decisão | Situação |
| --- | --- | --- |
| [ADR-0001](ADR-0001-ia-do-zero.md) | Toda a IA é do projeto, feita do zero | aceito |
| [ADR-0002](ADR-0002-local-primeiro.md) | Local primeiro: tudo no celular, internet só pelo portão externo | aceito |
| [ADR-0006](ADR-0006-confirmacao-antes-de-enviar.md) | Confirmação antes de enviar: nenhuma mensagem nova sai sem o "sim" | aceito |
| [ADR-0024](ADR-0024-politica-de-dados.md) | Política de dados de desenvolvimento: só dados fictícios, bases com ficha e licença conferida, voluntários só com protocolo | aceito |
| [ADR-0025](ADR-0025-versao-minima-android.md) | Versão mínima do app: Android 10 (API 29); o que só existe do Android 11 em diante é opcional | proposto |

## Perguntas

| Pergunta | Assunto | Situação |
| --- | --- | --- |
| [Q-01](perguntas/Q-01.md) | Execução híbrida (caminho direto do sistema + operador de tela) ou só operador de tela? | decidida |
| [Q-02](perguntas/Q-02.md) | Ligar para um contato único precisa de confirmação? | decidida |
| [Q-03](perguntas/Q-03.md) | O que funciona com o aparelho bloqueado e a tela acesa? | decidida |
| [Q-04](perguntas/Q-04.md) | Como retomar a escuta depois de pausada? | decidida |
| [Q-05](perguntas/Q-05.md) | O que fazer quando não está claro se ele falou com o celular? | decidida |
| [Q-06](perguntas/Q-06.md) | Quanto tempo o rascunho espera a confirmação, e o que acontece ao apagar a tela ou trocar de app? | decidida |
| [Q-07](perguntas/Q-07.md) | "Deixa pra lá" depois do envio: oferecer apagar ou não fazer nada? | decidida |
| [Q-08](perguntas/Q-08.md) | "Avisa que cheguei": oferecer o lugar sempre, nunca ou só se ele pedir? | decidida |
| [Q-09](perguntas/Q-09.md) | Quantos usos para um canal virar preferência? | decidida |
| [Q-10](perguntas/Q-10.md) | Quando esquecer uma rotina? (proposta: 60 dias) | decidida |
| [Q-11](perguntas/Q-11.md) | Usar localização para reconhecer lugares de confiança? | decidida |
| [Q-12](perguntas/Q-12.md) | Mensagem que exige trocar pronomes ("fala pra ela que ele não vem") | decidida |
| [Q-13](perguntas/Q-13.md) | Prazos de retenção por tipo de dado | decidida |
| [Q-14](perguntas/Q-14.md) | O que o familiar pode configurar, ver e apagar, e como a pessoa retoma o controle? | decidida |
| [Q-15](perguntas/Q-15.md) | Como coletar fala de idosos e de pessoas com Parkinson para treino, e com que consentimento? | em aberto |
| [Q-16](perguntas/Q-16.md) | Runtime de inferência: pronto ou próprio? | decidida |
| [Q-17](perguntas/Q-17.md) | Linguagens: Kotlin, C++ e Python? | decidida |
| [Q-18](perguntas/Q-18.md) | Que tipos de biblioteca cabem no compromisso "do zero"? | decidida |
| [Q-19](perguntas/Q-19.md) | Licença: Apache-2.0, GPL-3.0, AGPL-3.0 ou MPL-2.0? | decidida |
| [Q-20](perguntas/Q-20.md) | Distribuição: Google Play como ferramenta de acessibilidade, F-Droid ou ambos? | decidida |
| [Q-21](perguntas/Q-21.md) | Metas de tempo, RAM e bateria | decidida |
| [Q-22](perguntas/Q-22.md) | Escala da reserva de armazenamento (128→8, 256→16, 512→24 ou 32 GB?) | decidida |
| [Q-23](perguntas/Q-23.md) | Que resultado justifica iniciar o sistema operacional próprio? | decidida |
| [Q-24](perguntas/Q-24.md) | Desbloqueio por voz: abandonar ou adiar para o sistema próprio? | decidida |
| [Q-25](perguntas/Q-25.md) | Critério de "bom o suficiente" para a primeira versão | decidida |
| [Q-26](perguntas/Q-26.md) | O que fazer quando ele disser "socorro" ou pedir ajuda urgente? | decidida |
| [Q-27](perguntas/Q-27.md) | Mensagem chegando com a tela apagada: a assistente avisa? | decidida |
| [Q-28](perguntas/Q-28.md) | O que fazer quando a assistente não tem certeza de que a voz é do titular? | decidida |
| [Q-29](perguntas/Q-29.md) | Qual será o primeiro aparelho real? | decidida |
| [Q-30](perguntas/Q-30.md) | A assistente pode fechar o turno antes dos ~5 s quando a frase já está completa? | decidida |
| [Q-31](perguntas/Q-31.md) | O tradutor de tela próprio pode usar a árvore de acessibilidade do Android como entrada, além da captura de tela? | decidida |
| [Q-32](perguntas/Q-32.md) | A "reserva que vira RAM" pode ser feita como pesos mapeados do armazenamento no Android comum? | decidida |
| [Q-33](perguntas/Q-33.md) | A assistente deve pedir para ser o app de assistente padrão do Android? | decidida |
| [Q-34](perguntas/Q-34.md) | O que fazer com uma voz que parece do titular mas vem de gravação (TV, caixa de som) ou é sintética? | decidida |
| [Q-35](perguntas/Q-35.md) | A primeira versão atende só português do Brasil? | decidida |
| [Q-36](perguntas/Q-36.md) | A política de confirmação pode ser código de regras escritas, em vez de modelo treinado? | decidida |
| [Q-37](perguntas/Q-37.md) | Qual serviço externo usar para as pesquisas autorizadas: um só, configurável ou escolhido pela pessoa? | decidida |
