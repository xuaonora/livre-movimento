# Ajustes do checklist pelas decisões do dono

03/12/2026 · O Checklist de execução (PDF de 25/11/2026) foi escrito **antes** das respostas do dono ao questionário (30/11) e dos ajustes de 01/12. Onde os dois discordam, **vale a decisão do dono** ([decisoes-do-autor-2026-11-30.md](../projeto/decisoes-do-autor-2026-11-30.md)). Esta lista diz onde isso muda uma subfase, para cada sessão não precisar descobrir sozinha. O `catalogo.js` guarda o texto original do PDF; este arquivo é a correção por cima dele.

Mudar este arquivo é mudar o roteiro: só com o dono, e com uma entrada no diário.

## Por causa do jeito de trabalhar (tudo pelo terminal, sem remoto ainda)

| Subfase | No PDF | Como fica |
| --- | --- | --- |
| A1 | Repositório público, branch protegida, sem push direto | O git começa **local**, em `B:\buritelo - livre movimento`. Publicado em 03/12/2026, por decisão do dono, em https://github.com/xuaonora/livre-movimento (0.02.1). Só o `main` e as tags de versão sobem; branch de fase nunca. A proteção da branch vira regra: só merge `--no-ff` de branch de fase aprovada pelo dono |
| A1 | Estrutura de pastas | As pastas do código (`app/`, `core/`, `feature/`, `ml/`, `runtime/`, `tools/`, `data/`) entram na raiz, seguindo a [organização](organizacao.md). A pasta `originais/` (Word e PDFs do dono) entra ou não no git aberto: decisão do dono |
| A2 | Revisão de PR por outra pessoa | Enquanto o projeto tiver só o dono, a "revisão" é a revisão do auditor-chefe mais a aprovação do dono antes do merge |
| A3 | CI no GitHub Actions, "10 PRs seguidos" | Primeiro um `tools/verificar.ps1` **local**, que roda o mesmo pipeline, mais um gancho de commit. O critério vira "10 merges seguidos com a verificação completa, e um teste quebrado de propósito barra o merge". As Actions entram quando houver remoto |
| A4 | Uma issue por pergunta, quadro do projeto | As "issues" são **arquivos** no repositório (decisão do dono, 03/12/2026, já com o projeto no GitHub): `docs/decisoes/perguntas/Q-01.md` a `Q-37.md`, com o rótulo `decisão-do-autor`, a resposta do dono e as subfases que dependem de cada uma. O repositório é público, tudo segue pelo terminal sem login no GitHub, e o histórico fica no git. Os ADRs ficam em `docs/decisoes/`, com o número da seção 22 do Documento de Projeto (a ADR06 de lá é a `ADR-0006`). O quadro é o `checklist.html` |

## Por causa das decisões Q-xx

