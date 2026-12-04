# ADR-0002 · Local primeiro: tudo no celular, internet só pelo portão externo

| Campo | Valor |
| --- | --- |
| Situação | aceito |
| Data | 2026-12-03 |
| Dono | João Pedro Nora Bueno, o autor |
| Perguntas | [Q-37](perguntas/Q-37.md) |
| Aprovação | 2026-12-03, pelo autor no chat da sessão da A4 (diário da 0.04.0) |

No Documento de Projeto (seção 22), é a **ADR02**, "aceita pelo autor". Este registro a confirma com a resposta da Q-37.

## Contexto

A assistente ouve a voz do titular, conhece os contatos dele, lê os recados e guarda o que já fez. Voz é dado biométrico sensível (LGPD), e quem mais precisa da assistente nem sempre tem internet boa. Se entender um pedido dependesse da rede, a cena que guia o projeto ("avisa a Ana que eu chego às seis") falharia sem sinal e mandaria a vida da pessoa para um servidor de fora.

## Decisão

- **Fala, contatos, memória e decisões ficam no celular.** Entender o pedido, escolher o contato, montar o rascunho e decidir funcionam sem internet.
- **Só um ponto do app fala com a internet: o portão externo.** Ele só é usado para uma pesquisa pedida pela pessoa, **depois do "sim"** dela, e sem levar dado pessoal.
- **Pesquisa externa configurável** (Q-37): o padrão é sem conta (fontes abertas, inclusive a busca pelo navegador do celular). Serviço com conta ou pagamento (por exemplo, o Google) só se a pessoa quiser. **Nada de OpenAI como padrão.**
- Mandar uma mensagem pelo WhatsApp ou fazer uma ligação usa a rede do próprio app de mensagem ou do telefone. Isso é a ação pedida, não o portão externo.

## Consequências

- Os modelos precisam ser pequenos o bastante para rodar num celular de 4 GB, o que pesa no tamanho e no desenho de todos eles.
- Fica proibido: mandar áudio, transcrição, contatos ou memória para servidor; usar serviço de nuvem para entender a fala; analytics que enviem uso sem pedir. Métricas só por um benchmark opcional e anônimo, com o "sim" da pessoa (Q-36).
- Como se confere: o app só tem um módulo com acesso à rede (o portão externo), e os testes de aceitação rodam com o aparelho sem internet. O desenho do portão e os testes dele nascem nas subfases da arquitetura e da pesquisa.
