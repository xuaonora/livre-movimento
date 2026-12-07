// SPDX-FileCopyrightText: 2026 Buritelo
// SPDX-License-Identifier: GPL-3.0-only
// Andamento do projeto Livre Movimento. É o ÚNICO arquivo de acompanhamento que as sessões editam.
// O checklist.html lê este arquivo e o catalogo.js e desenha tudo sozinho (abre direto do disco, sem servidor).
//
// Depois de editar, SEMPRE rode:   python acompanhamento/conferir.py
// O que vem depois de "window.ANDAMENTO =" tem de ser JSON puro: aspas duplas nas chaves, sem vírgula sobrando,
// sem comentário lá dentro.
//
// Regras (CLAUDE.md, seção 7):
// - "subfases": só entra a subfase que saiu de "a fazer". Situações: "em andamento", "em revisão"
//   (entregue, esperando a aprovação do dono), "feito" (aprovado, com merge e tag), "bloqueado" (diga o motivo).
//   Exemplo:
//   "A1": { "situacao": "em andamento", "versao": "0.01.0", "inicio": "2026-12-04",
//           "branch": "fase/0.01.0-a1", "plano": "docs/fases/plano-0.01.0-A1-repositorio.md", "tarefas": [1, 3] }
// - "tarefas": os números (1, 2, 3...) das tarefas do catálogo que já estão FEITAS E VERIFICADAS.
// - "diario": só acrescente no FIM. Nunca apague nem reescreva uma entrada antiga; para corrigir, escreva outra.
//   tipo: "entrega" | "andamento" | "auditoria" | "decisão" | "correção"
// - Escreva em português simples, como para o dono, que não é programador.