| Subfase | No PDF | Decisão | Como fica |
| --- | --- | --- | --- |
| A1, A2, U3 | Licença a decidir, DCO | Q-19 | LICENSE **GPL-3.0** e um texto separado da licença comercial (parte da receita volta ao projeto). A licença dupla exige que o projeto tenha os direitos do código: além do DCO, um **acordo de cessão (CLA)** para todo contribuidor |
| A3, F5, H5 e o runtime | Jobs de C++ | Q-17, Q-16 | **Rust** no lugar de C++. O runtime começa com **ExecuTorch** e depois vira um runtime próprio em Rust, portável |
| F1, H1, L1 | Bibliotecas e bases de fala | Q-18 | Regra curta: pode usar o que **não aprende nem decide**. Nenhum peso pronto. Casos cinzentos viram ADR |
| B1 | Máquina limpa | — | Nesta máquina falta JDK 17+ (só há Java 8). O SDK está em `B:\Android\Sdk`. O Rust que existe é do Buritelo (`%LOCALAPPDATA%\PlexaValidades\dev`): não mexer; o projeto instala o seu |
| B2, P1 | Perfis de emulador e aparelhos | Q-29 e ajuste 01/12 | **Android 10 é o mínimo.** APIs mais novas (captura de tela pela acessibilidade, Android 11) ficam opcionais. Primeiro aparelho: **Samsung Galaxy A71** (tem mais de 4 GB: o teste de 4 GB precisa de outro aparelho ou de limitar a memória) |
| C3, U4 a U6 | Publicação na Play Store, Scanner | Q-20 | **Sem loja.** O projeto entrega o motor para fabricantes e empresas, e um app de configuração para pessoas com acesso permitido, até **50 aparelhos** (regra de verificação de desenvolvedor) |
| C3, M6 | Poderes do familiar | Q-14 | Controle gentil: o familiar configura voz, contatos, apelidos e preferências, mas **toda mudança só vale depois que o titular aprova por voz**, com o resumo do que muda |
| C3 | Assistente padrão | Q-33 | Não pede para ser a assistente padrão na v1. SMS pelo app de mensagens, pela tela |
| C4, J4 | Ligar | Q-02 e ajuste 01/12 | Ligar **sempre** confirma ("Ligar para a Ana, sua filha?"), anuncia e espera alguns segundos antes de discar. A exceção da Q-36 **não** vale para ligações |
| C4, J4 | Socorro | Q-26 e ajuste 01/12 | Liga para o contato de emergência sem pedir "sim" (para se a pessoa disser "não"), **também com o aparelho bloqueado**. Ressalva técnica: o Android só deixa `ACTION_DIAL` para números de emergência e não deixa injetar áudio na chamada; o 192 pelo operador de tela precisa ser validado no emulador e juridicamente |
| C5, M1, E2, E5 | Retenção | Q-13 | Padrão de **45 dias**; um gerenciador ajusta por tipo de dado; o que é antigo fica compactado com um índice curto |
| C6, I | Escuta e bloqueio | Q-03, Q-04, Q-27, Q-28 | Bloqueado com tela acesa: horas, data, cronômetro, foto pela câmera segura, alarme, **lanterna** (ajuste 01/12) e "tem mensagem nova?". Retomar a escuta: apagar e acender a tela ou o widget "Ouvir". Sem certeza da voz do titular: só o básico |
| D2, J2, I4 | Confiança para agir | Q-05 | Só age com cerca de **95% de certeza**; com entendimento parcial, confirma ("Era isso?") |
| D4, J5 | Rascunho e "deixa pra lá" | Q-06, Q-07 | Rascunho sem prazo, retomado com pergunta. "Deixa pra lá" depois do envio não apaga o enviado, só cancela o que ainda estava engatilhado |
| G4 | Fim de fala adaptativo | Q-30 | Na v1, **sempre espera ~5 s**. Fechar antes só é medido em ensaio |
| I3 | Voz reproduzida | Q-34 | Desenvolver um detector que separa voz humana natural de gravação, caixa de som ou voz sintética. Voz suspeita = outra pessoa |
| K1, K2 | Tradutor de tela | Q-31 | Modelo 100% do projeto que lê a árvore de acessibilidade e reescreve a tela num texto próprio, tipo terminal. Só olha a imagem quando a tela exigir |
| L | Voz da assistente | ajuste 01/12 | **Nunca clona nem usa voz de pessoa real.** Voz própria de IA, o mais natural possível |
| M3 | Canal preferido | Q-09 | Depois de 2 ou 3 usos, pergunta uma vez; depois espaça as confirmações, dobrando o intervalo |
| M4 | Rotinas | Q-10 | Para de sugerir depois de recusas seguidas, apaga após 60 dias, "esquece essa rotina" e "essa semana não". **Novo:** módulo de empatia para perdas ("essa pessoa morreu"): para a rotina e muda o tom |
| N5 | Provedor externo | Q-37 | Padrão **sem conta** (fontes abertas, inclusive o navegador do celular). Conta ou pagamento só se a pessoa quiser. **Nada de OpenAI como padrão** |
| O, P5 | Metas 2 s, 5 s, 600 MB | Q-21 | Metas **folgadas no início**: até **3 s** do fim da fala até agir, até **8 s** do "pode" até "enviada", até **800 MB** de RAM. Apertar depois, com o dono |
| O3 | Reserva de armazenamento | Q-22, Q-32 | Testar reservas de **8, 16 e 32 GB**, como pesos mapeados do armazenamento. Swap só num sistema próprio |
| J4 | Política de confirmação | Q-36 | Regras escritas como trava; o modelo pode pedir mais confirmação, nunca menos. Pode dispensar só ações simples (alarme, abrir app) já confirmadas muitas vezes igual. **Mensagens sempre pedem "sim".** Métricas anônimas só com opt-in |
| R, U5, U6 | Critério de aprovação | Q-25 | A 1.0 só sai com tudo aprovado: **4 de 5 mensagens sozinho e nenhuma para a pessoa errada**, zero erro grave em todas as cenas e "sim" à pergunta "Você se sentiu seguro e confiaria nisso?" |
| T | Sistema próprio | Q-23, Q-24 | Só quando uma função essencial provar que exige. Desbloqueio por voz só num hardware próprio com identificação de voz de alta segurança |
| Todas | Idioma | Q-35 | Só português do Brasil na v1 |

## Em aberto

- **Q-15 · Coleta de fala de idosos e de pessoas com Parkinson.** Depende de financiamento. Trava a parte de idosos e Parkinson em F1, G2, H1, H2, I2, J1 e R1. O resto dessas subfases pode andar com fala do time e bases abertas de licença compatível.

## Outros achados da leitura (03/12/2026)

- Em `originais/impressao/`, **os PDFs "1 - Documento de Projeto" e "3 - Checklist de execução" estão com os nomes trocados**: o conteúdo de um está no outro. As cópias de `ABNT/` e `PARA A GRAFICA/` não foram conferidas uma a uma.
- O PDF diz "435 tarefas"; separando as frases do texto, o catálogo tem 440. A diferença vem de tarefas com duas frases e não muda nada no roteiro.
