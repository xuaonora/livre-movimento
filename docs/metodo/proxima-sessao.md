# Prompt da próxima sessão

Registro do último prompt entregue. **O prompt oficial é sempre o que a sessão escreveu no chat**; este arquivo é só uma cópia, para consulta. Gravado em 03/12/2026, ao fechar a 0.00.0 (método).

```text
Projeto Livre Movimento. Pasta B:\buritelo - livre movimento, branch main (ainda não existe: esta subfase cria o git).
Subfase desta sessão: 0.01.0 · A1 · Repositório e licença

Regra fixa: esta sessão faz SÓ esta subfase. Quando ela terminar, você para. Não comece a seguinte, nem um pedaço dela, mesmo que pareça pequeno.

Você é o auditor-chefe: o único agente do projeto. Não use subagentes.

Antes de tudo:
1. Leia o CLAUDE.md inteiro e siga o que ele diz. Se algo aqui parecer contradizer o CLAUDE.md, pergunte antes de agir.
2. Leia o acompanhamento/andamento.js, a sua subfase no acompanhamento/catalogo.js (procure "id": "A1") e o docs/metodo/ajustes-ao-checklist.md (parte da A1). Ainda não há relatório anterior: a entrega anterior é a 0.00.0, descrita no diário.
3. Como ainda não há git, a verificação é só: python acompanhamento/conferir.py
4. Audite a entrega anterior (a 0.00.0: o método e o acompanhamento) e registre no diário uma entrada do tipo "auditoria".
5. Me diga, em português simples e em poucas linhas: o estado atual, o resultado da verificação e da auditoria e o que você entendeu desta subfase. Traga as duas decisões que travam a A1 (repositório público e o que fica privado) com a sua recomendação.

Depois:
6. Crie o git, faça o primeiro commit só com o método (CLAUDE.md, acompanhamento/, docs/metodo/ e o .gitignore, deixando ou não a pasta originais/ fora do git, como eu decidir), abra o branch fase/0.01.0-a1 e escreva o plano em docs/fases/plano-0.01.0-A1-repositorio.md, pelo docs/metodo/modelo-plano.md. Me mostre um resumo curto: o que entra, o que fica de fora e as decisões que você vai tomar.
7. Espere o meu "pode ir" antes de escrever código.
8. Com o meu "pode ir", faça a subfase inteira direto na conversa, com commits pequenos, o "Andamento" do plano e o andamento.js sempre em dia.
9. Pergunte antes de qualquer decisão de peso grande (CLAUDE.md, seção 3, item 3).

Para fechar:
10. Revise tudo antes de me mostrar: verificação, o "pronto quando" medido de verdade, links e python acompanhamento/conferir.py.
11. Me entregue o relatório em português simples (docs/metodo/modelo-relatorio.md), com as evidências e o que ficou pendente.
12. Espere a minha aprovação para o merge e a tag. Nunca faça push.
13. Depois do merge, atualize o andamento.js (situação "feito", diário, versão atual e próxima), o CLAUDE.md e termine me dando o prompt da próxima sessão aqui na conversa, num bloco de código: copie o modelo A do docs/metodo/prompt-padrao-sessao.md, troque só os campos entre colchetes e grave também em docs/metodo/proxima-sessao.md. Eu mesmo colo o prompt numa conversa nova: não comece a próxima subfase nem abra outra sessão.
```
