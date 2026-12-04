# Rito do portão

03/12/2026 · Combinado na A4 (tarefa 5 do catálogo). Vale para toda subfase que fecha um portão.

Um **portão** é o resultado observável que encerra uma fase do roteiro. Ele só vale medido e anotado. As limitações encontradas **voltam ao dono antes da etapa seguinte** (Documento de Projeto, seção 23, e CLAUDE.md, seção 5). Este rito diz como.

## Os portões

| Portão | Versão | Subfase | Pronto quando (catálogo) |
| --- | --- | --- | --- |
| 0 | 0.23.0 | D5 · Registro do ensaio e portão 0 | 20 de 20 execuções concluídas e relatório aprovado pelo autor |
| 1 | 0.46.0 | I5 · Integração e portão 1 | o percurso da Ana por voz gravada passa no emulador, e "manda mensagem pra Ana" dito pela visita não dispara nada |
| 2 | 0.76.0 | K6 · Integração e portão 2 | as 10 cenas passam no emulador |
| 3 | 0.87.0 | P5 · Portão 3 | metas de tempo, RAM e bateria atingidas no aparelho de 4 GB |
| 4 | 0.94.0 | R6 · Portão 4 | as pessoas se sentem seguras e usariam no dia a dia, pelo critério da Q-25, com zero erro grave |
| Lançamento | 1.00.0 | U6 · Lançamento 1.0 | 1.0 publicada e instalada por um familiar seguindo só o guia |
| 5 | 1.05.0 | S5 · Portão 5 | o autor aprova a liberação das tarefas novas pelo critério da Q-25 |

## O rito, passo a passo

1. **Medir.** A sessão da subfase do portão mede o "pronto quando" de verdade e guarda as evidências em `docs/fases/evidencias-<versão>/`, como em qualquer subfase.
2. **Escrever o relatório de limitações**: `docs/fases/limitacoes-portao-<N>.md`, pelo modelo abaixo. É **curto** (cabe em uma página) e vai **junto** com o relatório normal da versão, não no lugar dele.
3. **Levar ao dono.** O relatório de limitações é mostrado ao dono na entrega, antes do pedido de merge. A versão fica `em revisão` até ele responder.
4. **O dono responde a cada limitação**: aceita como está, pede correção antes de seguir ou muda o comportamento esperado. A resposta vai para o diário (`andamento.js`) como uma entrada `decisão`.
5. **Mudança de comportamento, de dados ou de escopo vira ADR** em `docs/decisoes/` (princípio 7), com a aprovação do dono. Mudança nas regras de confirmação pede duas aprovações e testes novos (ADR-0006).
6. **Só então a próxima etapa começa.** Limitação que trava uma subfase futura entra em `decisoes_abertas` do `andamento.js`, com as subfases que ela trava.

Um portão que **não passa** não se força: a subfase fica `bloqueado`, com o motivo, e o relatório de limitações diz o que faltou e o que se propõe.

## Modelo do relatório de limitações

Copie para `docs/fases/limitacoes-portao-<N>.md` e preencha. Português simples, para o dono, que não é programador.

```markdown
# Portão <N> · <nome> · limitações para o autor

<data> · Versão <versão> (<subfase>). Relatório completo: [relatorio-<versão>.md](relatorio-<versão>.md).

## O portão passou?

<Sim ou não, em uma frase, com o número medido (ex.: "20 de 20 execuções") e onde está a evidência.>

## O que a assistente ainda não faz bem

| # | Limitação | Quem sente e quando | Gravidade | Proposta |
| --- | --- | --- | --- | --- |
| 1 | ... | ... | grave / média / leve | corrigir antes de seguir / aceitar / mudar o comportamento (ADR) |

## O que mudaria o comportamento esperado

<Só o que pede decisão do autor. Cada item vira um ADR proposto se ele concordar.>

## Respostas do autor

| # | Resposta | Data |
| --- | --- | --- |
| 1 | ... | ... |
```
