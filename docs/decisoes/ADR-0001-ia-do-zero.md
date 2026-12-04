# ADR-0001 · Toda a IA é do projeto, feita do zero

| Campo | Valor |
| --- | --- |
| Situação | aceito |
| Data | 2026-12-03 |
| Dono | João Pedro Nora Bueno, o autor |
| Perguntas | [Q-16](perguntas/Q-16.md), [Q-18](perguntas/Q-18.md) |
| Aprovação | 2026-12-03, pelo autor no chat da sessão da A4 (diário da 0.04.0) |

No Documento de Projeto (seção 22), é a **ADR01**, "aceita pelo autor". Este registro a confirma com as respostas do questionário.

## Contexto

O autor quer que o projeto domine o próprio conhecimento e tenha uma base sólida, sem depender de modelos que outros treinaram e que ninguém aqui consegue explicar. A assistente decide coisas sérias (para quem vai um recado, se uma ação segue ou espera o "sim"), e quem decide precisa ser algo que o projeto construiu, entende e pode corrigir. Ao mesmo tempo, refazer tudo, até o compilador ou a biblioteca de áudio, não faz sentido: o que importa é o que aprende e o que decide.

## Decisão

- **Os oito modelos do produto (M1 a M8) são do projeto:** arquitetura, treino e pesos feitos aqui, do zero.
- **Nenhum peso pronto entra no produto.** Nem como ponto de partida (ajuste fino de um modelo de terceiros também não vale).
- **Biblioteca só como ferramenta** (Q-18): pode usar o que **não aprende nem decide** (por exemplo, leitura de áudio, álgebra, compilação, testes). Os casos cinzentos viram um ADR próprio, decidido pelo autor.
- **Runtime** (Q-16): o projeto começa rodando os modelos com o ExecuTorch, que só executa contas, e depois troca por um runtime próprio em Rust, inspirado nele e portável.

## Consequências

- O desenvolvimento demora mais, e cada modelo precisa de dados, treino e avaliação próprios (o risco R-13 do Documento de Projeto).
- Fica proibido: baixar pesos prontos para o produto, usar API de IA de terceiros para entender ou decidir, e destilar um modelo de terceiros.
- Modelos de terceiros só podem aparecer como **comparação** em bancada, fora do produto e marcados como tal.
- Como se confere: cada modelo tem a sua ficha (model card) com a origem dos dados e do treino, e uma biblioteca nova passa pela regra da Q-18 antes de entrar. Quando isso existir, um conferidor no CI barra arquivos de pesos que não saíram do treino do projeto.
