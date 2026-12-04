# Prompt da próxima sessão

Registro do último prompt entregue. **O prompt oficial é sempre o que a sessão escreveu no chat**; este arquivo é só uma cópia, para consulta. Gravado em 03/12/2026, ao fechar a 0.04.0 (A4 · Registro de decisões e rastreio).

```text
Projeto Livre Movimento. Pasta B:\buritelo - livre movimento, branch main.
Subfase desta sessão: 0.05.0 · E1 · Política de dados de desenvolvimento

Regra fixa: esta sessão faz SÓ esta subfase. Quando ela terminar, você para. Não comece a seguinte, nem um pedaço dela, mesmo que pareça pequeno.

Você é o auditor-chefe: o único agente do projeto. Não use subagentes.

Antes de tudo:
1. Leia o CLAUDE.md inteiro e siga o que ele diz. Se algo aqui parecer contradizer o CLAUDE.md, pergunte antes de agir.
2. Leia o acompanhamento/andamento.js, a sua subfase no acompanhamento/catalogo.js (procure "id": "E1") e o último relatório em docs/fases/.
3. Confira que o main está limpo (git status) e rode a verificação do CLAUDE.md, seção 9.
4. Audite a entrega anterior: a verificação passa, o que o diário diz que foi feito existe e o "pronto quando" dela foi medido. Registre no diário uma entrada do tipo "auditoria".
5. Me diga, em português simples e em poucas linhas: o estado atual, o resultado da verificação e da auditoria e o que você entendeu desta subfase.

Depois:
6. Escreva o plano em docs/fases/plano-0.05.0-E1-<tema>.md, pelo docs/metodo/modelo-plano.md, num branch novo (fase/0.05.0-e1), e me mostre um resumo curto: o que entra, o que fica de fora e as decisões que você vai tomar.
7. Espere o meu "pode ir" antes de escrever código.
8. Com o meu "pode ir", faça a subfase inteira direto na conversa, com commits pequenos, o "Andamento" do plano e o andamento.js sempre em dia.
9. Pergunte antes de qualquer decisão de peso grande (CLAUDE.md, seção 3, item 3).

Para fechar:
10. Revise tudo antes de me mostrar: verificação, o "pronto quando" medido de verdade, links e python acompanhamento/conferir.py.
11. Me entregue o relatório em português simples (docs/metodo/modelo-relatorio.md), com as evidências e o que ficou pendente.
12. Espere a minha aprovação para o merge e a tag. Nunca faça push.
13. Depois do merge, atualize o andamento.js (situação "feito", diário, versão atual e próxima), o CLAUDE.md e termine me dando o prompt da próxima sessão aqui na conversa, num bloco de código: copie o modelo A do docs/metodo/prompt-padrao-sessao.md, troque só os campos entre colchetes e grave também em docs/metodo/proxima-sessao.md. Eu mesmo colo o prompt numa conversa nova: não comece a próxima subfase nem abra outra sessão.
```
