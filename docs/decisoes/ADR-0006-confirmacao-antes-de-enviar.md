# ADR-0006 · Confirmação antes de enviar: nenhuma mensagem nova sai sem o "sim"

| Campo | Valor |
| --- | --- |
| Situação | aceito |
| Data | 2026-12-03 |
| Dono | João Pedro Nora Bueno, o autor |
| Perguntas | [Q-02](perguntas/Q-02.md), [Q-26](perguntas/Q-26.md), [Q-36](perguntas/Q-36.md) |
| Aprovação | 2026-12-03, pelo autor no chat da sessão da A4 (diário da 0.04.0) |

No Documento de Projeto (seção 22), é a **ADR06**, "aceita pelo autor". O número segue o do documento, para a referência bater. Este registro a confirma com as respostas da Q-02, da Q-26 e da Q-36 e com os ajustes de 01/12/2026.

## Contexto

O erro mais grave da assistente é um recado que sai sem a pessoa querer, ou para a pessoa errada: depois de enviado, não volta. Um modelo treinado pode errar de jeitos difíceis de prever; uma regra escrita pode ser lida e testada linha a linha. Por isso essa parte precisa de garantia, não de probabilidade.

## Decisão

- **Toda mensagem nova pede o "sim" do titular, nas palavras dele.** Sem o "sim", o recado fica como rascunho.
- **Corrigir uma mensagem já enviada não pede** (decisão do autor): a correção sai pela edição, quando o app deixa, ou como um complemento.
- **Ligar sempre confirma** (Q-02 e ajuste de 01/12): "Ligar para a Ana, sua filha?". Depois do "sim", anuncia "Ligando para a Ana. Diga não para cancelar." e espera alguns segundos antes de discar.
- **Política híbrida** (Q-36): regras escritas em código são a trava. O modelo pode pedir **mais** confirmação, nunca menos. A exceção é dispensar a confirmação de uma ação simples (alarme, abrir app) já confirmada muitas vezes do mesmo jeito. **Essa exceção não vale para mensagens nem para ligações.**
- **Única ação que não espera o "sim": o socorro** (Q-26 e ajuste de 01/12). Liga para o contato de emergência sem pedir "sim", também com o aparelho bloqueado, e para se a pessoa disser "não".

## Consequências

- O caminho até o envio fica um passo mais longo, de propósito.
- **Mudar estas regras pede duas aprovações e testes novos** (CLAUDE.md, seção 8, e a governança do Documento de Projeto). Qualquer mudança vira um ADR novo que substitui este.
- Fica proibido: um modelo ou um ajuste aprendido que dispense o "sim" de uma mensagem ou de uma ligação.
- Como se confere: a política de confirmação é um módulo de regras escritas, com um teste para cada regra acima. Entre esses testes, um garante que nenhum caminho envia mensagem sem um "sim" registrado. A cena das duas Anas confere que, na dúvida, a assistente pergunta. Esses testes nascem com o código da política.