window.ANDAMENTO = {
 "atualizado": "2026-12-07",
 "versao_atual": "0.08.0",
 "proxima": {
  "subfase": "B4",
  "versao": "0.09.0",
  "prompt": "entregue no chat; cópia em docs/metodo/proxima-sessao.md"
 },
 "subfases": {
  "A1": {
   "situacao": "feito",
   "versao": "0.01.0",
   "inicio": "2026-12-03",
   "branch": "fase/0.01.0-a1",
   "plano": "docs/fases/plano-0.01.0-A1-repositorio.md",
   "tarefas": [
    1,
    2,
    3,
    4,
    5
   ],
   "relatorio": "docs/fases/relatorio-0.01.0.md",
   "fim": "2026-12-03",
   "tag": "v0.01.0"
  },
  "A2": {
   "situacao": "feito",
   "versao": "0.02.0",
   "inicio": "2026-12-03",
   "branch": "fase/0.02.0-a2",
   "plano": "docs/fases/plano-0.02.0-A2-contribuicao.md",
   "tarefas": [
    1,
    2,
    3,
    4,
    5
   ],
   "relatorio": "docs/fases/relatorio-0.02.0.md",
   "fim": "2026-12-03",
   "tag": "v0.02.0"
  },
  "A3": {
   "situacao": "feito",
   "versao": "0.03.0",
   "inicio": "2026-12-03",
   "branch": "fase/0.03.0-a3",
   "plano": "docs/fases/plano-0.03.0-A3-integracao.md",
   "tarefas": [
    4,
    5,
    6
   ],
   "relatorio": "docs/fases/relatorio-0.03.0.md",
   "fim": "2026-12-03",
   "tag": "v0.03.0"
  },
  "A4": {
   "situacao": "feito",
   "versao": "0.04.0",
   "inicio": "2026-12-03",
   "branch": "fase/0.04.0-a4",
   "plano": "docs/fases/plano-0.04.0-A4-decisoes.md",
   "tarefas": [
    1,
    2,
    3,
    4,
    5
   ],
   "relatorio": "docs/fases/relatorio-0.04.0.md",
   "fim": "2026-12-03",
   "tag": "v0.04.0"
  },
  "E1": {
   "situacao": "feito",
   "versao": "0.05.0",
   "inicio": "2026-12-03",
   "branch": "fase/0.05.0-e1",
   "plano": "docs/fases/plano-0.05.0-E1-dados.md",
   "tarefas": [
    1,
    2,
    3,
    4
   ],
   "relatorio": "docs/fases/relatorio-0.05.0.md",
   "fim": "2026-12-04",
   "tag": "v0.05.0"
  },
  "B1": {
   "situacao": "feito",
   "versao": "0.06.0",
   "inicio": "2026-12-04",
   "branch": "fase/0.06.0-b1",
   "plano": "docs/fases/plano-0.06.0-B1-ambiente.md",
   "tarefas": [
    1,
    2,
    3,
    4
   ],
   "relatorio": "docs/fases/relatorio-0.06.0.md",
   "fim": "2026-12-04",
   "tag": "v0.06.0"
  },
  "B2": {
   "situacao": "feito",
   "versao": "0.07.0",
   "inicio": "2026-12-04",
   "branch": "fase/0.07.0-b2",
   "plano": "docs/fases/plano-0.07.0-B2-emuladores.md",
   "tarefas": [
    1,
    2,
    3,
    4,
    6
   ],
   "relatorio": "docs/fases/relatorio-0.07.0.md",
   "fim": "2026-12-07",
   "tag": "v0.07.0"
  },
  "B3": {
   "situacao": "feito",
   "versao": "0.08.0",
   "inicio": "2026-12-07",
   "branch": "fase/0.08.0-b3",
   "plano": "docs/fases/plano-0.08.0-B3-dados-ficticios.md",
   "tarefas": [
    1,
    2,
    4,
    5
   ]
  }
 },
 "decisoes_abertas": [
  {
   "id": "Q-15",
   "texto": "Coleta de fala de idosos e de pessoas com Parkinson. Depende de financiamento; o plano é buscar voluntários em clínicas, casas de repouso e universidades.",
   "trava": [
    "F1",
    "G2",
    "H1",
    "H2",
    "I2",
    "J1",
    "R1"
   ]
  },
  {
   "id": "Nomes dos PDFs",
   "texto": "Em originais/impressao/, \"1 - Documento de Projeto.pdf\" e \"3 - Checklist de execução.pdf\" estão com os nomes trocados: o conteúdo de um está no outro. Trocar os nomes?",
   "trava": []
  },
  {
   "id": "Contato da Buritelo",
   "texto": "O canal de contato público da Buritelo, para denúncias do código de conduta, falhas de segurança, a licença comercial e o CLA. Decidido em 03/12/2026: fica 'a definir' até lá.",
   "trava": []
  }
 ],
 "diario": [
  {
   "data": "2026-12-03",
   "versao": "0.00.0",
   "subfase": "—",
   "tipo": "entrega",
   "titulo": "Método de trabalho e acompanhamento",
   "feito": [
    "Li o projeto inteiro: Documento de Projeto, Checklist de execução (20 etapas, 109 subfases), Questionário, decisões Q-01 a Q-37, relatório, apostila e a pasta da reunião.",
    "Estudei o método do Buritelo Validades (CLAUDE.md, prompt padrão, checklist, planos com Andamento, relatórios) e adaptei para este projeto.",
    "Escrevi o CLAUDE.md (guia do agente auditor-chefe), o prompt padrão de sessão, os modelos de plano e de relatório e os ajustes do checklist pelas decisões do dono.",
    "Criei este acompanhamento: o catálogo das 109 subfases tirado direto do PDF, com a versão de cada uma (0.01.0 a 0.99.0, lançamento 1.00.0, depois 1.01.0 a 1.09.0), e a página checklist.html."
   ],
   "verificacao": "O catálogo bate com o PDF: 20 etapas e 109 subfases, todas com objetivo, 'pronto quando' e dependências. A ordem das versões respeita todas as dependências. conferir.py passa e a página abre sem erro.",
   "pendente": "Nada de código ainda. O git só começa na 0.01.0 (A1).",
   "proximo": "0.01.0 · A1 · Repositório e licença"
  },
  {
   "data": "2026-12-03",
   "versao": "0.01.0",
   "subfase": "A1",
   "tipo": "auditoria",
   "titulo": "Auditoria da 0.00.0 (método e acompanhamento)",
   "feito": [
    "Rodei o conferir.py: passa, com 20 etapas e 109 subfases.",
    "Conferi o catálogo por um script à parte: todas as 109 subfases têm objetivo, tarefas, 'pronto quando' e versão; as versões não se repetem; nenhuma subfase vem antes de uma de que depende; os portões caem nas versões que o CLAUDE.md diz (D5 0.23.0, I5 0.46.0, K6 0.76.0, P5 0.87.0, R6 0.94.0, U6 1.00.0, S5 1.05.0).",
    "Conferi os links do CLAUDE.md, do LEIA-ME e de docs/metodo/: todos apontam para arquivos que existem.",
    "Conferi a página checklist.html: o código dela não tem erro e os dois arquivos de dados carregam. No painel de navegador do app ela não abre porque o painel copia só a página, sem os arquivos ao lado; aberta com dois cliques do disco, funciona."
   ],
   "verificacao": "python acompanhamento/conferir.py (Tudo certo), script de auditoria do catálogo, node --check no código da página e leitura dos dois arquivos de dados pelo node.",
   "pendente": "Três achados, nenhum quebra a 0.00.0: (1) há um arquivo privado na raiz, reuniao-catapulta.html, que não estava na lista do que fica fora do git; (2) a ferramenta reuse, que mede o 'pronto quando' da A1, não está instalada; (3) o CLAUDE.md cita a captação (Finep e valor): tudo bem no git local, mas precisa ser revisto antes de o repositório ficar público.",
   "proximo": "Levar ao dono as duas decisões que travam a A1 e, com a aprovação, criar o git e escrever o plano."
  },
  {
   "data": "2026-12-03",
   "versao": "0.00.1",
   "subfase": "—",
   "tipo": "correção",
   "titulo": "Projeto mudou para B:\\buritelo - livre movimento, com organização máxima",
   "feito": [
    "A pedido do dono, levei tudo de B:\\ia celular para B:\\buritelo - livre movimento: 27 arquivos, todos conferidos por SHA-256 antes de sair da pasta antiga.",
    "Organizei em subpastas: acompanhamento/, docs/metodo/, docs/projeto/ (decisões do dono) e originais/ (word/ e impressao/, só leitura, com os nomes dados pelo dono).",
    "Escrevi a regra de organização máxima (docs/metodo/organizacao.md), o LEIA-ME.md da raiz, de docs/ e de originais/, e pus a regra no CLAUDE.md (seção 3, item 5).",
    "O conferir.py agora também acusa arquivo solto na raiz e pasta de topo sem LEIA-ME.md.",
    "Ajustei todos os caminhos (CLAUDE.md, prompts, ajustes, catálogo, página). O dono tirou a parte da reunião e da captação: o CLAUDE.md não cita mais a captação (achado 3 da auditoria anterior resolvido; o achado 1, o arquivo reuniao-catapulta.html, também saiu)."
   ],
   "verificacao": "Hash de cada arquivo antigo igual ao da cópia nova; conferir.py passa; a conferência de organização foi testada com um arquivo solto de propósito (acusou) e depois limpa; nenhum link dos .md aponta para arquivo que não existe.",
   "pendente": "A pasta B:\\ia celular ficou vazia (estava aberta nesta conversa); o dono pode apagá-la. A A1 continua esperando as duas decisões (repositório público e se originais/ entra no git).",
   "proximo": "0.01.0 · A1 · Repositório e licença, numa conversa nova aberta em B:\\buritelo - livre movimento"
  },
  {
   "data": "2026-12-03",
   "versao": "0.01.0",
   "subfase": "A1",
   "tipo": "auditoria",
   "titulo": "Auditoria da 0.00.1 (método, acompanhamento e mudança de pasta)",
   "feito": [
    "Rodei o conferir.py na pasta nova: passa, já com a conferência de organização (nada solto na raiz, toda pasta de topo com LEIA-ME.md).",
    "Conferi o catálogo de novo por um script à parte: 20 etapas e 109 subfases, todas com objetivo, tarefas, 'pronto quando' e versão; versões sem repetição; nenhuma subfase antes das que ela depende; portões nas versões certas.",
    "Contei os arquivos: 31 na pasta nova, que são os 27 que vieram da pasta antiga mais os 4 novos (os três LEIA-ME.md e a organização). A pasta B:\\ia celular está vazia.",
    "Procurei caminhos antigos (ia celular, impressao/ fora de originais/, docs/decisoes-do-autor) e citações da captação: não sobrou nenhum, só a nota de propósito no CLAUDE.md dizendo onde era a pasta antes.",
    "Conferi todos os links dos .md: nenhum quebrado. Conferi a página checklist.html: o código não tem erro e os dois arquivos de dados carregam (versão 0.00.1).",
    "Conferi que a regra de organização ignora pastas que começam com ponto, então a pasta .git que a A1 cria não vai ser acusada."
   ],
   "verificacao": "python acompanhamento/conferir.py (Tudo certo), script de auditoria do catálogo, script de links, contagem de arquivos, busca de caminhos antigos, node --check no código da página.",
   "pendente": "Dois achados pequenos: (1) o CLAUDE.md, seção 1, ainda diz 'Versão atual: 0.00.0', mas a atual é a 0.00.1: corrijo no fechamento da A1, quando o CLAUDE.md é atualizado; (2) a ferramenta reuse, que mede o 'pronto quando' da A1, continua não instalada e precisa vir da internet (pede o ok do dono).",
   "proximo": "Levar ao dono as duas decisões que travam a A1 (repositório público e se originais/ entra no git) e, com a resposta, criar o git e escrever o plano."
  },
  {
   "data": "2026-12-03",
   "versao": "0.01.0",
   "subfase": "A1",
   "tipo": "decisão",
   "titulo": "Git só local e originais/ fora do git",
   "feito": [
    "O dono aprovou: nesta versão o git é só local, sem push. Onde e quando publicar continua em aberto, mas não trava mais a A1.",
    "O dono aprovou: a pasta originais/ fica fora do git (no .gitignore); só o LEIA-ME.md dela entra, para quem baixar saber que a pasta existe."
   ],
   "verificacao": "Resposta do dono na conversa: 'Aprovo, pode criar'.",
   "pendente": "Onde publicar o repositório (fica em decisoes_abertas).",
   "proximo": "Criar o git, o primeiro commit e o plano da A1."
  },
  {
   "data": "2026-12-03",
   "versao": "0.01.0",
   "subfase": "A1",
   "tipo": "entrega",
   "titulo": "Repositório e licença",
   "feito": [
    "Git criado neste computador (só local, sem push), com o primeiro commit do método; originais/ fora do git, só o LEIA-ME dela dentro.",
    "Licença dupla registrada: LICENSE com a GPL-3.0 (só a versão 3), LICENSE-COMERCIAL.md e a marca de licença em todos os arquivos (no topo do código e no REUSE.toml para os textos e o catálogo).",
    "Pastas do código (app, core, feature, ml, runtime, tools, data), cada uma com LEIA-ME, e o mapa da pasta atualizado.",
    "README com a visão em três frases e o primeiro recorte.",
    "Barreira de commit que recusa áudio, contatos reais e chaves, e recusa qualquer push até o dono decidir onde publicar; script para ligá-la e 15 testes.",
    "Merge no main aprovado pelo dono e tag v0.01.0."
   ],
   "verificacao": "reuse lint passa (34 de 34 arquivos); um commit com um.wav foi recusado no repositório de verdade; 15 de 15 testes da barreira passam; conferir.py passa; nenhum link quebrado. Evidências em docs/fases/evidencias-0.01.0/.",
   "pendente": "Onde publicar o repositório (espera o dono). A barreira pode ser pulada com --no-verify: a A3 vai rodá-la em modo 'tudo'. Fim de linha dos arquivos fica para a formatação da A3.",
   "proximo": "0.02.0 · A2 · Regras de contribuição"
  },
  {
   "data": "2026-12-03",
   "versao": "0.02.0",
   "subfase": "A2",
   "tipo": "auditoria",
   "titulo": "Auditoria da 0.01.0 (repositório e licença)",
   "feito": [
    "O main está limpo, com a tag v0.01.0 e o merge da A1.",
    "Rodei a verificação do CLAUDE.md, seção 9: conferir.py passa; reuse lint passa com 36 de 36 arquivos (o relatório dizia 34; os 2 a mais vieram no fechamento e também têm licença); a barreira em modo 'tudo' não acha áudio, contato real nem chave; os 15 testes da barreira passam.",
    "Conferi o que o diário diz: LICENSE (GPL-3.0), LICENSE-COMERCIAL.md, README.md, REUSE.toml, as pastas do código com LEIA-ME, a barreira e o push barrado existem; os ganchos estão ligados (core.hooksPath = tools/ganchos); originais/ fica fora do git, só o LEIA-ME entra.",
    "O 'pronto quando' da A1 foi medido de verdade: as evidências mostram o reuse lint e o commit com um.wav recusado (código de saída 1, nenhum commit novo)."
   ],
   "verificacao": "python acompanhamento/conferir.py, python -m reuse lint, python tools/ganchos/barreira.py tudo, python -m unittest tools/ganchos/test_barreira.py, git status, git tag e leitura das evidências da 0.01.0.",
   "pendente": "Nenhum problema. Uma observação: os commits saem com o nome de usuário 'xuaonora', e a assinatura de origem (DCO) da A2 vai usar esse nome; levo ao dono no plano.",
   "proximo": "Escrever o plano da A2 e esperar o 'pode ir' do dono."
  },
  {
   "data": "2026-12-03",
   "versao": "0.02.0",
   "subfase": "A2",
   "tipo": "andamento",
   "titulo": "A2 parada na etapa 1 (limite de uso)",
   "feito": [
    "O dono deu o 'pode ir' no plano.",
    "Etapa 1 pronta: conferidor do DCO (tools/ganchos/dco.py), ganchos commit-msg e pre-merge-commit, DCO.txt e 10 testes."
   ],
   "verificacao": "10 de 10 testes do DCO e 15 de 15 da barreira passam; reuse lint 42 de 42; conferir.py.",
   "pendente": "Etapas 2 a 7 do plano (workflow, CONTRIBUTING, CLA, modelos, GOVERNANCE, código de conduta, pronto quando), revisão e relatório. Falta o dono responder: contato de denúncias, se pode baixar o código de conduta e o nome na assinatura.",
   "proximo": "Continuar a A2 numa sessão nova (modelo B), pela etapa 2."
  },
  {
   "data": "2026-12-03",
   "versao": "0.02.0",
   "subfase": "A2",
   "tipo": "decisão",
   "titulo": "Código de conduta, contato e nome na assinatura",
   "feito": [
    "O dono aprovou baixar o texto oficial do Contributor Covenant 2.1 em português e a licença CC-BY-4.0 dele. Baixados de contributor-covenant.org e pelo reuse; só o contato foi preenchido.",
    "Contato para denúncias: fica 'a definir' até o dono ter um canal da Buritelo.",
    "Nome na assinatura (Signed-off-by) e no autor dos commits: João Pedro Nora Bueno, configurado só neste repositório, valendo dos próximos commits em diante. Os commits anteriores da A2 ficam com o apelido."
   ],
   "verificacao": "Respostas do dono na conversa. O CODE_OF_CONDUCT.md difere do texto baixado só na linha do contato; reuse lint passa.",
   "pendente": "O canal de contato da Buritelo (para o código de conduta, a licença comercial e o CLA).",
   "proximo": "Atualizar o CLAUDE.md, revisar e escrever o relatório."
  },
  {
   "data": "2026-12-03",
   "versao": "0.02.0",
   "subfase": "A2",
   "tipo": "entrega",
   "titulo": "Regras de contribuição",
   "feito": [
    "CONTRIBUTING.md em português: o que nunca entra, issue, PR, assinatura, cessão de direitos, preparar a máquina e a verificação.",
    "CODE_OF_CONDUCT.md: Contributor Covenant 2.1 oficial em português (baixado com o ok do dono), contato 'a definir'; licença CC-BY-4.0 em LICENSES/.",
    "Assinatura de origem (DCO): DCO.txt, o conferidor tools/ganchos/dco.py e os ganchos commit-msg e pre-merge-commit, que recusam commit e merge sem Signed-off-by; workflow .github/workflows/dco.yml pronto para quando houver serviço de PR.",
    "Modelos de issue (erro, ideia, ensaio) e de PR em .github/, com itens de privacidade.",
    "GOVERNANCE.md: o dono decide comportamento, dados, escopo, regras de confirmação, licença e o que sai do computador; quem revisa o quê.",
    "CLA.md: rascunho do acordo de cessão de direitos (Q-19), para revisão jurídica.",
    "Corrigido o instalar-ganchos.ps1 da A1, que falhava em pasta com acento e ainda dizia que tinha dado certo.",
    "Commits assinados e com o nome João Pedro Nora Bueno (só neste repositório). Merge no main aprovado pelo dono e tag v0.02.0."
   ],
   "verificacao": "Pronto quando medido: um branch com commit sem assinatura teve o commit recusado e, forçado, o conferidor saiu com 1 e o merge foi recusado; um branch assinado passou no commit, no conferidor e no merge (numa cópia temporária). 25 de 25 testes passam; reuse lint 55 de 55; barreira em modo 'tudo' limpa; todos os commits da versão assinados; conferir.py passa; nenhum link quebrado. O merge no main passou pelo gancho do DCO. Evidências em docs/fases/evidencias-0.02.0/.",
   "pendente": "Contato da Buritelo (a definir). CLA precisa de advogado (U3). O workflow do DCO só roda quando o repositório for publicado; a A3 fixa a versão da action. No meio da sessão, um teste errado entrou no main e foi desfeito (main voltou para 8abc50f antes do merge).",
   "proximo": "0.03.0 · A3 · Integração contínua e qualidade"
  },
  {
   "data": "2026-12-03",
   "versao": "0.03.0",
   "subfase": "A3",
   "tipo": "auditoria",
   "titulo": "Auditoria da 0.02.0 (regras de contribuição)",
   "feito": [
    "O main está limpo, com o merge da A2, o fechamento e as tags v0.01.0 e v0.02.0.",
    "Rodei a verificação do CLAUDE.md, seção 9: conferir.py passa; reuse lint passa com 57 de 57 arquivos (o relatório dizia 55; os 2 a mais vieram no fechamento e têm licença); a barreira em modo 'tudo' está limpa; 25 de 25 testes passam; os 18 commits de 8abc50f até o main estão assinados.",
    "Conferi o que o diário diz: CONTRIBUTING, CODE_OF_CONDUCT, GOVERNANCE, CLA, DCO.txt, os modelos em .github/, o workflow do DCO, o dco.py e os ganchos commit-msg e pre-merge-commit existem; os ganchos estão ligados (core.hooksPath = tools/ganchos).",
    "O 'pronto quando' da A2 foi medido de verdade: as evidências mostram o commit sem assinatura recusado, o conferidor com código 1 e o merge recusado, e o caso assinado passando."
   ],
   "verificacao": "python acompanhamento/conferir.py, python -m reuse lint, python tools/ganchos/barreira.py tudo, python -m unittest dos dois testes, python tools/ganchos/dco.py faixa 8abc50f..main, git status, git tag e leitura das evidências da 0.02.0.",
   "pendente": "Nenhum problema. Observações para a A3: ainda não há projeto Gradle nem Rust (nascem na B1 e na C1), então a parte do app e do runtime só pode ficar preparada; o workflow do DCO usa actions/checkout@v4 sem versão fixa pelo código; o git guarda tudo com LF, mas a cópia de trabalho está em CRLF (core.autocrlf = true).",
   "proximo": "Escrever o plano da A3 e esperar o 'pode ir' do dono."
  },
  {
   "data": "2026-12-03",
   "versao": "0.03.0",
   "subfase": "A3",
   "tipo": "decisão",
   "titulo": "Pode ir na A3, com as três propostas",
   "feito": [
    "O dono deu o 'pode ir' no plano da A3.",
    "Tarefas 1 a 3 (Gradle, lint do Android, emulador): a A3 entrega pronta a parte que dá para medir sem app e anota o resto 'para a C1'. O catálogo não muda.",
    "Pode ler na internet o código (SHA) das versões das actions do CI, só leitura pelo git ls-remote.",
    "Pode instalar o ruff pelo pip (lint e formatação de Python). Instalado: ruff 0.17.6."
   ],
   "verificacao": "Resposta do dono na conversa: 'Pode ir, aprovo as 3'.",
   "pendente": "Nada desta decisão.",
   "proximo": "Etapa 1 do plano: formatação."
  },
  {
   "data": "2026-12-03",
   "versao": "0.03.0",
   "subfase": "A3",
   "tipo": "decisão",
   "titulo": "Captação fora do git",
   "feito": [
    "Apareceu durante a sessão a pasta docs/captacao/ (análise do PIPE Jornada 2026) e duas mudanças nos LEIA-ME que citam essa pasta, feitas fora desta conversa.",
    "O dono decidiu: docs/captacao/ fica fora do git (.gitignore), como originais/. As duas mudanças nos LEIA-ME ficam sem commit, para o dono ou a outra conversa cuidar."
   ],
   "verificacao": "Resposta do dono na conversa ('Fora do git'). Com a regra, o reuse lint volta a passar.",
   "pendente": "O commit das duas linhas sobre a captação em docs/LEIA-ME.md e docs/metodo/organizacao.md (fora desta subfase).",
   "proximo": "Seguir a etapa 2."
  },
  {
   "data": "2026-12-03",
   "versao": "0.03.0",
   "subfase": "A3",
   "tipo": "correção",
   "titulo": "O reuse não estava instalado para o PowerShell nem para os ganchos",
   "feito": [
    "Achado da A3: o reuse 6.3.0 que a A1 instalou ficou numa pasta que só o terminal Bash do agente enxerga. Pelo PowerShell (o seu terminal e o caminho dos ganchos), 'python -m reuse' dizia que não existe.",
    "Reinstalei o reuse 6.3.0 (a mesma ferramenta e versão aprovadas na A1) no Python da máquina, pelo PowerShell. O ruff de hoje já tinha ido para o lugar certo."
   ],
   "verificacao": "python -m reuse --version pelo PowerShell: 6.3.0. A verificação nova (tools/verificar.ps1) roda pelo PowerShell e passa.",
   "pendente": "Nenhum.",
   "proximo": "Seguir a etapa 2."
  },
  {
   "data": "2026-12-03",
   "versao": "0.02.1",
   "subfase": "—",
   "tipo": "decisão",
   "titulo": "Projeto público no GitHub, com o botão de patrocínio",
   "feito": [
    "O dono decidiu publicar o projeto no GitHub, em https://github.com/xuaonora/livre-movimento, para abrir a conta do GitHub Sponsors.",
    "A pedido do dono, o e-mail dos commits mudou para norabuenojoaopedro@gmail.com em todo o histórico (main, tags e os branches de fase). Só o e-mail mudou: o conteúdo é o mesmo, menos uma linha de evidência da 0.02.0 que mostrava o e-mail antigo. As tags v0.01.0 e v0.02.0 foram recriadas com a mesma data e o mesmo texto.",
    "O gancho pre-push, que barrava qualquer envio, agora só deixa subir o main e as tags de versão, e só para o repositório aprovado. Branch de fase nunca sobe. Cinco testes novos.",
    "Botão de patrocínio no repositório (.github/FUNDING.yml).",
    "CLAUDE.md, GOVERNANCE, CONTRIBUTING, tools/LEIA-ME e os ajustes do checklist dizem a regra nova."
   ],
   "verificacao": "30 de 30 testes dos ganchos passam; nenhum resto do e-mail antigo nos branches e nas tags; conferir.py passa; o push passou pelo gancho novo.",
   "pendente": "A A3 estava no meio quando o histórico foi reescrito: as mudanças sem commit dela foram guardadas e devolvidas iguais. O contato público da Buritelo (código de conduta) continua 'a definir' e agora é mais urgente, porque o repositório está aberto.",
   "proximo": "Voltar à 0.03.0 · A3 · Integração contínua e qualidade (continua com o modelo B)."
  },
  {
   "data": "2026-12-03",
   "versao": "0.03.0",
   "subfase": "A3",
   "tipo": "andamento",
   "titulo": "A3 retomada depois da 0.02.1; workflows prontos",
   "feito": [
    "Trouxe o main (0.02.1, projeto público) para o branch da A3. Conflito só no andamento.js, resolvido com as entradas do diário dos dois lados.",
    "Corrigido: no gancho de merge, as variáveis GITHEAD_* vazavam para os testes do DCO e o gancho barrava o próprio merge.",
    "Workflows, cada um por um 'PR' que passou pela verificação completa no gancho: CI com jobs separados (verificação, Python, app, emulador e Rust), conferidor de workflows, dco.yml com versão fixa, OpenSSF Scorecard e Dependabot."
   ],
   "verificacao": "pwsh tools/verificar.ps1: 8 partes passam e 3 ficam puladas (app, emulador e Rust ainda não existem); 52 testes Python. 4 merges seguidos com o relatório gravado em docs/fases/evidencias-0.03.0/merges/.",
   "pendente": "README, documentos, os outros 6 merges, o teste quebrado de propósito e o relatório. As duas linhas sobre a captação nos LEIA-ME seguem sem commit, como o dono decidiu.",
   "proximo": "PR 05: o estado do CI no README."
  },
  {
   "data": "2026-12-03",
   "versao": "0.03.0",
   "subfase": "A3",
   "tipo": "andamento",
   "titulo": "A3 entregue para revisão do dono",
   "feito": [
    "Verificação completa num comando (tools/verificar.ps1), com 11 partes; app, emulador e Rust se ligam sozinhos quando existirem.",
    "O gancho de merge roda a verificação e recusa o merge se algo falhar.",
    "Formatação (.editorconfig, LF, conferidor próprio, ruff), workflows do CI, do Scorecard e do Dependabot com versões fixas, conferidor de workflows, README com as insígnias e os documentos atualizados."
   ],
   "verificacao": "Pronto quando medido: 10 merges seguidos (PR 01 a 10) passaram pela verificação completa no gancho, com o relatório de cada um; um teste quebrado de propósito teve o merge recusado (código 1) e o branch da fase não mudou. verificar.ps1: 8 partes passam, 3 puladas; 52 testes; 20 commits assinados; conferir.py passa; nenhum link quebrado. Evidências em docs/fases/evidencias-0.03.0/.",
   "pendente": "Tarefas 1 a 3 só se medem na C1 (ainda não há app). O CI e o Scorecard só rodam no GitHub depois do push do main, que espera o dono. Os alertas do Dependabot e a proteção do main são configurações do GitHub, com o dono.",
   "proximo": "Aprovação do dono para o merge, a tag v0.03.0 e o push."
  },
  {
   "data": "2026-12-03",
   "versao": "0.03.0",
   "subfase": "A3",
   "tipo": "entrega",
   "titulo": "Integração contínua e qualidade",
   "feito": [
    "Verificação completa num comando (pwsh tools/verificar.ps1): organização, licenças, barreira, DCO, formatação, workflows, Python (ruff e testes), app (Gradle), emulador e Rust; o que ainda não existe aparece como 'pulado'.",
    "O gancho de merge roda a verificação e recusa o merge se algo falhar; cada merge pode gravar o seu relatório.",
    "Formatação: .editorconfig, LF para todo texto, conferidor próprio e ruff 0.17.6 (instalado com o ok do dono).",
    "Workflows do GitHub com versões fixas pelo código: CI com jobs separados (verificação, Python, app com setup-gradle e validação do wrapper, emulador no Android 10, Rust), dco.yml, OpenSSF Scorecard e Dependabot; conferidor que barra action sem versão fixa.",
    "README com as insígnias do CI e do Scorecard; CLAUDE.md, CONTRIBUTING, tools/LEIA-ME e organização atualizados.",
    "Corrigidos no caminho: conferir.py em Latin-1 no Windows, reuse só visível para o Bash do agente, gancho de merge que barrava a si mesmo. docs/captacao/ fora do git, por decisão do dono.",
    "Merge no main aprovado pelo dono (passou pelo gancho com a verificação completa) e tag v0.03.0."
   ],
   "verificacao": "Pronto quando medido: 10 merges seguidos passaram pela verificação completa no gancho, com o relatório de cada um; um teste quebrado de propósito teve o merge recusado (código 1) e o branch não mudou. verificar.ps1 passa (8 partes, 3 puladas); 52 testes; 20 commits assinados; conferir.py; nenhum link quebrado. Evidências em docs/fases/evidencias-0.03.0/.",
   "pendente": "Tarefas 1 a 3 (Gradle, lint do Android, emulador) só se medem na C1. O CI e o Scorecard rodam no GitHub a partir do push do main (espera o dono). Alertas do Dependabot e proteção do main são configurações do GitHub, com o dono. As versões de JDK, Python e Rust do CI são provisórias (B1). As duas linhas sobre a captação nos LEIA-ME seguem sem commit.",
   "proximo": "0.04.0 · A4 · Registro de decisões e rastreio"
  },
  {
   "data": "2026-12-03",
   "versao": "0.04.0",
   "subfase": "A4",
   "tipo": "auditoria",
   "titulo": "Auditoria da 0.03.0 (integração contínua e qualidade)",
   "feito": [
    "Rodei pwsh tools/verificar.ps1 no main: tudo certo, 7 partes passaram e 4 ficaram puladas (DCO no main, app, emulador e Rust, como esperado).",
    "Conferi que existe o que o diário da A3 diz: verificar.ps1, os conferidores de formatação e de workflows, a configuração do ruff, .editorconfig, .gitattributes, ci.yml, dco.yml, scorecard.yml, dependabot.yml, as insígnias no README e os 10 relatórios de merge e as outras evidências em docs/fases/evidencias-0.03.0/.",
    "O 'pronto quando' da A3 foi medido: 10 merges com relatório gravado e o teste quebrado barrado, com evidência. Os commits da versão têm a assinatura DCO; os de merge não têm, e a regra só confere os commits do branch.",
    "O main e a tag já foram enviados ao GitHub: o origin/main está no mesmo commit do main. No GitHub, o CI e o Scorecard estavam rodando pela primeira vez (consulta pública à API, sem login)."
   ],
   "verificacao": "verificar.ps1 (tudo certo), conferência dos arquivos um a um, git log com as assinaturas, git rev-parse main origin/main e a lista pública de execuções do Actions.",
   "pendente": "Nenhum problema na 0.03.0. Dois pontos para a A4: (1) o ajuste da A4 em ajustes-ao-checklist.md diz que, 'sem remoto', as issues viram arquivos, mas desde a 0.02.1 há remoto: o dono decide entre arquivos e issues de verdade no GitHub; (2) o gh (linha de comando do GitHub) não está instalado. As duas linhas da captação seguem sem commit, como o dono decidiu. O resultado final do primeiro CI no GitHub ainda não tinha saído.",
   "proximo": "Plano da A4 e o 'pode ir' do dono."
  },
  {
   "data": "2026-12-03",
   "versao": "0.04.0",
   "subfase": "A4",
   "tipo": "decisão",
   "titulo": "Issues de decisão ficam como arquivos no repositório",
   "feito": [
    "O dono deu o 'pode ir' da A4 e decidiu (D1): as 37 'issues' de decisão ficam como arquivos em docs/decisoes/perguntas/, e não como issues no GitHub. O ajuste da A4 em ajustes-ao-checklist.md é reescrito com o motivo (o repositório já é público; tudo pelo terminal; sem login no GitHub; o histórico fica no git)."
   ],
   "verificacao": "Resposta do dono no chat: 'Pode ir, arquivos'.",
   "pendente": "D2: aprovação dos 3 ADRs no fim da subfase.",
   "proximo": "Etapa 1: pasta docs/decisoes/ e o modelo de ADR."
  },
  {
   "data": "2026-12-03",
   "versao": "0.04.0",
   "subfase": "A4",
   "tipo": "andamento",
   "titulo": "A4 entregue para revisão do dono",
   "feito": [
    "docs/decisoes/ com o modelo de ADR e o LEIA-ME que lista tudo.",
    "37 registros de pergunta (Q-01 a Q-37) como arquivos, com o rótulo decisão-do-autor, a resposta do dono e as subfases do catálogo; 36 decididas e a Q-15 em aberto.",
    "3 ADRs propostos: ADR-0001 IA do zero, ADR-0002 local primeiro e ADR-0006 confirmação antes de enviar (o número segue a seção 22 do Documento de Projeto).",
    "Quadro: no checklist.html, as Q-xx ligam ao registro de cada pergunta.",
    "Rito do portão em docs/metodo/rito-do-portao.md, com o modelo do relatório de limitações.",
    "Conferidor tools/qualidade/decisoes.py (23 testes), na verificação e no CI; documentos e o ajuste da A4 atualizados."
   ],
   "verificacao": "decisoes.py: 37 perguntas com registro, 133 citações do catálogo ligadas, 3 ADRs; antes dos registros ele falhava. 7 merges seguidos passaram pela verificação completa no gancho. verificar.ps1: 9 partes passam, 3 puladas; 75 testes; conferir.py passa; nenhum link quebrado em 98 arquivos .md. Evidências em docs/fases/evidencias-0.04.0/.",
   "pendente": "O 'pronto quando' só fecha com a aprovação dos 3 ADRs pelo dono (D2). A tarefa 3 (ADRs) e a 5 (combinar o rito) ficam marcadas depois da resposta dele.",
   "proximo": "Aprovação do dono: os 3 ADRs, o rito do portão, o merge e a tag v0.04.0."
  },
  {
   "data": "2026-12-03",
   "versao": "0.04.0",
   "subfase": "A4",
   "tipo": "decisão",
   "titulo": "O dono aprovou os 3 ADRs, o rito do portão e o fechamento da 0.04.0",
   "feito": [
    "Resposta do dono: 'Aprovado, pode fechar'. ADR-0001 (IA do zero), ADR-0002 (local primeiro) e ADR-0006 (confirmação antes de enviar) passam a 'aceito', com a data de 2026-12-03.",
    "O rito do portão (docs/metodo/rito-do-portao.md) fica combinado.",
    "Merge no main e tag v0.04.0 aprovados. Push não foi pedido."
   ],
   "verificacao": "decisoes.py: 37 perguntas com registro e 3 ADRs aceitos.",
   "pendente": "Nada da A4.",
   "proximo": "Merge, tag e fechamento."
  },
  {
   "data": "2026-12-03",
   "versao": "0.04.0",
   "subfase": "A4",
   "tipo": "entrega",
   "titulo": "Registro de decisões e rastreio",
   "feito": [
    "docs/decisoes/ com o modelo de ADR e um LEIA-ME que lista tudo.",
    "37 registros de pergunta (Q-01 a Q-37) como arquivos, por decisão do dono, com o rótulo decisão-do-autor, a resposta do dono e as subfases do catálogo; a Q-15 segue em aberto.",
    "ADR-0001 (IA do zero), ADR-0002 (local primeiro) e ADR-0006 (confirmação antes de enviar), aceitos pelo dono; a numeração segue a seção 22 do Documento de Projeto, e ADR novo começa em 0024.",
    "Quadro: as Q-xx do checklist.html ligam aos registros. Rito do portão combinado com o dono.",
    "Conferidor tools/qualidade/decisoes.py (23 testes), na verificação e no CI.",
    "Merge no main aprovado pelo dono (passou pelo gancho com a verificação completa) e tag v0.04.0."
   ],
   "verificacao": "Pronto quando medido: decisoes.py mostra 37 perguntas com registro e 3 ADRs aceitos; o dono aprovou os ADRs no chat. 7 merges de etapa e o merge no main passaram pela verificação completa (9 partes, 3 puladas, 75 testes). conferir.py passa; nenhum link quebrado. Evidências em docs/fases/evidencias-0.04.0/.",
   "pendente": "As outras 21 decisões da seção 22 do Documento de Projeto ganham ADR quando a subfase delas chegar. Push do main e da tag, só com o dono. As duas linhas da captação seguem sem commit.",
   "proximo": "0.05.0 · E1 · Política de dados de desenvolvimento"
  },
  {
   "data": "2026-12-03",
   "versao": "0.05.0",
   "subfase": "E1",
   "tipo": "auditoria",
   "titulo": "Auditoria da 0.04.0 (A4) antes da E1",
   "feito": [
    "Verificação completa no main (76b875f): tudo certo, 8 partes passaram e 4 foram puladas (DCO no main, app, emulador e Rust, que ainda não existem).",
    "O que o diário diz da A4 existe: docs/decisoes/ com o modelo de ADR, os 37 registros Q-01 a Q-37, ADR-0001, ADR-0002 e ADR-0006 aceitos, o rito do portão, o conferidor decisoes.py e o relatório com as evidências.",
    "O 'pronto quando' da A4 foi medido: decisoes.py mostra 37 perguntas com registro e 3 ADRs aceitos; a aprovação do dono está no diário. A tag v0.04.0 aponta para o merge a0ebcab."
   ],
   "verificacao": "pwsh tools/verificar.ps1 e python tools/qualidade/decisoes.py rodados no começo da sessão; arquivos e tag conferidos com git.",
   "pendente": "O main não estava limpo: as duas linhas da captação (docs/LEIA-ME.md e docs/metodo/organizacao.md) seguem sem commit, como a A4 já tinha anotado. Não são da E1 e ficam de fora dos commits desta sessão até o dono decidir. O main está 20 commits à frente do GitHub (push só com o dono).",
   "proximo": "Plano da 0.05.0 · E1 · Política de dados de desenvolvimento."
  },
  {
   "data": "2026-12-03",
   "versao": "0.05.0",
   "subfase": "E1",
   "tipo": "decisão",
   "titulo": "O dono aprovou o plano da E1 e as duas propostas",
   "feito": [
    "Resposta do dono: 'Pode ir', para o plano e para as duas propostas como estavam.",
    "Bases com licença 'não comercial' (NC): proibidas para treinar os modelos do produto; só podem servir para medir (avaliação), sem os pesos aprenderem com elas.",
    "Fala de voluntários: guarda pelo prazo do protocolo aprovado no CEP, no máximo 5 anos depois do fim da pesquisa (a confirmar com o CEP); quem retira o consentimento tem os dados apagados em até 30 dias, inclusive das cópias de trabalho; o próximo treino já sai sem eles."
   ],
   "verificacao": "Resposta do dono no chat, em 03/12/2026.",
   "pendente": "A aprovação do ADR-0024 em si, no fim da subfase.",
   "proximo": "Etapa 1 · Barreira."
  },
  {
   "data": "2026-12-03",
   "versao": "0.05.0",
   "subfase": "E1",
   "tipo": "andamento",
   "titulo": "E1 entregue para revisão do dono",
   "feito": [
    "ADR-0024 · Política de dados de desenvolvimento, proposto: regra base (só dados fictícios), bases abertas (ficha com origem e licença conferida; NC só para avaliação) e voluntários (nada antes da Q-15 e do CEP; guarda de até 5 anos; apagamento em 30 dias).",
    "Barreira de commit: também pesos de modelo, arquivos de base, compactados, CPF sem 'fictício' e conversas exportadas.",
    "Conferidor novo tools/qualidade/dados.py (22 testes) no gancho de commit, na verificação e no CI.",
    "Modelo de ficha em data/bases/, pastas data/ficticios e data/bases com LEIA-ME; Q-13, Q-15 e Q-18 ligadas ao ADR-0024; documentos atualizados."
   ],
   "verificacao": "Pronto quando (parte do CI): 7 arquivos fora da política recusados pelo gancho; a verificação falhou com eles e passou sem eles. 5 merges pelo gancho. verificar.ps1: 10 partes passam, 3 puladas, 122 testes; conferir.py passa; 113 .md sem link quebrado. Evidências em docs/fases/evidencias-0.05.0/.",
   "pendente": "A aprovação do ADR-0024 pelo dono (tarefa 4 e a outra metade do pronto quando). O CI do GitHub só roda depois do push.",
   "proximo": "Aprovação do dono: o ADR-0024, o merge e a tag v0.05.0."
  },
  {
   "data": "2026-12-04",
   "versao": "0.05.0",
   "subfase": "E1",
   "tipo": "decisão",
   "titulo": "O dono aprovou o ADR-0024, o merge e a tag",
   "feito": [
    "Resposta do dono no chat: 'Aprovado, pode fechar'.",
    "ADR-0024 · Política de dados de desenvolvimento passou de proposto para aceito."
   ],
   "verificacao": "decisoes.py: 37 perguntas, 4 ADRs, todos aceitos.",
   "pendente": "Nada da E1. O push do main e da tag fica com o dono.",
   "proximo": "Merge no main e tag v0.05.0."
  },
  {
   "data": "2026-12-04",
   "versao": "0.05.0",
   "subfase": "E1",
   "tipo": "entrega",
   "titulo": "Política de dados de desenvolvimento",
   "feito": [
    "ADR-0024 · Política de dados de desenvolvimento, aceito pelo dono: regra base (só dados fictícios), bases abertas (ficha com origem, SHA-256 e licença conferida; NC só para avaliação) e voluntários (nada antes da Q-15 e do CEP; guarda de até 5 anos; apagamento em 30 dias).",
    "Barreira de commit: também pesos de modelo (pela extensão e pelo começo do arquivo), arquivos de base, compactados, CPF sem 'fictício' e conversas exportadas.",
    "Conferidor tools/qualidade/dados.py (22 testes), no gancho de commit, na verificação (parte dados) e no CI.",
    "Modelo de ficha em data/bases/, pastas data/ficticios e data/bases com LEIA-ME; Q-13, Q-15 e Q-18 ligadas ao ADR-0024.",
    "Merge no main aprovado pelo dono (passou pelo gancho com a verificação completa) e tag v0.05.0."
   ],
   "verificacao": "Pronto quando medido: o dono aprovou o ADR-0024 no chat (decisoes.py: 4 ADRs aceitos); 7 arquivos fora da política recusados pelo gancho, a verificação falhou com eles e passou sem eles. 5 merges de etapa e o merge no main passaram pela verificação completa (10 partes, 3 puladas, 122 testes). conferir.py passa; nenhum link quebrado. Evidências em docs/fases/evidencias-0.05.0/.",
   "pendente": "O CI do GitHub só roda com estas regras depois do push, que é com o dono. O prazo de 5 anos precisa ser confirmado com o CEP quando houver protocolo. A F1 define onde ficam as bases baixadas. As duas linhas da captação seguem sem commit.",
   "proximo": "0.06.0 · B1 · Máquina de desenvolvimento"
  },
  {
   "data": "2026-12-04",
   "versao": "0.06.0",
   "subfase": "B1",
   "tipo": "auditoria",
   "titulo": "Auditoria da 0.05.0 (política de dados)",
   "feito": [
    "Rodei a verificação completa no main (4108213): tudo certo, 9 partes passaram e 4 foram puladas (DCO no main, app, emulador e Rust), 122 testes Python.",
    "Conferi que existe o que o diário diz: o ADR-0024 (aceito), tools/qualidade/dados.py com os testes, data/bases/modelo-ficha.md, as evidências (pronto-quando.md, verificacao.md, merge-main.md e os 5 merges) e a tag v0.05.0, que aponta para o merge da 0.05.0.",
    "O 'pronto quando' da E1 foi medido: a aprovação do dono está no diário e os 7 arquivos fora da política foram recusados, com a saída em evidencias-0.05.0/pronto-quando.md."
   ],
   "verificacao": "pwsh tools/verificar.ps1 no main; git rev-parse v0.05.0; leitura do relatório e das evidências.",
   "pendente": "Nenhum problema na entrega. O main segue com as duas linhas da captação sem commit (docs/LEIA-ME.md e docs/metodo/organizacao.md), como o dono deixou; esta sessão não as leva em nenhum commit.",
   "proximo": "Plano da 0.06.0 · B1 · Máquina de desenvolvimento."
  },
  {
   "data": "2026-12-04",
   "versao": "0.06.0",
   "subfase": "B1",
   "tipo": "decisão",
   "titulo": "O dono deu o 'pode ir' da B1 e autorizou aceitar as licenças do Android SDK na máquina limpa",
   "feito": [
    "Resposta do dono ao plano: 'Pode ir, como propôs'. Entram a prova de compilação em tools/ambiente/prova/ (a C1 troca pelo app), a máquina limpa simulada aqui (B:\\maquina-limpa) mais o CI em Windows, Linux e macOS, e os downloads das ferramentas (uns 3 a 4 GB, fora da pasta do projeto).",
    "Resposta do dono sobre as licenças: 'Pode aceitar por mim'. O instalador roda com -AceitarLicencas na máquina limpa; são as licenças do Android SDK do Google, já aceitas por ele no B:\\Android\\Sdk."
   ],
   "verificacao": "Respostas do dono no chat, em 04/12/2026.",
   "pendente": "Nada desta decisão.",
   "proximo": "Seguir o guia na máquina limpa (etapa 6)."
  },
  {
   "data": "2026-12-04",
   "versao": "0.06.0",
   "subfase": "B1",
   "tipo": "andamento",
   "titulo": "B1 entregue para a revisão do dono",
   "feito": [
    "Arquivo de versões tools/ambiente/versoes.toml (JDK 21.0.13, Android 36, NDK r30, Gradle 9.9.3, plugin do Android 9.5.3, Kotlin 2.5.0, Python 3.12, Rust 1.100.1), conferido pela parte 'versoes' da verificação.",
    "Guia docs/guias/instalacao.md para Windows, Linux e macOS; instalador tools/ambiente/instalar.ps1; conferidor tools/verificar-ambiente.ps1; prova de compilação em tools/ambiente/prova/ (app que chama uma função Rust).",
    "Workflow ambiente.yml (o guia do zero em Windows, Linux e macOS do GitHub) e as versões fixas no ci.yml.",
    "Máquina limpa no Windows: a 1ª tentativa falhou nas licenças do Android SDK (o cmdline-tools 24.0 não pergunta mais); instalador e guia corrigidos; a 2ª passou nos 10 passos.",
    "Esta máquina pronta: NDK e cmdline-tools 24.0 no SDK de sempre; Rust e Python do projeto numa pasta própria (B:/ferramentas), sem tocar no Rust do Buritelo."
   ],
   "verificacao": "Pronto quando medido no Windows: os 10 passos do guia numa máquina limpa simulada (evidencias-0.06.0/maquina-limpa-windows.md). 8 merges de etapa pela verificação completa (11 partes, 3 puladas, 165 testes). conferir.py passa; 129 arquivos .md sem link quebrado. A prova rodou no emulador (captura nas evidências).",
   "pendente": "Linux e macOS só no CI, que roda depois do push (com o dono). As pastas B:/maquina-limpa e B:/maquina-limpa-2 ficam para o dono apagar. As linhas da captação seguem sem commit.",
   "proximo": "Aprovação do dono, merge no main e tag v0.06.0."
  },
  {
   "data": "2026-12-04",
   "versao": "0.06.0",
   "subfase": "B1",
   "tipo": "correção",
   "titulo": "Número de testes da entrada anterior",
   "feito": [
    "A entrada 'B1 entregue para a revisão do dono' diz 165 testes; a verificação final contou 151 testes Python em 8 arquivos (eram 122 em 6 na 0.05.0)."
   ],
   "verificacao": "pwsh tools/verificar.ps1 (evidencias-0.06.0/verificacao.md).",
   "pendente": "Nada.",
   "proximo": "Aprovação do dono, merge no main e tag v0.06.0."
  },
  {
   "data": "2026-12-04",
   "versao": "0.06.0",
   "subfase": "B1",
   "tipo": "decisão",
   "titulo": "O dono aprovou a B1, o merge e a tag",
   "feito": [
    "Resposta do dono no chat: 'Aprovado, pode fechar'."
   ],
   "verificacao": "Relatório docs/fases/relatorio-0.06.0.md e as evidências em docs/fases/evidencias-0.06.0/.",
   "pendente": "O push do main e da tag fica com o dono; é ele que faz o CI da máquina limpa rodar no Linux e no macOS.",
   "proximo": "Merge no main e tag v0.06.0."
  },
  {
   "data": "2026-12-04",
   "versao": "0.06.0",
   "subfase": "B1",
   "tipo": "entrega",
   "titulo": "Máquina de desenvolvimento",
   "feito": [
    "Versões fixas em tools/ambiente/versoes.toml: JDK 21.0.13 (Temurin), Android 36 com build-tools 37.0.0, NDK r30 (30.0.16248370), cmdline-tools 24.0, Gradle 9.9.3, plugin do Android 9.5.3, Kotlin 2.5.0, Python 3.12 e Rust 1.100.1, com o link oficial e a soma de cada download em 5 sistemas; conferidas pela parte 'versoes' da verificação (o Gradle, o Rust e os workflows também).",
    "Guia docs/guias/instalacao.md (Windows, Linux e macOS, 10 passos), instalador tools/ambiente/instalar.ps1, conferidor tools/verificar-ambiente.ps1 e a prova de compilação tools/ambiente/prova/ com o compilar-prova.ps1.",
    "Workflow ambiente.yml (o guia do zero no GitHub, nos três sistemas) e as versões fixas no ci.yml.",
    "Esta máquina: NDK e cmdline-tools 24.0 no B:/Android/Sdk; Rust e Python do projeto em B:/ferramentas (ligar com '. B:/ferramentas/ambiente.ps1').",
    "Merge no main aprovado pelo dono (passou pelo gancho com a verificação completa) e tag v0.06.0."
   ],
   "verificacao": "Pronto quando medido no Windows: os 10 passos do guia numa máquina limpa simulada, na 2ª tentativa (a 1ª achou a mudança das licenças do Android SDK, corrigida). 8 merges de etapa e o merge no main pela verificação completa (11 partes, 3 puladas, 151 testes). conferir.py passa; nenhum link quebrado. Evidências em docs/fases/evidencias-0.06.0/.",
   "pendente": "Linux e macOS só no CI, depois do push (com o dono). B:/maquina-limpa e B:/maquina-limpa-2 ficam para o dono apagar. O JAVA_HOME do Windows segue no Java 25 do Android Studio (o ambiente.ps1 corrige no terminal). As duas linhas da captação seguem sem commit.",
   "proximo": "0.07.0 · B2 · Emuladores de referência"
  },
  {
   "data": "2026-12-04",
   "versao": "0.07.0",
   "subfase": "B2",
   "tipo": "auditoria",
   "titulo": "Auditoria da 0.06.0 (máquina de desenvolvimento)",
   "feito": [
    "Rodei a verificação completa no main: tudo certo (10 partes, 4 puladas, 151 testes em 8 arquivos).",
    "Rodei o conferidor da máquina: ambiente certo (depois de '. B:/ferramentas/ambiente.ps1').",
    "Existe tudo o que o diário diz: versoes.toml, o guia de instalação, o instalador, o conferidor da máquina, a prova de compilação, o workflow ambiente.yml e as evidências (máquina limpa, captura da prova, 8 merges e a verificação final). A tag v0.06.0 aponta para o merge da B1.",
    "O 'pronto quando' da B1 foi medido: os 10 passos do guia numa máquina limpa simulada no Windows (evidencias-0.06.0/maquina-limpa-windows.md)."
   ],
   "verificacao": "pwsh tools/verificar.ps1 e pwsh tools/verificar-ambiente.ps1 no main (1b2ab6b), em 04/12/2026.",
   "pendente": "Nenhum problema novo. Seguem as pendências da B1: Linux e macOS só no CI depois do push (com o dono) e as duas linhas da captação sem commit no main (guardadas de lado nos commits desta subfase).",
   "proximo": "Plano da 0.07.0 · B2 · Emuladores de referência."
  },
  {
   "data": "2026-12-04",
   "versao": "0.07.0",
   "subfase": "B2",
   "tipo": "decisão",
   "titulo": "O dono deu o 'pode ir' no plano da B2",
   "feito": [
    "Resposta do dono no chat: 'Pode ir', aceitando o plano como estava, com as duas propostas.",
    "Snapshot 'agenda carregada': a B2 deixa pronto o comando que salva e volta a qualquer snapshot com nome e reserva o nome; a B3 cria esse snapshot quando a agenda fictícia existir.",
    "Download: a imagem do Android 10 sem serviços do Google (AOSP x86_64), do site oficial do Google, fora da pasta do projeto."
   ],
   "verificacao": "Resposta do dono no chat, em 04/12/2026, sobre docs/fases/plano-0.07.0-B2-emuladores.md.",
   "pendente": "O ADR-0025 (versão mínima Android 10) entra 'proposto' e espera a aprovação do dono na entrega.",
   "proximo": "Etapa 1 do plano: o ADR-0025."
  },
  {
   "data": "2026-12-04",
   "versao": "0.07.0",
   "subfase": "B2",
   "tipo": "decisão",
   "titulo": "Os perfis de 16 GB ficam como limitação nesta máquina",
   "feito": [
    "Achado: no Windows, o emulador reserva toda a memória do perfil de uma vez na memória virtual (RAM + arquivo de paginação de 16 GB). O perfil de 16 GB precisa de uns 18 GB livres; havia 14,7 GB. Sem espaço, o emulador fecha calado logo ao ligar.",
    "Perguntei ao dono: aumentar o arquivo de paginação, fechar programas ou deixar como limitação. Resposta do dono: 'Deixar como limitação'.",
    "O script passa a avisar antes (quanto precisa e quanto há) e o 'criar todos' pula só o perfil que não cabe."
   ],
   "verificacao": "Resposta do dono no chat, em 04/12/2026. Medido com Get-CimInstance Win32_OperatingSystem (FreeVirtualMemory).",
   "pendente": "O 'pronto quando' fica provado só nos dois perfis de 4 GB; os de 16 GB ficam como pendência no relatório, para quando houver memória virtual (paginação maior ou outra máquina).",
   "proximo": "Medir do zero os perfis que cabem e seguir o plano."
  },
  {
   "data": "2026-12-07",
   "versao": "0.07.0",
   "subfase": "B2",
   "tipo": "decisão",
   "titulo": "Trocar o AEHD pelo hipervisor do Windows (WHPX), por causa dos travamentos",
   "feito": [
    "O computador do dono travou de vez (só voltou reiniciando na mão). O Windows registrou um desligamento inesperado às 13:04:56 de 07/12/2026, sem tela azul (Kernel-Power 41, BugcheckCode 0), 7 segundos depois de o 'emuladores.ps1 provar' ligar o lm-android10-4gb pelo snapshot. O provável culpado é o AEHD 2.2, o driver de aceleração do Google, que o Google está aposentando.",
    "Antes disso, a medição do zero criou os dois perfis de 4 GB pelo script (Android 10 em 77 s e Android 16 em 283 s) e pulou os de 16 GB por falta de memória virtual (evidencias-0.07.0/medicoes.md).",
    "Perguntei ao dono: trocar pelo WHPX, manter o AEHD ou parar a medição. Resposta do dono: 'Trocar pelo WHPX'. Ele também disse que o A71 está ligado ao computador se for preciso e que pode reinstalar programas."
   ],
   "verificacao": "Registro de eventos do Windows (System: Kernel-Power 41 e EventLog 6008) e emulator -accel-check ('AEHD (version 2.2) is installed and usable').",
   "pendente": "O dono liga a 'Plataforma do Hipervisor do Windows' como administrador e reinicia; depois eu desligo o AEHD, confiro com 'emulator -accel-check' e refaço a medição, um emulador por vez. O passo 6 do guia de instalação muda.",
   "proximo": "Ligar o WHPX e medir de novo."
  },
  {
   "data": "2026-12-07",
   "versao": "0.07.0",
   "subfase": "B2",
   "tipo": "andamento",
   "titulo": "B2 entregue para a revisão do dono",
   "feito": [
    "ADR-0025 (versão mínima Android 10), proposto.",
    "Os 4 perfis em tools/emuladores/perfis.toml (Android 10 sem Google e Android 16 com Play Store, 4 GB e 16 GB) e as imagens fixadas no versoes.toml.",
    "O script tools/emuladores/emuladores.ps1 (criar, subir, limpar, salvar, parar, apagar, listar, provar), com proteções de memória e sem estatísticas nem relatório de falha para o Google.",
    "A nota docs/guias/limites-do-emulador.md, o guia de instalação (passo 6 com o WHPX e passo 11 novo), o aviso do AEHD no verificar-ambiente.ps1 e os documentos.",
    "O dono trocou o AEHD pelo WHPX depois do travamento de 13:04; com o WHPX, nada mais travou."
   ],
   "verificacao": "Pronto quando medido do zero (apagar todos, criar todos, provar) às 13:49 de 07/12/2026: os 2 perfis de 4 GB passaram (sobem pelo snapshot em 3 e 6 s e voltam ao limpo em 8 e 7 s); os de 16 GB foram pulados (o computador tem 15,7 GB de RAM). Verificação completa: tudo certo, 183 testes em 10 arquivos; 4 merges de etapa pelo gancho. Evidências em docs/fases/evidencias-0.07.0/.",
   "pendente": "Aprovação do ADR-0025 pelo dono. Perfis de 16 GB só num computador com 20 GB ou mais de RAM. O snapshot agenda-carregada é da B3. As linhas da captação seguem sem commit.",
   "proximo": "Aprovação do dono, merge no main e tag v0.07.0."
  },
  {
   "data": "2026-12-07",
   "versao": "0.07.0",
   "subfase": "B2",
   "tipo": "decisão",
   "titulo": "O dono aprovou a B2, o ADR-0025, o merge e a tag",
   "feito": [
    "Resposta do dono no chat: 'Aprovo, pode fechar', à pergunta 'Aprova o ADR-0025 e a B2 para merge e tag?'.",
    "ADR-0025 (versão mínima Android 10) passa de proposto a aceito; a tarefa 1 da B2 fica feita."
   ],
   "verificacao": "Relatório docs/fases/relatorio-0.07.0.md e as evidências em docs/fases/evidencias-0.07.0/. tools/qualidade/decisoes.py passa com o ADR aceito.",
   "pendente": "O push do main e da tag fica com o dono.",
   "proximo": "Merge no main e tag v0.07.0."
  },
  {
   "data": "2026-12-07",
   "versao": "0.07.0",
   "subfase": "B2",
   "tipo": "entrega",
   "titulo": "Emuladores de referência",
   "feito": [
    "ADR-0025 aceito: a versão mínima do app é o Android 10 (API 29); o que só existe do Android 11 em diante é opcional.",
    "Os 4 perfis em tools/emuladores/perfis.toml: Android 10 sem Google (AOSP) e Android 16 com a Play Store, cada um com 4 GB e 16 GB, tela do Galaxy A71; as imagens fixadas em versoes.toml ([android.imagens]).",
    "O script tools/emuladores/emuladores.ps1: criar (do zero, em pt-BR e no fuso de Brasília, com o snapshot aparelho-novo), subir, limpar (volta ao aparelho novo com um comando), salvar, parar, apagar, listar e provar; com proteções de memória e sem estatísticas nem relatório de falha para o Google.",
    "A nota docs/guias/limites-do-emulador.md; o guia de instalação com o WHPX (passo 6) e os emuladores (passo 11); o aviso do AEHD no verificar-ambiente.ps1; o instalador grava o ANDROID_AVD_HOME.",
    "Esta máquina: WHPX ligado e AEHD desativado (pelo dono, depois do travamento de 13:04 de 07/12); os dois emuladores de 4 GB em B:/ferramentas/avd.",
    "Merge no main aprovado pelo dono (passou pelo gancho com a verificação completa) e tag v0.07.0."
   ],
   "verificacao": "Pronto quando medido do zero em 07/12/2026: os 2 perfis de 4 GB criados pelo script (56 s e 154 s), sobem pelo snapshot (3 e 6 s) e voltam ao limpo com um comando (8 e 7 s). Verificação completa: tudo certo, 183 testes em 10 arquivos; 4 merges de etapa e o merge no main pelo gancho. Evidências em docs/fases/evidencias-0.07.0/.",
   "pendente": "Os perfis de 16 GB só num computador com 20 GB ou mais de RAM (limitação aceita pelo dono). O snapshot agenda-carregada é da B3. Linux e macOS sem prova. As linhas da captação seguem sem commit. O push fica com o dono.",
   "proximo": "0.08.0 · B3 · Dados fictícios"
  },
  {
   "data": "2026-12-07",
   "versao": "0.08.0",
   "subfase": "B3",
   "tipo": "auditoria",
   "titulo": "Auditoria da 0.07.0 (B2) antes da B3",
   "feito": [
    "Verificação completa no main (26b3c6d): tudo certo, 10 partes, 183 testes em 10 arquivos.",
    "Conferido que existe o que o diário diz: ADR-0025 aceito, tools/emuladores/ (perfis.toml, emuladores.ps1 e testes), a nota de limites, as evidências (medicoes.md, verificacao.md) e a tag v0.07.0 no merge 1ed9e0f.",
    "O pronto quando da B2 foi medido (medicoes.md): os 2 perfis de 4 GB passaram; os de 16 GB ficaram como limitação aceita pelo dono."
   ],
   "verificacao": "pwsh tools/verificar.ps1 no main, git tag --points-at 1ed9e0f e leitura do relatório e das evidências da 0.07.0.",
   "pendente": "Nenhum problema achado. As linhas da captação (docs/LEIA-ME.md e organizacao.md) seguem sem commit, como o dono deixou. O catálogo da B3 diz data/ficticio/, mas a pasta do ADR-0024 é data/ficticios/: a B3 usa a do ADR.",
   "proximo": "Escrever o plano da B3."
  },
  {
   "data": "2026-12-07",
   "versao": "0.08.0",
   "subfase": "B3",
   "tipo": "andamento",
   "titulo": "B3 entregue para a revisão do dono",
   "feito": [
    "Agenda (8 contatos, as duas Anas), conversas (recado que pede resposta, banco falso, grupo da família) e roteiro em data/ficticios/, todos com o prefixo LMFIC.",
    "O comando único tools/dados/ficticios.ps1 tudo <perfil>: volta ao aparelho novo, carrega a agenda, manda SMS e chamadas, confere e salva o snapshot agenda-carregada.",
    "26 testes novos (tools/dados/test_ficticios.py) e os documentos."
   ],
   "verificacao": "Pronto quando medido em 07/12/2026: tudo passou no Android 10 de 4 GB (30 s) e no Android 16 de 4 GB (77 s), com 8 contatos, 2 Anas distintas, 4 SMS e 2 chamadas conferidos no aparelho; o snapshot agenda-carregada liga em 3 s e confere. Verificação completa: tudo certo, 209 testes em 11 arquivos; 2 merges de etapa pelo gancho. Evidências em docs/fases/evidencias-0.08.0/.",
   "pendente": "Aprovação do dono para o merge e a tag. Só SMS recebido; grupo da família só no arquivo até a B4; no Android 16 a chamada é conferida só pela quantidade. As linhas da captação seguem sem commit.",
   "proximo": "Aprovação do dono, merge no main e tag v0.08.0."
  },
  {
   "data": "2026-12-07",
   "versao": "0.08.0",
   "subfase": "B3",
   "tipo": "decisão",
   "titulo": "O dono aprovou a B3, o merge e a tag",
   "feito": [
    "Resposta do dono no chat: 'Aprovo, pode fechar', à pergunta 'Aprova a B3 para o merge no main e a tag v0.08.0?'."
   ],
   "verificacao": "Relatório docs/fases/relatorio-0.08.0.md e as evidências em docs/fases/evidencias-0.08.0/.",
   "pendente": "O push do main e da tag fica com o dono.",
   "proximo": "Merge no main e tag v0.08.0."
  },
  {
   "data": "2026-12-07",
   "versao": "0.08.0",
   "subfase": "B3",
   "tipo": "entrega",
   "titulo": "Dados fictícios",
   "feito": [
    "data/ficticios/: agenda.json (8 contatos: Ana filha, Ana farmácia, Amanda, Marta esposa, João, Pedro, Lucas, Cida irmã), conversas.json (recado que pede resposta, recado da farmácia, banco falso, grupo da família) e roteiro.json (SMS e 2 chamadas perdidas), tudo com o prefixo LMFIC e números do bloco +55 14 9 0000-0xxx.",
    "tools/dados/ficticios.ps1 e ficticios.py: o comando único 'tudo <perfil>' volta ao aparelho novo, carrega a agenda pelo provedor de contatos, manda SMS e chamadas pelo console, confere o aparelho e salva o snapshot agenda-carregada.",
    "26 testes (test_ficticios.py), os JSON no REUSE.toml e os documentos (LEIA-ME, organização, limites do emulador).",
    "Merge no main aprovado pelo dono (passou pelo gancho com a verificação completa) e tag v0.08.0."
   ],
   "verificacao": "Pronto quando medido em 07/12/2026: tudo passou no Android 10 de 4 GB (30 s) e no Android 16 de 4 GB (77 s), conferindo 8 contatos, 2 Anas distintas, 4 SMS e 2 chamadas; o agenda-carregada liga em 3 s e confere. Verificação completa: tudo certo, 209 testes em 11 arquivos; 2 merges de etapa e o merge no main pelo gancho. Evidências em docs/fases/evidencias-0.08.0/.",
   "pendente": "Só SMS recebido e sem acento. O grupo da família fica no arquivo até a B4. No Android 16 a chamada é conferida só pela quantidade. Perfis de 16 GB fora deste computador. As linhas da captação seguem sem commit. O push fica com o dono.",
   "proximo": "0.09.0 · B4 · Apps-alvo no emulador"
  }
 ]
};
