# Governança do Livre Movimento

Quem decide o quê, e como uma mudança entra no projeto.

## Papéis

| Papel | Quem é hoje | O que faz |
| --- | --- | --- |
| **Autor** | O fundador do projeto, pela Buritelo (Botucatu/SP) | Decide comportamento, dados e escopo. Aprova todo merge no `main` e toda versão |
| **Revisor** | Por enquanto, o agente auditor-chefe (veja o [CLAUDE.md](CLAUDE.md)) | Confere cada mudança antes de ela chegar ao autor: verificação, critério de pronto, privacidade e licença |
| **Contribuidor** | Qualquer pessoa que siga as [regras de contribuição](CONTRIBUTING.md) | Abre issues e propõe mudanças por PR, com commits assinados (DCO) e o [acordo de cessão](CLA.md) aceito |

Quando o projeto tiver mais gente, o autor pode nomear revisores humanos por área. Os nomes e as áreas entram nesta tabela.

## O que só o autor decide

Nenhuma destas mudanças entra sem a aprovação do autor, antes do trabalho começar:

1. **Comportamento da assistente:** o que ela faz, fala, pergunta ou deixa de fazer.
2. **Dados:** o que ela guarda, lê, aprende ou manda, e para onde.
3. **Escopo:** o que o projeto faz ou deixa de fazer, e o roteiro das versões.
4. **Regras de confirmação:** nenhuma mensagem nova sai sem o "sim" da pessoa, e ligar sempre confirma. O modelo pode pedir mais confirmação, nunca menos. Mudar essas regras pede **duas aprovações** e testes novos.
5. **Licença e direitos:** a licença dupla, o acordo de cessão e os contratos da licença comercial.
6. **O que sai do computador:** publicar o repositório, fazer push, criar conta em serviço, baixar base de dados de voz.

Se uma mudança esbarrar numa limitação que obriga a mudar o comportamento esperado, ela volta ao autor antes de seguir.

Cada decisão dessas fica registrada em [docs/decisoes/](docs/decisoes/LEIA-ME.md): um ADR, com o dono, a situação e as perguntas do questionário em que se apoia. Ele nasce `proposto` e só vale `aceito`, com a aprovação do autor. As limitações de cada portão do roteiro voltam ao autor pelo [rito do portão](docs/metodo/rito-do-portao.md).

## Quem revisa o quê

| Tipo de mudança | Revisão | Aprovação |
| --- | --- | --- |
| Texto, documentação, correção pequena | Revisor | Autor, antes do merge |
| Código do app, do runtime ou do treino | Revisor, com a verificação completa passando | Autor, antes do merge |
| Dados de teste (sempre fictícios) | Revisor confere que não há dado real | Autor, antes do merge |
| Comportamento, dados ou escopo | Revisor | Autor, **antes do trabalho começar** e de novo antes do merge |
| Regras de confirmação | Revisor e mais uma pessoa | Duas aprovações, com testes novos |
| Segurança e privacidade (falha encontrada) | Tratada em particular, pelo contato do [código de conduta](CODE_OF_CONDUCT.md) | Autor |

## Como uma mudança entra

1. Uma issue ou uma subfase do roteiro diz o que fazer.
2. O trabalho é feito num branch, com commits pequenos e assinados.
3. O revisor roda a verificação, mede o critério de pronto e confere privacidade e licença.
4. O autor aprova.
5. O merge no `main` é feito com `git merge --no-ff` (o gancho confere a assinatura de cada commit que entra) e a versão ganha uma tag.

O repositório público fica em https://github.com/xuaonora/livre-movimento. Só o `main` e as tags de versão sobem, e só com a aprovação do autor; os branches de fase ficam no computador.

## Conduta

Todo mundo segue o [código de conduta](CODE_OF_CONDUCT.md). Quem o aplica é o autor.

## Mudar esta governança

Este arquivo só muda com a aprovação do autor, registrada no histórico do projeto.
