# Livre Movimento 0.02.0 · A2 · Regras de contribuição

03/12/2026 · Relatório da entrega. Plano: [plano-0.02.0-A2-contribuicao.md](plano-0.02.0-A2-contribuicao.md).

## Em uma frase

O projeto agora diz por escrito como contribuir, como se comportar e quem decide o quê, e todo commit precisa vir assinado: sem a assinatura, o git recusa o commit e recusa o merge.

## O que foi feito

- **[CONTRIBUTING.md](../../CONTRIBUTING.md):** o que nunca entra (áudio, contato e conversa reais, chave, modelo pronto), como abrir issue, como propor mudança, como assinar os commits, a cessão de direitos, como preparar a máquina e os comandos da verificação.
- **[CODE_OF_CONDUCT.md](../../CODE_OF_CONDUCT.md):** o Contributor Covenant 2.1, texto oficial em português, baixado com o seu ok. Só a linha do contato mudou: ficou "a definir", como você pediu. A licença dele (CC-BY-4.0) foi para `LICENSES/`.
- **Assinatura de origem (DCO):** o texto oficial em [DCO.txt](../../DCO.txt) e um conferidor (`tools/ganchos/dco.py`) que roda em três lugares:
  - no **commit**: sem a linha `Signed-off-by` com o nome e e-mail do autor, o commit é recusado;
  - no **merge**: se algum commit do branch que está entrando não for assinado, o merge é recusado;
  - no **PR**: um workflow em `.github/workflows/dco.yml` roda o mesmo conferidor quando o repositório estiver num serviço. Hoje ele não roda em lugar nenhum.
- **Modelos de issue** (erro, ideia, ensaio) e **de PR** em `.github/`, todos com itens de privacidade. O de ensaio pede o perfil de quem participou, nunca quem a pessoa é. O de PR pergunta se a mudança mexe em comportamento, dados, escopo ou regras de confirmação.
- **[GOVERNANCE.md](../../GOVERNANCE.md):** você decide comportamento, dados, escopo, regras de confirmação, licença e o que sai do computador. A tabela de quem revisa o quê diz que hoje o revisor é o auditor-chefe e que todo merge passa pela sua aprovação.
- **[CLA.md](../../CLA.md):** rascunho do acordo de cessão de direitos, que a licença dupla exige (Q-19). Está marcado como rascunho sem valor jurídico, para revisão por advogado.
- **Seu nome nos commits:** a partir do commit do código de conduta, os commits saem como João Pedro Nora Bueno, configurado só neste repositório.
- **Correção de um defeito da A1:** `tools/instalar-ganchos.ps1` falhava em pasta com acento (como `C:\Users\João`) e mesmo assim dizia "Ganchos ligados". Agora funciona e avisa quando dá errado.
- O mapa da [organização](../metodo/organizacao.md), o [LEIA-ME da raiz](../../LEIA-ME.md), o [LEIA-ME de tools](../../tools/LEIA-ME.md) e o CLAUDE.md (commit sempre com `-s`, verificação nova, os arquivos novos, o JDK 21) foram atualizados.

## Pronto quando: passou?

| Critério do catálogo | Como foi medido | Resultado |
| --- | --- | --- |
| Um PR de teste sem Signed-off-by é bloqueado | No repositório de verdade: o branch `teste/dco-sem-assinatura` tentando entrar no branch da fase, que já tem os ganchos | **Passou.** O commit sem assinatura foi recusado. Forçado com `--no-verify`, o conferidor do PR saiu com erro (código 1) e o `git merge --no-ff` foi recusado. O branch da fase não mudou e o branch de teste foi apagado |
| Um PR de teste assinado passa | Numa cópia temporária do repositório, fora do projeto, com os ganchos ligados: o branch `teste/dco-assinado` com `git commit -s` | **Passou.** O commit entrou com `Signed-off-by`, o conferidor saiu com 0 e o merge entrou. A cópia foi apagada depois |

