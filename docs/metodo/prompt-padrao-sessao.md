# Livre Movimento · Prompt padrão de sessão

Regra do método: **cada subfase é uma sessão nova.** Uma sessão faz uma subfase só, do plano à entrega, e para. A seguinte começa noutra sessão, com o modelo A. Se a sessão for cortada no meio (limite de uso ou conversa longa), a mesma subfase continua numa sessão nova com o modelo B.

**Quem abre a próxima conversa é sempre o dono.** A sessão que fecha escreve o prompt **inteiro no chat**, num bloco de código, como a última coisa da resposta, e para. Nunca só aponta para um arquivo. O dono copia e cola numa conversa nova. O agente nunca abre, agenda ou passa a próxima sessão sozinho.

Os modelos abaixo não mudam. Quem fecha uma sessão copia o modelo certo, troca **só** os campos entre colchetes, **entrega no chat** e depois guarda uma cópia em [proxima-sessao.md](proxima-sessao.md), só como registro. Nada mais é reescrito.

---

## Modelo A · Começar uma subfase

```text
Projeto Livre Movimento. Pasta B:\buritelo - livre movimento, branch main.
Subfase desta sessão: [VERSÃO · ID · TÍTULO, por exemplo "0.02.0 · A2 · Regras de contribuição"]

Regra fixa: esta sessão faz SÓ esta subfase. Quando ela terminar, você para. Não comece a seguinte, nem um pedaço dela, mesmo que pareça pequeno.

Você é o auditor-chefe: o único agente do projeto. Não use subagentes.

Antes de tudo:
1. Leia o CLAUDE.md inteiro e siga o que ele diz. Se algo aqui parecer contradizer o CLAUDE.md, pergunte antes de agir.
2. Leia o acompanhamento/andamento.js, a sua subfase no acompanhamento/catalogo.js (procure "id": "[ID]") e o último relatório em docs/fases/.
3. Confira que o main está limpo (git status) e rode a verificação do CLAUDE.md, seção 9.
4. Audite a entrega anterior: a verificação passa, o que o diário diz que foi feito existe e o "pronto quando" dela foi medido. Registre no diário uma entrada do tipo "auditoria".
5. Me diga, em português simples e em poucas linhas: o estado atual, o resultado da verificação e da auditoria e o que você entendeu desta subfase.

Depois:
6. Escreva o plano em docs/fases/plano-[VERSÃO]-[ID]-<tema>.md, pelo docs/metodo/modelo-plano.md, num branch novo (fase/[VERSÃO]-[id]), e me mostre um resumo curto: o que entra, o que fica de fora e as decisões que você vai tomar.
7. Espere o meu "pode ir" antes de escrever código.
8. Com o meu "pode ir", faça a subfase inteira direto na conversa, com commits pequenos, o "Andamento" do plano e o andamento.js sempre em dia.
9. Pergunte antes de qualquer decisão de peso grande (CLAUDE.md, seção 3, item 3).

Para fechar:
10. Revise tudo antes de me mostrar: verificação, o "pronto quando" medido de verdade, links e python acompanhamento/conferir.py.
11. Me entregue o relatório em português simples (docs/metodo/modelo-relatorio.md), com as evidências e o que ficou pendente.
12. Espere a minha aprovação para o merge e a tag. Nunca faça push.
13. Depois do merge, atualize o andamento.js (situação "feito", diário, versão atual e próxima), o CLAUDE.md e termine me dando o prompt da próxima sessão aqui na conversa, num bloco de código: copie o modelo A do docs/metodo/prompt-padrao-sessao.md, troque só os campos entre colchetes e grave também em docs/metodo/proxima-sessao.md. Eu mesmo colo o prompt numa conversa nova: não comece a próxima subfase nem abra outra sessão.
```

---

## Modelo B · Continuar uma subfase que ficou no meio

```text
Projeto Livre Movimento. Pasta B:\buritelo - livre movimento, branch [NOME DO BRANCH].
Subfase em andamento: [VERSÃO · ID · TÍTULO] · plano em [docs/fases/plano-<versão>-<ID>-<tema>.md]

Regra fixa: esta sessão só termina a subfase em andamento. Não comece outra.

Você é o auditor-chefe: o único agente do projeto. Não use subagentes.

Antes de tudo:
1. Leia o CLAUDE.md inteiro e siga o que ele diz.
2. Leia o plano da subfase, principalmente a seção "Andamento": ela diz o que já foi feito e o próximo passo. Leia também as últimas entradas do diário no acompanhamento/andamento.js.
3. Rode git status. Se houver mudanças sem commit, faça um commit de segurança antes de seguir.
4. Rode a verificação do CLAUDE.md, seção 9.
5. Me diga, em poucas linhas: onde a subfase parou, o resultado da verificação e o que você vai fazer agora.

Depois siga do ponto em que parou, sem esperar a minha ordem, porque esta subfase já foi aprovada. As mesmas regras valem: sem subagentes, commits pequenos, "Andamento" e andamento.js em dia e pergunta antes de qualquer decisão de peso grande.

Para fechar, faça igual ao modelo A: revisão completa, relatório com as evidências, espere a minha aprovação para o merge e a tag, sem push. No fim, me dê o prompt da próxima sessão aqui na conversa, num bloco de código, pelo docs/metodo/prompt-padrao-sessao.md, trocando só os campos entre colchetes, e grave também em docs/metodo/proxima-sessao.md. Eu mesmo colo o prompt numa conversa nova: não abra outra sessão.
```

---

## Quando usar cada um

| Situação | Modelo |
| --- | --- |
| A subfase anterior terminou com merge e tag | A, com a próxima subfase do catálogo (o campo `proxima` do `andamento.js`) |
| A sessão foi cortada ou ficou longa no meio da subfase | B, com o branch e o plano da subfase |
| A subfase depende de algo do dono que ainda não veio (veja `decisoes_abertas`) | Nenhum. Pergunte ao dono se ele quer resolver a decisão ou pular para outra subfase pronta |
| O dono quer outra coisa (auditoria geral, ajuste, pergunta) | Nenhum. O dono escreve o pedido |

## Antes da 0.01.0

A A1 é a primeira subfase e ainda **não existe git**. Nela, os passos "git status" e "branch main" valem depois que a própria A1 criar o repositório: a sessão cria o git, faz o primeiro commit com o que já existe do método (CLAUDE.md, `acompanhamento/`, `docs/metodo/`) e só então abre o branch da fase.