## Verificação

- `tools/verificar.ps1`: ainda não existe (nasce na A3).
- `python acompanhamento/conferir.py`: Tudo certo.
- `python -m reuse lint`: passa, com 55 de 55 arquivos com licença.
- Barreira em modo `tudo`: nenhum áudio, contato real ou chave no git.
- Testes: 25 de 25 passam (15 da barreira e 10 do DCO).
- `dco.py faixa main..HEAD`: todos os commits desta versão estão assinados (o conferidor conta cada um; nenhum sem assinatura).
- Links de todos os `.md`: nenhum quebrado. Só os dois do modelo de relatório, que são exemplos de propósito.
- Evidências em [evidencias-0.02.0/](evidencias-0.02.0/):
  - [pr-sem-assinatura-bloqueado.txt](evidencias-0.02.0/pr-sem-assinatura-bloqueado.txt)
  - [pr-assinado-passa.txt](evidencias-0.02.0/pr-assinado-passa.txt)
  - [testes-ganchos.txt](evidencias-0.02.0/testes-ganchos.txt)
  - [verificacao.txt](evidencias-0.02.0/verificacao.txt)

## Auditoria da entrega anterior

A 0.01.0 estava em ordem: a verificação passou, o que o diário dizia existia, e o "pronto quando" tinha sido medido de verdade. Durante a A2 apareceu o defeito do `instalar-ganchos.ps1` em pasta com acento, que já foi corrigido.

## O que deu errado no caminho (já corrigido)

- **O primeiro teste do "pronto quando" saiu do `main`.** O `main` ainda não tem os ganchos novos, então o commit e o merge sem assinatura entraram nele. Eu voltei o `main` para onde estava (`8abc50f`, o fechamento da 0.01.0) e refiz o teste a partir do branch da fase. O `main` está igual ao que era antes da sessão. A lição ficou no plano: a proteção só vale depois que os ganchos estiverem no `main` e ligados na cópia.
- **A sessão voltou atrás uma vez (rewind)** e deixou o branch pela metade. Conferi os commits da etapa 1, refiz os arquivos a partir deles e rodei os testes de novo antes de seguir.

## Limitações e o que ficou pendente

- **Sem serviço de PR, o "PR" é um branch.** O workflow do DCO está pronto, mas só roda quando você decidir onde publicar. A **A3** fixa a versão da action pelo código e junta isso ao CI.
- **O merge precisa ser `--no-ff`.** No avanço rápido o git não chama o gancho. O CLAUDE.md já manda sempre `--no-ff`.
- **`--no-verify` pula os ganchos.** O conferidor do PR e a verificação (`dco.py faixa`) pegam o que escapar.
- **Commits antigos:** os da A1 e o fechamento da 0.01.0 (`8abc50f`) não têm assinatura. Não se reescreve o histórico. Os 12 primeiros commits da A2 saíram com o apelido `xuaonora`, e do código de conduta em diante saem com o seu nome. Todos estão assinados.
- **O CLA é só rascunho.** Precisa de advogado, das regras de repartição da receita e do jeito de aceitar antes de o repositório abrir. A **U3** cuida da parte legal do lançamento.
- **O contato de denúncias está "a definir"** no código de conduta. A falha de segurança também aponta para esse contato.
- **JDK 21:** a máquina já tem um JDK 21 (Eclipse Adoptium), mas o `java` do caminho ainda é o Java 8. Anotado no CLAUDE.md, para a subfase que for usar o Gradle.

## Decisões que precisam do dono

- Aprovar o merge desta versão no `main` e a tag `v0.02.0`.
- Mais tarde, sem travar a próxima subfase: o canal de contato da Buritelo e onde publicar o repositório.

## Próxima subfase

0.03.0 · A3 · Integração contínua e qualidade. O prompt vai no chat no fechamento e fica copiado em [docs/metodo/proxima-sessao.md](../metodo/proxima-sessao.md).
