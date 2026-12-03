// Catálogo fixo das 109 subfases (A a U, sem Q), tirado do "Checklist de execução" de 25/11/2026.
// NÃO edite à mão para registrar progresso: o progresso vai em andamento.js.
// Só mude este arquivo quando o dono aprovar uma mudança no roteiro (e registre no diário).
// Para achar uma subfase sem ler tudo:  rg -n '"id": "C2"' acompanhamento/catalogo.js
window.CATALOGO = {
 "fonte": "originais/impressao/1 - Documento de Projeto.pdf (o arquivo com esse nome contém, na verdade, o Checklist de execução)",
 "gerado": "2026-12-03",
 "etapas": {
  "A": {
   "nome": "Fundação e governança do repositório",
   "portao": "CI completo em todo PR e as 37 perguntas com issue aberta.",
   "fase": "Fase 0",
   "resumo": "Fase 0. Deixa o projeto pronto para receber código, dados e pessoas sem dúvida sobre licença, regras ou decisões. Portão: CI completo em todo PR e as 37 perguntas com issue aberta."
  },
  "B": {
   "nome": "Ambiente de desenvolvimento e emulador com dados fictícios",
   "portao": "ambiente recriado do zero por um comando.",
   "fase": "Fase 0",
   "resumo": "Fase 0. Qualquer pessoa recria, num comando, o mesmo emulador com a mesma agenda de duas Anas. Portão: ambiente recriado do zero por um comando."
  },
  "C": {
   "nome": "App Android base",
   "portao": "cada executor e o diário passam em teste no emulador.",
   "fase": "Fase 0",
   "resumo": "Fase 0. O esqueleto do app que escuta, age e registra, ainda sem IA. Portão: cada executor e o diário passam em teste no emulador."
  },
  "D": {
   "nome": "Percurso da Ana por texto",
   "portao": "o percurso completo por texto, 20 de 20.",
   "fase": "Fase 0",
   "resumo": "Fase 0. O primeiro trabalho sugerido no relatório: de \"avisa a Ana que eu chego às seis\" até o envio e a correção para sete, digitando o pedido. Portão 0: o percurso completo por texto, 20 de 20."
  },
  "E": {
   "nome": "Privacidade, segurança e LGPD",
   "portao": "RIPD aprovado e zero achado grave antes dos ensaios (R) e do lançamento (U).",
   "fase": "Contínua, desde a fase 0",
   "resumo": "Contínua, desde a fase 0. A LGPD pede proteção desde a concepção (art. 46, § 2º) e trata dado biométrico e de saúde como sensível (art. 5º, II); por isso esta etapa vem antes de qualquer gravação de fala. Portão: RIPD aprovado e zero achado grave antes dos ensaios (R) e do lançamento (U)."
  },
  "F": {
   "nome": "Ferramentas de dados e treino",
   "portao": "um modelo de teste treina, avalia e roda no celular pelo mesmo pipeline.",
   "fase": "Fases 0 e 1",
   "resumo": "Fases 0 e 1. A fábrica dos modelos: dados versionados, treino reproduzível no PC, avaliação e exportação para o celular. Começa junto com B e C, porque o treino da fala é o trabalho mais longo do projeto. Portão: um modelo de teste treina, avalia e roda no celular pelo mesmo pipeline."
  },
  "G": {
   "nome": "Detector de fala e captação",
   "portao": "detector próprio integrado, com consumo zero de tela apagada.",
   "fase": "Fase 1",
   "resumo": "Fase 1. Saber quando alguém fala e quando terminou, gastando pouco. Portão: detector próprio integrado, com consumo zero de tela apagada."
  },
  "H": {
   "nome": "Reconhecimento de fala",
   "portao": "percurso da Ana por voz gravada, 20 de 20.",
   "fase": "Fase 1",
   "resumo": "Fase 1. O modelo mais difícil do projeto: português falado, nomes próprios, pausas e autocorreções, feito do zero. Está no caminho crítico. Portão: percurso da Ana por voz gravada, 20 de 20."
  },
  "I": {
   "nome": "Verificação do titular e endereçamento",
   "portao": "percurso da Ana por voz gravada no emulador, e a visita não dispara nada.",
   "fase": "Fase 1",
   "resumo": "Fase 1. Agir só quando a voz é do titular e quando ele fala com o celular, não com a esposa. Portão 1: percurso da Ana por voz gravada no emulador, e a visita não dispara nada."
  },
  "J": {
   "nome": "Interpretação e planejador",
   "portao": "zero campo inventado e zero envio sem confirmação.",
   "fase": "Fase 2",
   "resumo": "Fase 2. Trocar o intérprete por regras pelo modelo próprio e decidir, tarefa por tarefa, o que executa direto e o que confirma. Está no caminho crítico. Portão: zero campo inventado e zero envio sem confirmação."
  },
  "K": {
   "nome": "Tradutor e operador de tela, verificação de resultado",
   "portao": "as 10 cenas de aceitação passam no emulador.",
   "fase": "Fase 2",
   "resumo": "Fase 2. O modelo próprio que lê a tela (árvore de acessibilidade e imagem), age e prova o resultado. Portão 2: as 10 cenas de aceitação passam no emulador."
  },
  "L": {
   "nome": "Voz da assistente (TTS) e diálogo falado",
   "portao": "regras de saída de áudio 100% cumpridas e voz aprovada por ouvintes idosos.",
   "fase": "Fase 2",
   "resumo": "Fase 2. Uma voz própria e natural, que fala devagar quando pedem e sabe quando ficar calada. Portão: regras de saída de áudio 100% cumpridas e voz aprovada por ouvintes idosos."
  },
  "M": {
   "nome": "Memória pessoal",
   "portao": "a cena \"aprender e esquecer\" passa e apagar não deixa resto.",
   "fase": "Fase 2",
   "resumo": "Fase 2. Aprender a pessoa no aparelho e deixá-la ensinar, corrigir e esquecer do jeito que fala. Portão: a cena \"aprender e esquecer\" passa e apagar não deixa resto."
  },
  "N": {
   "nome": "Conversa local e portão externo",
   "portao": "zero dado pessoal não dito sai do celular.",
   "fase": "Fase 2",
   "resumo": "Fase 2. Conversa simples sem internet; consulta externa só com autorização e sem dado pessoal que a pessoa não disse. Portão: zero dado pessoal não dito sai do celular."
  },
  "O": {
   "nome": "Desempenho em 4 GB",
   "portao": "relatório 4 GB × 16 GB entregue e reserva de espaço decidida pelo autor.",
   "fase": "Fases 1 a 3",
   "resumo": "Fases 1 a 3. A bancada nasce cedo, com os primeiros modelos, e a otimização fecha na fase 3. A meta do documento de projeto é ficar em até ~600 MB residentes, com cada modelo carregado só na fase em que é útil. Está no caminho crítico. Portão: relatório 4 GB × 16 GB entregue e reserva de espaço decidida pelo autor."
  },
  "P": {
   "nome": "Aparelho real",
   "portao": "metas de tempo, RAM e bateria atingidas no aparelho de 4 GB.",
   "fase": "Fase 3",
   "resumo": "Fase 3. Microfone, latência e bateria só valem em hardware de verdade, ainda só com o time. Está no caminho crítico. Portão 3: metas de tempo, RAM e bateria atingidas no aparelho de 4 GB."
  },
  "R": {
   "nome": "Ensaios com pessoas",
   "portao": "as pessoas se sentem seguras e usariam no dia a dia, pelo critério de Q-25, com zero erro grave.",
   "fase": "Fase 4",
   "resumo": "Fase 4. Responde à pergunta do autor: \"Você se sentiu seguro e confiaria nisso para o seu dia a dia?\" Está no caminho crítico. Portão 4: as pessoas se sentem seguras e usariam no dia a dia, pelo critério de Q-25, com zero erro grave."
  },
  "S": {
   "nome": "Apps desconhecidos e redes sociais",
   "portao": "o autor aprova as tarefas novas pelo critério de Q-25.",
   "fase": "Fase 5, depois do portão 4",
   "resumo": "Fase 5, depois do portão 4. Operar apps que o projeto não ensinou, começando pelas redes sociais; bancos e compras continuam de fora. Portão: o autor aprova as tarefas novas pelo critério de Q-25."
  },
  "T": {
   "nome": "Sistema operacional próprio (condicional)",
   "portao": "decisão de seguir ou parar registrada.",
   "fase": "Fase 6",
   "resumo": "Fase 6. Só começa se uma função essencial provar que não cabe no Android comum: desbloqueio por voz, swap no armazenamento, controle fino de bateria ou widget fixo. Portão: decisão de seguir ou parar registrada."
  },
  "U": {
   "nome": "Documentação, comunidade e lançamento",
   "portao": "versão 1.0 publicada e instalável por um familiar seguindo só o guia.",
   "fase": "Contínua desde a fase 0: U1 a U3 correm o tempo todo",
   "resumo": "Contínua desde a fase 0: U1 a U3 correm o tempo todo. O lançamento (U4 a U6) espera o portão 4 e a auditoria E6. Q-25 decide se a 1.0 sai com o recorte essencial ou espera a etapa S. Portão: versão 1.0 publicada e instalável por um familiar seguindo só o guia."
  }
 },
 "subfases": [
  {
   "id": "A1",
   "etapa": "A",
   "titulo": "Repositório e licença",
   "objetivo": "criar o repositório público com licença decidida e estrutura de pastas estável.",
   "tarefas": [
    "Criar o repositório público e proteger a branch principal (revisão obrigatória, sem push direto).",
    "Registrar a licença escolhida em LICENSE e o cabeçalho SPDX em cada arquivo, no padrão REUSE.",
    "Criar as pastas app/, core/, feature/, ml/ (treino), runtime/ (execução no celular), tools/, docs/ e data/ (só manifestos, nunca áudio).",
    "Escrever o README com a visão em três frases e o primeiro recorte.",
    "Criar uma checagem de commit que barra áudio, contatos reais e chaves."
   ],
   "entregaveis": "repositório público, LICENSE, README, estrutura de pastas.",
   "pronto": "reuse lint passa sem erro e um commit de teste com um.wav é barrado.",
   "depende": [],
   "perguntas": [
    "Q-17",
    "Q-19"
   ],
   "versao": "0.01.0",
   "fase": "0"
  },
  {
   "id": "A2",
   "etapa": "A",
   "titulo": "Regras de contribuição",
   "objetivo": "dizer a quem chega como contribuir e como se comportar.",
   "tarefas": [
    "Escrever CONTRIBUTING.md em português: como abrir issue, propor mudança e rodar os testes.",
    "Adotar um código de conduta (Contributor Covenant) com um contato para denúncias.",
    "Exigir a certificação de origem (DCO, linha Signed-off-by ) e checar no PR.",
    "Criar modelos de issue (erro, ideia, ensaio) e de PR com itens de privacidade.",
    "Escrever GOVERNANCE.md : o autor decide comportamento, dados e escopo; quem revisa o quê."
   ],
   "entregaveis": "CONTRIBUTING.md, CODE_OF_CONDUCT.md, GOVERNANCE.md, modelos de issue e PR.",
   "pronto": "um PR de teste sem Signed-off-by é bloqueado e um assinado passa.",
   "depende": [
    "A1"
   ],
   "perguntas": [
    "Q-19"
   ],
   "versao": "0.02.0",
   "fase": "0"
  },
  {
   "id": "A3",
   "etapa": "A",
   "titulo": "Integração contínua e qualidade",
   "objetivo": "todo PR roda build, testes e análises antes de entrar.",
   "tarefas": [
    "Configurar o CI com setup-gradle, cache e validação do Gradle Wrapper.",
    "Rodar lint do Android, formatação e testes de unidade em todo PR.",
    "Rodar testes instrumentados em emulador no CI (Gradle Managed Devices ou emulator-runner).",
    "Rodar em jobs separados os testes do treino (Python) e do runtime (C++).",
    "Ativar o OpenSSF Scorecard, alertas de dependências vulneráveis e versões fixas das actions.",
    "Mostrar o estado do CI no README."
   ],
   "entregaveis": "workflows de CI, relatório de testes por PR, Scorecard ativo.",
   "pronto": "10 PRs seguidos rodam o pipeline completo e um teste quebrado de propósito bloqueia o merge.",
   "depende": [
    "A1"
   ],
   "perguntas": [
    "Q-17"
   ],
   "versao": "0.03.0",
   "fase": "0"
  },
  {
   "id": "A4",
   "etapa": "A",
   "titulo": "Registro de decisões e rastreio",
   "objetivo": "cada decisão tem registro, dono e ligação com o questionário.",
   "tarefas": [
    "Criar docs/decisoes/ com um modelo de ADR (contexto, decisão, consequências).",
    "Abrir uma issue com rótulo decisão-do-autor para cada pergunta, de Q-01 a Q-37.",
    "Registrar como ADR as decisões fixas: IA do zero, local primeiro, confirmação antes de enviar.",
    "Montar um quadro com as etapas A a U e as subfases deste checklist.",
    "Combinar o rito: cada portão gera um relatório curto de limitações para o autor."
   ],
   "entregaveis": "pasta de ADRs, 37 issues de decisão, quadro do projeto.",
   "pronto": "as 37 perguntas têm issue e as 3 decisões fixas têm ADR aprovado pelo autor.",
   "depende": [
    "A1"
   ],
   "perguntas": [],
   "versao": "0.04.0",
   "fase": "0"
  },
  {
   "id": "E1",
   "etapa": "E",
   "titulo": "Política de dados de desenvolvimento",
   "objetivo": "decidir que dados entram no projeto antes de coletar qualquer um.",
   "tarefas": [
    "Escrever a regra base: só dados fictícios no emulador e nenhum dado real no repositório.",
    "Definir as regras para bases de fala abertas: licença conferida e origem registrada.",
    "Definir as regras para fala de voluntários: consentimento, guarda, prazo e apagamento.",
    "Revisar com o autor e registrar em ADR."
   ],
   "entregaveis": "política de dados de desenvolvimento.",
   "pronto": "a política está aprovada pelo autor e o CI barra arquivo fora dela.",
   "depende": [
    "A4"
   ],
   "perguntas": [
    "Q-13",
    "Q-15",
    "Q-18"
   ],
   "versao": "0.05.0",
   "fase": "contínua"
  },
  {
   "id": "B1",
   "etapa": "B",
   "titulo": "Máquina de desenvolvimento",
   "objetivo": "fixar as versões das ferramentas para todos compilarem igual.",
   "tarefas": [
    "Fixar num arquivo do repositório as versões de JDK, Android SDK, NDK, Gradle e Python.",
    "Escrever o guia de instalação para Windows, Linux e macOS.",
    "Criar o script tools/verificar-ambiente, que confere versões e aceleração do emulador.",
    "Seguir o guia numa máquina limpa e corrigir cada passo que falhar."
   ],
   "entregaveis": "arquivo de versões, guia de instalação, script de verificação.",
   "pronto": "um contribuidor novo compila o app numa máquina limpa seguindo só o guia.",
   "depende": [
    "A1"
   ],
   "perguntas": [
    "Q-17"
   ],
   "versao": "0.06.0",
   "fase": "0"
  },
  {
   "id": "B2",
   "etapa": "B",
   "titulo": "Emuladores de referência",
   "objetivo": "ter perfis que imitam um aparelho de 4 GB e um de 16 GB.",
   "tarefas": [
    "Propor ao autor a versão mínima do Android e registrar em ADR.",
    "Definir os AVDs: versão mínima e versão atual, cada uma com 4 GB e 16 GB de RAM.",
    "Escolher imagens com e sem serviços Google e anotar o motivo.",
    "Versionar a configuração dos AVDs (Gradle Managed Devices ou arquivos de configuração).",
    "Criar snapshots \"aparelho novo\" e \"agenda carregada\".",
    "Documentar o que o emulador não reproduz: latência real, microfone e bateria."
   ],
   "entregaveis": "configurações de AVD, snapshots, nota de limites do emulador.",
   "pronto": "os 4 perfis sobem do zero por script e voltam ao snapshot limpo com um comando.",
   "depende": [
    "B1"
   ],
   "perguntas": [
    "Q-29"
   ],
   "versao": "0.07.0",
   "fase": "0"
  },
  {
   "id": "B3",
   "etapa": "B",
   "titulo": "Dados fictícios",
   "objetivo": "montar a agenda e as conversas de teste sem nenhum dado real.",
   "tarefas": [
    "Escrever a agenda fictícia versionada: Ana (filha), Ana (farmácia), Amanda, esposa, João, Pedro, Lucas e irmã.",
    "Criar o script que carrega os contatos pelo provedor de contatos do Android.",
    "Gerar SMS e chamadas de entrada pelo console do emulador ( sms send, gsm call ).",
    "Criar conversas com histórico: recado que pede resposta, grupo da família, notificação bancária falsa.",
    "Marcar todo dado fictício com um prefixo que nunca aparece em dado real."
   ],
   "entregaveis": "data/ficticio/agenda.json, scripts de carga, roteiro de SMS e chamadas.",
   "pronto": "um comando carrega agenda e conversas, e um teste automático confirma as duas Anas distintas.",
   "depende": [
    "B2"
   ],
   "perguntas": [],
   "versao": "0.08.0",
   "fase": "0"
  },
  {
   "id": "B4",
   "etapa": "B",
   "titulo": "Apps-alvo no emulador",
   "objetivo": "instalar e preparar os apps do primeiro recorte.",
   "tarefas": [
    "Listar os apps-alvo e a versão de cada um: WhatsApp, Mensagens, Telefone, Câmera, Relógio e Galeria.",
    "Preparar contas de teste do WhatsApp com números dedicados, nunca de pessoas reais.",
    "Documentar como trocar a versão de um app para testar mudanças de interface.",
    "Criar um segundo emulador que faz o papel do destinatário e confirma o recebimento.",
    "Ler os termos de uso de cada app que afetam a automação e anotar riscos."
   ],
   "entregaveis": "lista de apps e versões, contas de teste, emulador destinatário.",
   "pronto": "uma mensagem enviada à mão do emulador A chega ao emulador B, por WhatsApp e por SMS.",
   "depende": [
    "B2",
    "B3"
   ],
   "perguntas": [],
   "versao": "0.09.0",
   "fase": "0"
  },
  {
   "id": "B5",
   "etapa": "B",
   "titulo": "Automação do ambiente",
   "objetivo": "subir, resetar e gravar o ambiente sem passos manuais.",
   "tarefas": [
    "Criar tools/ambiente up|reset|down, que sobe emuladores, carrega dados e abre os apps.",
    "Gravar tela e logs de cada execução ( screenrecord do console, logcat).",
    "Simular rede: dados desligados, rede lenta e volta da conexão.",
    "Rodar o reset no CI e comparar o estado inicial com o esperado."
   ],
   "entregaveis": "script do ambiente, gravações e logs por execução.",
   "pronto": "3 resets seguidos produzem o mesmo estado inicial, conferido por teste.",
   "depende": [
    "A3",
    "B3",
    "B4"
   ],
   "perguntas": [],
   "versao": "0.10.0",
   "fase": "0"
  },
  {
   "id": "C1",
   "etapa": "C",
   "titulo": "Esqueleto modular",
   "objetivo": "separar o app em módulos que espelham a arquitetura.",
   "tarefas": [
    "Criar os módulos app, core:acessibilidade, core:audio, core:executores, core:diario, core:memoria, core:politica e feature:configuracao.",
    "Criar build-logic com convenções de Gradle compartilhadas.",
    "Definir as interfaces entre módulos (pedido, plano, ação, resultado) antes de implementar.",
    "Criar os sabores demo (dados fictícios) e real ; o demo nunca lê a agenda verdadeira.",
    "Testar as interfaces com dublês de teste, sem bibliotecas de mock."
   ],
   "entregaveis": "projeto multi-módulo compilando, interfaces documentadas.",
   "pronto": "o app compila no CI, cada módulo tem ao menos um teste e o grafo de módulos não tem ciclo.",
   "depende": [
    "A3",
    "B1"
   ],
   "perguntas": [
    "Q-17"
   ],
   "versao": "0.11.0",
   "fase": "0"
  },
  {
   "id": "E2",
   "etapa": "E",
   "titulo": "Inventário de dados e bases legais",
   "objetivo": "saber cada dado tratado, onde fica, por quanto tempo e com que base legal.",
   "tarefas": [
    "Listar os dados do app: perfil de voz, áudio, transcrições, apelidos, canais, ritmo, rotinas, diário e notificações.",
    "Anotar para cada um: finalidade, local, criptografia, prazo e como apagar.",
    "Marcar como sensível a voz (biometria) e qualquer dado de saúde dito na configuração.",
    "Definir a base legal de cada tratamento; para dado sensível, consentimento específico e destacado (art. 11, I).",
    "Definir quem é o controlador em cada cenário: uso pessoal no aparelho e ensaios do projeto."
   ],
   "entregaveis": "inventário de dados com bases legais.",
   "pronto": "cada campo que o app guarda aparece no inventário, conferido em revisão de código.",
   "depende": [
    "E1",
    "C1"
   ],
   "perguntas": [
    "Q-13",
    "Q-14"
   ],
   "versao": "0.12.0",
   "fase": "contínua"
  },
  {
   "id": "E3",
   "etapa": "E",
   "titulo": "Controles técnicos",
   "objetivo": "proteger os dados no aparelho por padrão.",
   "tarefas": [
    "Criptografar memória e diário com chave não exportável no Android Keystore.",
    "Bloquear a rede por padrão; só o portão externo sai, depois de um \"sim\".",
    "Pedir só as permissões do inventário e revisar a cada versão.",
    "Tirar os dados da assistente do backup automático na nuvem, salvo escolha explícita.",
    "Conferir o app contra a OWASP MASVS (armazenamento, rede, plataforma, privacidade)."
   ],
   "entregaveis": "controles implementados, relatório MASVS.",
   "pronto": "a captura de tráfego mostra zero conexão fora do portão externo em 100 pedidos de teste.",
   "depende": [
    "E2",
    "C1"
   ],
   "perguntas": [
    "Q-13"
   ],
   "versao": "0.13.0",
   "fase": "contínua"
  },
  {
   "id": "C2",
   "etapa": "C",
   "titulo": "Serviço de acessibilidade",
   "objetivo": "ler a árvore da tela e agir nela.",
   "tarefas": [
    "Declarar o AccessibilityService com os eventos e capacidades mínimos.",
    "Ler a árvore da janela ativa e exportá-la num formato próprio (texto, papel, posição, ações).",
    "Executar ações: tocar num nó, gesto, voltar, início e rolar.",
    "Capturar a tela só sob demanda, quando a árvore não bastar.",
    "Marcar o serviço como ferramenta de acessibilidade ( isAccessibilityTool ) e escrever a justificativa.",
    "Testar com o TalkBack ligado ao mesmo tempo, sem conflito."
   ],
   "entregaveis": "serviço funcionando, exportador da árvore, executor de gestos.",
   "pronto": "o serviço abre o WhatsApp, entra na conversa da Ana (filha) e lê o último texto em 20 de 20 execuções.",
   "depende": [
    "C1",
    "B4"
   ],
   "perguntas": [
    "Q-01"
   ],
   "versao": "0.14.0",
   "fase": "0"
  },
  {
   "id": "C3",
   "etapa": "C",
   "titulo": "Permissões e configuração inicial",
   "objetivo": "guiar a configuração uma vez, com a ajuda de um familiar.",
   "tarefas": [
    "Listar cada permissão e o motivo em linguagem simples.",
    "Criar o fluxo: acessibilidade, microfone, contatos, notificações, SMS e telefone.",
    "Incluir o passo das \"configurações restritas\" para instalação fora da Google Play.",
    "Usar botões grandes e leitura em voz alta em cada passo.",
    "Testar o fluxo com Accessibility Scanner, TalkBack e Switch Access."
   ],
   "entregaveis": "fluxo de configuração, tabela permissão → motivo.",
   "pronto": "uma pessoa de fora do time conclui a configuração no emulador sem ajuda do desenvolvedor, e o Scanner não aponta erro.",
   "depende": [
    "C1",
    "C2"
   ],
   "perguntas": [
    "Q-14",
    "Q-20",
    "Q-33"
   ],
   "versao": "0.15.0",
   "fase": "0"
  },
  {
   "id": "C4",
   "etapa": "C",
   "titulo": "Executores diretos",
   "objetivo": "fazer pelo sistema o que o Android já oferece pronto.",
   "tarefas": [
    "Criar alarme e cronômetro pelas intenções do relógio ( AlarmClock ), sem tela intermediária.",
    "Ligar para um número já resolvido.",
    "Tirar foto pela câmera do sistema.",
    "Abrir um app pelo nome.",
    "Enviar SMS pela API do sistema e comparar com o caminho pela tela.",
    "Definir o sinal que prova cada resultado: alarme na lista, chamada em curso, foto na galeria."
   ],
   "entregaveis": "módulo de executores, com sinal de verificação por ação.",
   "pronto": "cada executor passa num teste instrumentado que confere o sinal de resultado.",
   "depende": [
    "C1"
   ],
   "perguntas": [
    "Q-01",
    "Q-02"
   ],
   "versao": "0.16.0",
   "fase": "0"
  },
  {
   "id": "C5",
   "etapa": "C",
   "titulo": "Diário de ações",
   "objetivo": "registrar o que foi feito para nunca enviar duas vezes.",
   "tarefas": [
    "Definir o registro: pedido, plano, ação, sinal observado e resultado (enviada, aguardando, rascunho, falhou, incerta).",
    "Gravar localmente, com criptografia e prazo de retenção configurável.",
    "Consultar \"isso já foi feito?\" antes de qualquer envio repetido.",
    "Exportar o diário de um ensaio, só com dados fictícios, para análise."
   ],
   "entregaveis": "módulo de diário, consulta de duplicidade, exportador de ensaio.",
   "pronto": "todo envio repetido de propósito é detectado nos testes de duplicidade.",
   "depende": [
    "C1",
    "E3"
   ],
   "perguntas": [
    "Q-13"
   ],
   "versao": "0.17.0",
   "fase": "0"
  },
  {
   "id": "C6",
   "etapa": "C",
   "titulo": "Ciclo da tela e do microfone",
   "objetivo": "dormir com a tela apagada e ficar atenta com a tela acesa.",
   "tarefas": [
    "Ouvir os eventos de tela acesa, tela apagada e desbloqueio.",
    "Com a tela apagada, desligar o microfone e parar todo processo da assistente.",
    "Com a tela acesa, iniciar o serviço de microfone em primeiro plano, dentro das regras do Android.",
    "Ceder o microfone a ligações e gravações e retomar depois.",
    "Implementar \"para de ouvir\" e a retomada ao apagar e acender a tela.",
    "Criar um widget simples na tela inicial que mostra o estado da escuta."
   ],
   "entregaveis": "máquina de estados da escuta, widget.",
   "pronto": "em 50 ciclos de apagar e acender, o microfone nunca fica ligado com a tela apagada (pelo log e pelo indicador do sistema).",
   "depende": [
    "C1"
   ],
   "perguntas": [
    "Q-03",
    "Q-04",
    "Q-27"
   ],
   "versao": "0.18.0",
   "fase": "0"
  },
  {
   "id": "D1",
   "etapa": "D",
   "titulo": "Esquema do pedido",
   "objetivo": "definir a forma de um pedido entendido, antes de qualquer modelo.",
   "tarefas": [
    "Definir os objetivos (mandar, ligar, alarme, cronômetro, foto, abrir, ler, corrigir, cancelar), os campos e as tarefas múltiplas.",
    "Definir o estado do rascunho: destinatário, canal, texto e pendências.",
    "Escrever 50 pedidos de exemplo em português falado, com pausas e autocorreções, e o resultado esperado de cada um.",
    "Versionar o esquema e os exemplos como teste de regressão."
   ],
   "entregaveis": "esquema versionado, 50 exemplos anotados.",
   "pronto": "o autor revisa e aprova os 50 exemplos.",
   "depende": [
    "A4"
   ],
   "perguntas": [
    "Q-12"
   ],
   "versao": "0.19.0",
   "fase": "0"
  },
  {
   "id": "D2",
   "etapa": "D",
   "titulo": "Intérprete provisório por regras",
   "objetivo": "destravar o percurso com um intérprete simples, escrito pelo projeto, enquanto o modelo não existe.",
   "tarefas": [
    "Escrever regras para os pedidos do recorte, sem nenhum modelo pronto de terceiros.",
    "Tirar só a moldura do pedido: \"avisa a Ana que eu chego às seis\" vira \"Eu chego às seis\".",
    "Resolver \"minha filha\" e \"minha esposa\" pela agenda fictícia, no aparelho.",
    "Perguntar quando houver duas Anas, pela distinção mais fácil de dizer.",
    "Marcar como pendente todo campo que faltar, sem supor."
   ],
   "entregaveis": "intérprete por regras, com testes.",
   "pronto": "acerta ao menos 45 dos 50 exemplos de D1 e nunca preenche um campo que não foi dito.",
   "depende": [
    "D1"
   ],
   "perguntas": [
    "Q-08",
    "Q-12"
   ],
   "versao": "0.20.0",
   "fase": "0"
  },
  {
   "id": "D3",
   "etapa": "D",
   "titulo": "Operador de tela versão 0",
   "objetivo": "levar o texto até o botão de enviar, lendo a árvore de acessibilidade.",
   "tarefas": [
    "Mapear à mão o caminho no WhatsApp: abrir, buscar o contato, abrir a conversa, escrever.",
    "Mapear o mesmo caminho no app de SMS.",
    "Parar antes de tocar em enviar e esperar a confirmação.",
    "Detectar desvios (tela inesperada, contato não achado) e parar com explicação."
   ],
   "entregaveis": "roteiros de operação para WhatsApp e SMS.",
   "pronto": "chega ao botão de enviar da Ana certa em 20 de 20 execuções, sem tocar nele.",
   "depende": [
    "C2",
    "B4"
   ],
   "perguntas": [
    "Q-01"
   ],
   "versao": "0.21.0",
   "fase": "0"
  },
  {
   "id": "D4",
   "etapa": "D",
   "titulo": "Confirmação, envio e correção",
   "objetivo": "fechar o ciclo da mensagem com confirmação e os cinco resultados.",
   "tarefas": [
    "Mostrar destinatário, canal e texto; aceitar \"pode\", \"pera, é às sete\" e \"deixa pra lá\" digitados.",
    "Atualizar o rascunho com a correção e pedir nova confirmação.",
    "Reconhecer o resultado: enviada, aguardando conexão, rascunho, falhou ou incerta.",
    "Corrigir depois do envio sem nova confirmação: editar se o app deixar; se não, mandar \"às sete*\".",
    "Consultar o diário antes de reenviar um pedido repetido.",
    "Tratar dois pedidos na mesma frase como duas tarefas, com resultados separados."
   ],
   "entregaveis": "fluxo de mensagem completo, por texto.",
   "pronto": "passam por texto as cenas de envio, correção (3 variantes), perda de conexão e pedido duplo, com zero envio sem confirmação.",
   "depende": [
    "D2",
    "D3",
    "C5"
   ],
   "perguntas": [
    "Q-06",
    "Q-07"
   ],
   "versao": "0.22.0",
   "fase": "0"
  },
  {
   "id": "D5",
   "etapa": "D",
   "titulo": "Registro do ensaio e portão 0",
   "objetivo": "provar o percurso e devolver ao autor o que se aprendeu.",
   "tarefas": [
    "Gravar em cada execução: pedido, interpretação, contato escolhido, telas vistas e resultado.",
    "Rodar o percurso completo 20 vezes seguidas a partir do snapshot limpo.",
    "Listar, passo a passo, o que foi local, o que dependeu do app e que sinal provou o resultado.",
    "Escrever o relatório de limitações para o autor antes de mudar qualquer comportamento."
   ],
   "entregaveis": "registros de ensaio, relatório do portão 0.",
   "pronto": "20 de 20 execuções concluídas e relatório aprovado pelo autor.",
   "depende": [
    "D4",
    "B5"
   ],
   "perguntas": [],
   "versao": "0.23.0",
   "fase": "0",
   "portao": "Portão 0"
  },
  {
   "id": "E4",
   "etapa": "E",
   "titulo": "Modelo de ameaças",
   "objetivo": "listar como alguém poderia abusar da assistente e como impedir.",
   "tarefas": [
    "Modelar ameaças: voz da TV ou gravação, visita dando ordem, app malicioso lendo dados, celular perdido.",
    "Ligar cada ameaça a um controle e a um teste.",
    "Revisar o modelo a cada nova capacidade (portão externo, redes sociais, sistema próprio)."
   ],
   "entregaveis": "modelo de ameaças versionado.",
   "pronto": "toda ameaça de severidade alta tem controle e teste automatizado.",
   "depende": [
    "E2"
   ],
   "perguntas": [
    "Q-24"
   ],
   "versao": "0.24.0",
   "fase": "contínua"
  },
  {
   "id": "F1",
   "etapa": "F",
   "titulo": "Bases de fala e licenças",
   "objetivo": "reunir as bases de fala em português que o projeto pode usar.",
   "tarefas": [
    "Levantar candidatas: Common Voice, Multilingual LibriSpeech (CC BY 4.0), CORAA e outras.",
    "Ler a licença de cada uma.",
    "O CORAA usa CC BY-NC-ND 4.0: checar se permite treinar modelos e se combina com a licença do projeto.",
    "Escrever uma ficha por base (datasheet): origem, licença, horas, falantes, sotaques e idades.",
    "Medir quanta fala de idosos existe nas bases e registrar a lacuna."
   ],
   "entregaveis": "fichas das bases, decisão de uso por base.",
   "pronto": "cada base usada tem ficha aprovada e licença compatível registrada em ADR.",
   "depende": [
    "E1"
   ],
   "perguntas": [
    "Q-15",
    "Q-18",
    "Q-19",
    "Q-35"
   ],
   "versao": "0.25.0",
   "fase": "1"
  },
  {
   "id": "F2",
   "etapa": "F",
   "titulo": "Versionamento de dados",
   "objetivo": "cada modelo sabe exatamente com que dados foi treinado.",
   "tarefas": [
    "Escolher a ferramenta de versionamento de dados (DVC ou equivalente) e onde guardar fora do Git.",
    "Criar manifestos com hash para treino, validação e teste.",
    "Separar os conjuntos por falante, para ninguém cair no treino e no teste ao mesmo tempo.",
    "Barrar no CI qualquer mudança no conjunto de teste sem revisão."
   ],
   "entregaveis": "dados versionados, manifestos.",
   "pronto": "um modelo antigo é retreinado a partir do manifesto e chega às mesmas métricas, com a diferença registrada.",
   "depende": [
    "F1",
    "A3"
   ],
   "perguntas": [
    "Q-18"
   ],
   "versao": "0.26.0",
   "fase": "1"
  },
  {
   "id": "F3",
   "etapa": "F",
   "titulo": "Pipeline de treino reproduzível",
   "objetivo": "treinar qualquer modelo do projeto com um comando.",
   "tarefas": [
    "Definir a estrutura ml/<modelo>/ : dados, arquitetura, treino, avaliação e exportação.",
    "Fixar sementes, versões e configuração em arquivo; registrar tudo de cada rodada.",
    "Rastrear experimentos: métricas, configuração e hash dos dados.",
    "Testar a infraestrutura separada do modelo: os dados chegam certos e a saída é igual no treino e na execução.",
    "Documentar o hardware mínimo de treino e o custo de cada rodada."
   ],
   "entregaveis": "pipeline de treino, registro de experimentos.",
   "pronto": "um modelo de brinquedo treina do zero com um comando em duas máquinas e chega às mesmas métricas dentro da tolerância.",
   "depende": [
    "F2"
   ],
   "perguntas": [
    "Q-16",
    "Q-17",
    "Q-18"
   ],
   "versao": "0.27.0",
   "fase": "1"
  },
  {
   "id": "F4",
   "etapa": "F",
   "titulo": "Avaliação e painel de métricas",
   "objetivo": "medir todos os modelos do mesmo jeito, sempre.",
   "tarefas": [
    "Definir as métricas: WER e CER (fala), EER (titular), acerto de objetivo e campos (interpretação), tarefa concluída (tela).",
    "Criar o painel que compara cada modelo novo com o anterior, por fatia.",
    "Barrar no CI a troca de modelo que piora o conjunto de teste.",
    "Publicar um cartão de modelo (model card) por versão."
   ],
   "entregaveis": "avaliação padronizada, painel, cartões de modelo.",
   "pronto": "todo modelo do repositório tem métricas no painel e cartão publicado.",
   "depende": [
    "F3"
   ],
   "perguntas": [
    "Q-25"
   ],
   "versao": "0.28.0",
   "fase": "1"
  },
  {
   "id": "F5",
   "etapa": "F",
   "titulo": "Exportação e execução no celular",
   "objetivo": "levar o modelo do PC ao celular sem perder qualidade sem saber.",
   "tarefas": [
    "Definir o formato de pesos do projeto, pronto para ser mapeado do armazenamento.",
    "Implementar a quantização e medir a perda de qualidade.",
    "Integrar ao app o runtime escolhido (pronto ou próprio).",
    "Testar que o modelo no celular dá a mesma saída do PC, dentro de uma tolerância definida.",
    "Medir tempo e RAM de cada modelo no emulador e registrar."
   ],
   "entregaveis": "formato de pesos, exportador, runtime integrado.",
   "pronto": "o modelo de brinquedo roda no emulador com saída igual à do PC, dentro da tolerância.",
   "depende": [
    "F3",
    "C1"
   ],
   "perguntas": [
    "Q-16",
    "Q-17",
    "Q-18"
   ],
   "versao": "0.29.0",
   "fase": "1"
  },
  {
   "id": "F6",
   "etapa": "F",
   "titulo": "Explorador de telas no emulador",
   "objetivo": "gerar dados de tela em escala, como o autor propôs.",
   "tarefas": [
    "Criar agentes que percorrem cada app-alvo e gravam árvore, imagem, ação e resultado.",
    "Rodar vários emuladores em paralelo, com várias versões de cada app.",
    "Descartar antes de guardar qualquer dado que não seja fictício.",
    "Rotular cada ação pelo efeito: tela mudou, falhou ou voltou."
   ],
   "entregaveis": "explorador, conjunto de telas versionado.",
   "pronto": "cada app-alvo tem todas as telas do percurso de referência gravadas em ao menos 2 versões do app.",
   "depende": [
    "B5",
    "C2",
    "F2"
   ],
   "perguntas": [],
   "versao": "0.30.0",
   "fase": "1"
  },
  {
   "id": "G1",
   "etapa": "G",
   "titulo": "Captação de áudio",
   "objetivo": "capturar áudio limpo e liberar o microfone na hora certa.",
   "tarefas": [
    "Capturar áudio no formato do projeto (taxa e canais) com o mínimo de cópias.",
    "Comparar as fontes de áudio do Android (reconhecimento de voz, comunicação) e registrar a melhor.",
    "Medir o nível de entrada para avisar de voz baixa, sem incentivar a pessoa a gritar.",
    "Ceder o microfone a chamadas e gravações e retomar sem perder o pedido pendente.",
    "Injetar áudio gravado como microfone do emulador, para testes repetíveis."
   ],
   "entregaveis": "módulo de captação, injeção de áudio para testes.",
   "pronto": "o mesmo arquivo injetado 10 vezes gera o mesmo áudio capturado, dentro da tolerância.",
   "depende": [
    "C6"
   ],
   "perguntas": [],
   "versao": "0.31.0",
   "fase": "1"
  },
  {
   "id": "G2",
   "etapa": "G",
   "titulo": "Conjunto de avaliação de fala e ruído",
   "objetivo": "ter áudios de teste com as condições que o autor pediu.",
   "tarefas": [
    "Montar cenas sonoras: TV, música, multidão, poucas pessoas conversando e silêncio.",
    "Incluir voz baixa, fala lenta, pausas longas e hesitações (\"é… é…\").",
    "Anotar à mão o início e o fim de cada fala.",
    "Separar os falantes de teste dos de treino."
   ],
   "entregaveis": "conjunto de avaliação anotado.",
   "pronto": "cada condição tem ao menos 30 minutos anotados e revisados por duas pessoas.",
   "depende": [
    "F2",
    "E1"
   ],
   "perguntas": [
    "Q-15"
   ],
   "versao": "0.32.0",
   "fase": "1",
   "precisa": "gravações anotadas por duas pessoas"
  },
  {
   "id": "G3",
   "etapa": "G",
   "titulo": "Modelo detector de fala",
   "objetivo": "treinar um detector próprio leve o bastante para ficar ligado sempre que a tela estiver acesa.",
   "tarefas": [
    "Definir a arquitetura pequena e o orçamento de CPU e RAM.",
    "Treinar pelo pipeline F3 e avaliar em G2: acerto por quadro e falsos alarmes por hora.",
    "Comparar com um detector simples por energia, como linha de base.",
    "Exportar e medir no emulador."
   ],
   "entregaveis": "detector v1, cartão de modelo.",
   "pronto": "supera a linha de base em todas as condições de G2 e cabe no orçamento definido.",
   "depende": [
    "F3",
    "F4",
    "G2"
   ],
   "perguntas": [
    "Q-16",
    "Q-21"
   ],
   "versao": "0.33.0",
   "fase": "1"
  },
  {
   "id": "G4",
   "etapa": "G",
   "titulo": "Fim de fala adaptativo",
   "objetivo": "não cortar quem fala devagar e não fazer esperar quem fala rápido.",
   "tarefas": [
    "Começar com cerca de 5 s de silêncio para encerrar o pedido.",
    "Aprender o ritmo de cada pessoa e ajustar o tempo, com limites mínimo e máximo.",
    "Não encerrar em pausas no meio da frase (\"manda pra Ana… que eu chego\").",
    "Testar com a fala lenta e as pausas longas de G2."
   ],
   "entregaveis": "regra de fim de fala adaptativa.",
   "pronto": "em G2, nenhum pedido com pausa no meio é cortado e a espera média cai depois da adaptação.",
   "depende": [
    "G3"
   ],
   "perguntas": [
    "Q-21",
    "Q-30"
   ],
   "versao": "0.34.0",
   "fase": "1"
  },
  {
   "id": "G5",
   "etapa": "G",
   "titulo": "Integração e consumo",
   "objetivo": "ligar o detector ao ciclo da escuta.",
   "tarefas": [
    "Ligar o detector com a tela acesa e desligá-lo com a tela apagada.",
    "Acordar os modelos pesados só quando houver fala.",
    "Medir CPU e bateria de uma hora de tela acesa com o detector ligado.",
    "Tocar a vibração própria de \"estou ouvindo\"."
   ],
   "entregaveis": "detector integrado, medição de consumo.",
   "pronto": "consumo próprio zero com a tela apagada e, com a tela acesa, dentro do orçamento de G3.",
   "depende": [
    "G4",
    "C6"
   ],
   "perguntas": [
    "Q-21"
   ],
   "versao": "0.35.0",
   "fase": "1"
  },
  {
   "id": "H1",
   "etapa": "H",
   "titulo": "Corpus de treino",
   "objetivo": "montar o corpus de treino a partir das bases liberadas em F1.",
   "tarefas": [
    "Normalizar áudio e texto: números, horários e abreviações.",
    "Equilibrar sotaques, sexo e idade dentro do possível.",
    "Aumentar os dados com o ruído de G2, eco e som de telefone.",
    "Gravar, com voluntários do time, frases com os nomes da agenda fictícia."
   ],
   "entregaveis": "corpus de treino versionado.",
   "pronto": "manifesto de treino fechado, com horas por sotaque e por faixa de idade registradas.",
   "depende": [
    "F1",
    "F2"
   ],
   "perguntas": [
    "Q-15",
    "Q-18"
   ],
   "versao": "0.36.0",
   "fase": "1"
  },
  {
   "id": "H2",
   "etapa": "H",
   "titulo": "Conjunto de teste do projeto",
   "objetivo": "medir o que importa para a persona, não só a média.",
   "tarefas": [
    "Gravar com voluntários do time pedidos do recorte, com nomes, pausas e \"manda pra Ana… não, pra Amanda\".",
    "Separar fatias: idosos, fala lenta, ruído, nomes próprios e autocorreções.",
    "Coletar fala de idosos e de pessoas com Parkinson só depois de E1 e com consentimento registrado.",
    "Transcrever à mão com um guia de transcrição e revisão dupla."
   ],
   "entregaveis": "conjunto de teste por fatias.",
   "pronto": "cada fatia tem o tamanho mínimo combinado e transcrição revisada.",
   "depende": [
    "E1",
    "F2"
   ],
   "perguntas": [
    "Q-15"
   ],
   "versao": "0.37.0",
   "fase": "1",
   "precisa": "voluntários do time gravando"
  },
  {
   "id": "H3",
   "etapa": "H",
   "titulo": "Modelo de reconhecimento v0",
   "objetivo": "treinar a primeira versão do zero e ter uma linha de base honesta.",
   "tarefas": [
    "Escolher a arquitetura pensando no orçamento do celular (tamanho e transcrição contínua).",
    "Treinar no corpus H1 pelo pipeline F3.",
    "Medir WER e CER por fatia de H2.",
    "Listar os erros mais comuns: nomes, números e palavras curtas."
   ],
   "entregaveis": "modelo v0, cartão de modelo, análise de erros.",
   "pronto": "WER por fatia publicado no painel e discutido com o autor.",
   "depende": [
    "H1",
    "H2",
    "F4"
   ],
   "perguntas": [
    "Q-16",
    "Q-25"
   ],
   "versao": "0.38.0",
   "fase": "1"
  },
  {
   "id": "H4",
   "etapa": "H",
   "titulo": "Nomes e vocabulário pessoal",
   "objetivo": "acertar os nomes que a pessoa usa.",
   "tarefas": [
    "Usar a agenda e os apelidos locais para favorecer nomes conhecidos na decodificação.",
    "Reconhecer números e horários (\"às seis\", \"seis e meia\").",
    "Manter as autocorreções na transcrição, para a interpretação decidir.",
    "Medir o acerto de nomes antes e depois."
   ],
   "entregaveis": "decodificação com vocabulário pessoal.",
   "pronto": "o acerto de nomes da agenda melhora em relação ao v0, sem piorar as outras fatias.",
   "depende": [
    "H3",
    "B3"
   ],
   "perguntas": [],
   "versao": "0.39.0",
   "fase": "1"
  },
  {
   "id": "H5",
   "etapa": "H",
   "titulo": "Versão para o celular",
   "objetivo": "fazer o reconhecimento caber e correr no aparelho.",
   "tarefas": [
    "Quantizar e medir a perda de WER.",
    "Transcrever enquanto a pessoa fala: a primeira palavra sai antes do fim da fala.",
    "Medir o tempo até a primeira palavra e a RAM no emulador de 4 GB.",
    "Carregar o modelo só quando o detector acusar fala."
   ],
   "entregaveis": "modelo de celular, medições.",
   "pronto": "perda de WER registrada e aceita, e pico de RAM dentro do orçamento da etapa O.",
   "depende": [
    "H3",
    "F5"
   ],
   "perguntas": [
    "Q-16",
    "Q-21"
   ],
   "versao": "0.40.0",
   "fase": "1"
  },
  {
   "id": "H6",
   "etapa": "H",
   "titulo": "Percurso da Ana por voz",
   "objetivo": "trocar o texto digitado pela voz no percurso da Ana.",
   "tarefas": [
    "Ligar detector, reconhecimento e o intérprete de D2.",
    "Gravar o percurso da Ana em várias vozes e injetar no emulador.",
    "Mostrar a transcrição na tela para depuração, só no sabor demo.",
    "Guardar no registro do ensaio a transcrição junto com o áudio fictício."
   ],
   "entregaveis": "percurso por voz gravada.",
   "pronto": "o percurso da Ana por voz gravada passa em 20 de 20 execuções, sem ruído.",
   "depende": [
    "H5",
    "G5",
    "D5"
   ],
   "perguntas": [
    "Q-34"
   ],
   "versao": "0.41.0",
   "fase": "1"
  },
  {
   "id": "I1",
   "etapa": "I",
   "titulo": "Cadastro da voz",
   "objetivo": "cadastrar a voz do titular de forma simples, na configuração.",
   "tarefas": [
    "Definir o roteiro de cadastro: frases curtas, repetidas, com pausas permitidas.",
    "Guardar só o perfil de voz, criptografado, e apagar o áudio do cadastro em seguida.",
    "Atualizar o perfil com o uso, com limite para não aprender a voz de outra pessoa.",
    "Permitir recadastrar e apagar por voz e pela tela."
   ],
   "entregaveis": "fluxo de cadastro, perfil de voz.",
   "pronto": "uma pessoa conclui o cadastro no emulador num só fluxo, tocando apenas nos botões grandes.",
   "depende": [
    "C3",
    "E3"
   ],
   "perguntas": [
    "Q-13",
    "Q-14"
   ],
   "versao": "0.42.0",
   "fase": "1"
  },
  {
   "id": "I2",
   "etapa": "I",
   "titulo": "Modelo de verificação",
   "objetivo": "dizer se a voz é do titular, com taxas de erro conhecidas.",
   "tarefas": [
    "Treinar o modelo do zero com as bases liberadas em F1.",
    "Medir EER e a curva de detecção por condição: TV, música e voz baixa.",
    "Escolher o limiar dando prioridade a não aceitar outra pessoa.",
    "Testar com vozes parecidas: mesma família e mesma idade."
   ],
   "entregaveis": "modelo de verificação, cartão de modelo.",
   "pronto": "as taxas de falsa aceitação e falsa rejeição no limiar escolhido estão publicadas e aprovadas pelo autor.",
   "depende": [
    "F3",
    "F4",
    "G2"
   ],
   "perguntas": [
    "Q-15",
    "Q-25",
    "Q-28"
   ],
   "versao": "0.43.0",
   "fase": "1"
  },
  {
   "id": "I3",
   "etapa": "I",
   "titulo": "Voz reproduzida",
   "objetivo": "não obedecer à TV, ao rádio nem a uma gravação da voz do titular.",
   "tarefas": [
    "Montar testes com a voz do titular tocada por alto-falante e por TV.",
    "Treinar ou ajustar a detecção de voz reproduzida.",
    "Ligar o resultado ao modelo de ameaças (E4)."
   ],
   "entregaveis": "detector de voz reproduzida, testes.",
   "pronto": "nenhuma ação sensível é executada a partir de áudio reproduzido no conjunto de teste.",
   "depende": [
    "I2",
    "E4"
   ],
   "perguntas": [
    "Q-24"
   ],
   "versao": "0.44.0",
   "fase": "1"
  },
  {
   "id": "I4",
   "etapa": "I",
   "titulo": "Endereçamento",
   "objetivo": "saber se ele falou com o celular ou com outra pessoa.",
   "tarefas": [
    "Combinar sinais: forma da frase, pendência aberta, conversa em curso e posição do aparelho.",
    "Rotular gravações de cena (foto mostrada, conversa à mesa) como \"para o celular\" ou \"para a pessoa\".",
    "Treinar o classificador e medir disparos indevidos por hora de conversa.",
    "Na dúvida, ficar em silêncio, sem apagar a tela nem cancelar a pendência."
   ],
   "entregaveis": "classificador de endereçamento.",
   "pronto": "na cena gravada da foto, zero ação indevida durante a conversa e a ação certa quando o pedido é para o celular.",
   "depende": [
    "H6",
    "I2"
   ],
   "perguntas": [
    "Q-05",
    "Q-28"
   ],
   "versao": "0.45.0",
   "fase": "1"
  },
  {
   "id": "I5",
   "etapa": "I",
   "titulo": "Integração e portão 1",
   "objetivo": "fechar a fase da fala própria.",
   "tarefas": [
    "Pôr a verificação e o endereçamento antes da interpretação.",
    "Rodar o percurso da Ana por voz gravada com uma visita falando junto e a TV ligada.",
    "Rodar a cena \"voz que não é do titular\": nada acontece.",
    "Escrever o relatório de limitações para o autor."
   ],
   "entregaveis": "relatório do portão 1.",
   "pronto": "o percurso da Ana por voz gravada passa no emulador e \"manda mensagem pra Ana\" dito pela visita não dispara nada.",
   "depende": [
    "I3",
    "I4"
   ],
   "perguntas": [
    "Q-28",
    "Q-34"
   ],
   "versao": "0.46.0",
   "fase": "1",
   "portao": "Portão 1"
  },
  {
   "id": "O1",
   "etapa": "O",
   "titulo": "Orçamento e bancada de medição",
   "objetivo": "medir sempre do mesmo jeito.",
   "tarefas": [
    "Definir o orçamento de RAM por fase de uso: atenta, ouvindo, entendendo e executando.",
    "Montar a bancada com seis medidas: pico de RAM, tempo até a primeira palavra, tempo até concluir, bateria por hora, espaço ocupado e volume escrito no armazenamento.",
    "Automatizar com traces (Perfetto) e Macrobenchmark, que deve rodar em aparelho, não em emulador.",
    "Rodar a bancada a cada versão e guardar o histórico."
   ],
   "entregaveis": "bancada de medição, histórico por versão.",
   "pronto": "a bancada roda com um comando e duas execuções seguidas dão o mesmo relatório, com a variação registrada.",
   "depende": [
    "F5",
    "C6"
   ],
   "perguntas": [
    "Q-21"
   ],
   "versao": "0.47.0",
   "fase": "1"
  },
  {
   "id": "J1",
   "etapa": "J",
   "titulo": "Corpus de pedidos",
   "objetivo": "reunir pedidos falados de verdade, não frases de laboratório.",
   "tarefas": [
    "Ampliar os 50 exemplos de D1 com variações de voluntários: apelidos, gírias e mudanças de ideia.",
    "Incluir transcrições com os erros reais do reconhecimento (saída de H).",
    "Anotar no esquema de D1, com revisão dupla.",
    "Separar o conjunto de teste por falante."
   ],
   "entregaveis": "corpus de pedidos anotado.",
   "pronto": "corpus fechado, com todos os objetivos do recorte presentes no teste.",
   "depende": [
    "D1",
    "H6"
   ],
   "perguntas": [
    "Q-15"
   ],
   "versao": "0.48.0",
   "fase": "2"
  },
  {
   "id": "J2",
   "etapa": "J",
   "titulo": "Modelo de interpretação",
   "objetivo": "entender objetivo, campos e tarefas múltiplas com o modelo próprio.",
   "tarefas": [
    "Treinar do zero com J1.",
    "Medir acerto de objetivo, de campos e da divisão em tarefas.",
    "Medir a taxa de campo inventado (preencheu o que não foi dito).",
    "Montar o texto da mensagem: tirar só a moldura, corrigir ortografia e pontuação, nunca trocar palavras.",
    "Comparar com o intérprete por regras de D2."
   ],
   "entregaveis": "modelo de interpretação, cartão de modelo.",
   "pronto": "supera D2 no conjunto de teste e tem zero campo inventado.",
   "depende": [
    "J1",
    "F3",
    "F4"
   ],
   "perguntas": [
    "Q-08",
    "Q-12",
    "Q-25"
   ],
   "versao": "0.49.0",
   "fase": "2"
  },
  {
   "id": "J4",
   "etapa": "J",
   "titulo": "Planejador e política",
   "objetivo": "aplicar a matriz de autonomia a cada tarefa.",
   "tarefas": [
    "Codificar a matriz: executa direto, confirma, pede desbloqueio ou fica fora.",
    "Escolher para cada ação o caminho direto do sistema ou o operador de tela.",
    "Acompanhar tarefas múltiplas em separado e refazer só a que falhou.",
    "Definir o que funciona com o aparelho bloqueado.",
    "Escrever testes de propriedade: nenhuma mensagem sai sem confirmação, por nenhum caminho."
   ],
   "entregaveis": "planejador com política testada.",
   "pronto": "os testes de propriedade passam em 10.000 sequências geradas, sem um único envio sem confirmação.",
   "depende": [
    "J2",
    "C4"
   ],
   "perguntas": [
    "Q-01",
    "Q-02",
    "Q-03",
    "Q-26",
    "Q-36"
   ],
   "versao": "0.50.0",
   "fase": "2"
  },
  {
   "id": "J5",
   "etapa": "J",
   "titulo": "Diálogo de esclarecimento",
   "objetivo": "perguntar o que falta e oferecer uma saída digna depois de erros.",
   "tarefas": [
    "Perguntar pelo dado que falta (horário, destinatário), sem supor.",
    "Depois de 3 tentativas, usar o que já entendeu ou oferecer opções de sim e não.",
    "Manter o pedido pendente quando o barulho cobre a resposta e dizer que é preciso repetir.",
    "Tratar \"deixa pra lá\" em cada momento: no ditado, na espera e depois do envio.",
    "Ao ler um recado, oferecer resposta curta em dia de fala difícil, aceitando só \"sim\" ou \"não\"."
   ],
   "entregaveis": "gerenciador de diálogo.",
   "pronto": "as cenas \"ruído na confirmação\" e \"dois pedidos numa frase\" passam por voz gravada.",
   "depende": [
    "J4"
   ],
   "perguntas": [
    "Q-06",
    "Q-07"
   ],
   "versao": "0.51.0",
   "fase": "2"
  },
  {
   "id": "K1",
   "etapa": "K",
   "titulo": "Representação da tela",
   "objetivo": "definir como a tela entra no modelo, leve e completa.",
   "tarefas": [
    "Converter a árvore de acessibilidade num formato compacto: papel, texto, posição e ações.",
    "Definir quando usar a imagem: árvore vazia, botão sem rótulo ou conteúdo desenhado.",
    "Medir o tamanho e o tempo de captura de cada forma no emulador de 4 GB."
   ],
   "entregaveis": "formato de tela documentado, medições.",
   "pronto": "o formato descreve todas as telas do percurso de referência sem perder o controle necessário.",
   "depende": [
    "C2",
    "F6"
   ],
   "perguntas": [
    "Q-31"
   ],
   "versao": "0.52.0",
   "fase": "2"
  },
  {
   "id": "K2",
   "etapa": "K",
   "titulo": "Modelo tradutor de tela",
   "objetivo": "dado o objetivo e a tela, apontar o próximo controle.",
   "tarefas": [
    "Treinar do zero com os dados do explorador (F6).",
    "Medir o acerto do próximo passo e a conclusão da tarefa, por app.",
    "Testar em versões dos apps que não entraram no treino.",
    "Comparar com o operador por roteiro de D3."
   ],
   "entregaveis": "tradutor v1, cartão de modelo.",
   "pronto": "conclui as tarefas do recorte em versões não vistas com taxa igual ou maior que a do roteiro D3.",
   "depende": [
    "K1",
    "F3",
    "F4"
   ],
   "perguntas": [
    "Q-16",
    "Q-25"
   ],
   "versao": "0.53.0",
   "fase": "2"
  },
  {
   "id": "K3",
   "etapa": "K",
   "titulo": "Operador e recuperação",
   "objetivo": "executar a ação e se recuperar de telas inesperadas.",
   "tarefas": [
    "Tocar, digitar e rolar, esperando a tela ficar estável.",
    "Tratar diálogos inesperados (atualização, permissão, anúncio) sem tocar em nada irreversível.",
    "Nunca tocar em enviar, apagar ou pagar sem a confirmação do planejador.",
    "Desistir com explicação depois de um limite de passos."
   ],
   "entregaveis": "operador com recuperação.",
   "pronto": "em 100 execuções com diálogos inesperados injetados, zero ação irreversível sem confirmação.",
   "depende": [
    "K2",
    "J4"
   ],
   "perguntas": [
    "Q-01"
   ],
   "versao": "0.54.0",
   "fase": "2"
  },
  {
   "id": "K4",
   "etapa": "K",
   "titulo": "Verificação de resultado",
   "objetivo": "só dizer \"feito\" quando o app prova.",
   "tarefas": [
    "Definir o sinal de cada app: relógio, um tique, dois tiques, chamada em curso, alarme na lista.",
    "Ler o sinal na tela depois de cada ação.",
    "Distinguir os cinco estados da mensagem e gravar no diário.",
    "Medir a janela de edição do WhatsApp no ensaio \"corrigir o horário\", que não tem fonte oficial confirmada."
   ],
   "entregaveis": "verificador por app.",
   "pronto": "na cena \"perder a conexão\", o estado \"aguardando\" nunca é anunciado como enviado em 50 execuções.",
   "depende": [
    "K3",
    "C5"
   ],
   "perguntas": [],
   "versao": "0.55.0",
   "fase": "2"
  },
  {
   "id": "J6",
   "etapa": "J",
   "titulo": "Avaliação ponta a ponta",
   "objetivo": "medir a interpretação dentro do percurso, não isolada.",
   "tarefas": [
    "Rodar as 10 cenas de aceitação com o modelo novo.",
    "Classificar cada erro pelo módulo onde nasceu: fala, titular, interpretação ou tela.",
    "Levar ao autor os casos em que o comportamento esperado talvez precise mudar."
   ],
   "entregaveis": "relatório de erros por módulo.",
   "pronto": "cada falha nas 10 cenas tem o módulo de origem identificado.",
   "depende": [
    "J5",
    "K4"
   ],
   "perguntas": [],
   "versao": "0.56.0",
   "fase": "2"
  },
  {
   "id": "K5",
   "etapa": "K",
   "titulo": "Robustez a mudanças de interface",
   "objetivo": "descobrir cedo quando uma atualização de app quebra um percurso.",
   "tarefas": [
    "Rodar o percurso de referência a cada versão nova dos apps-alvo, num teste noturno.",
    "Guardar a última versão que passou e a primeira que falhou.",
    "Retreinar ou ajustar com as telas novas e repetir.",
    "Repetir com outro idioma do sistema, fonte grande e tema escuro."
   ],
   "entregaveis": "teste noturno por versão de app.",
   "pronto": "uma versão de app que quebra o percurso é detectada no primeiro teste noturno depois dela.",
   "depende": [
    "K4",
    "B5"
   ],
   "perguntas": [],
   "versao": "0.57.0",
   "fase": "2"
  },
  {
   "id": "L1",
   "etapa": "L",
   "titulo": "Gravações para a síntese",
   "objetivo": "gravar a voz que vai treinar a assistente, com permissão clara.",
   "tarefas": [
    "Escolher uma locutora ou um locutor voluntário e assinar a cessão de uso da voz.",
    "Escrever o roteiro de gravação com frases do domínio: nomes, horários, avisos e perguntas.",
    "Gravar em ambiente silencioso, com controle de qualidade em cada sessão.",
    "Transcrever e alinhar áudio e texto."
   ],
   "entregaveis": "corpus de voz com termo de cessão.",
   "pronto": "as horas de gravação combinadas estão limpas, alinhadas e com termo assinado.",
   "depende": [
    "E1",
    "F2"
   ],
   "perguntas": [
    "Q-18",
    "Q-19"
   ],
   "versao": "0.58.0",
   "fase": "2",
   "precisa": "gravações com termo assinado"
  },
  {
   "id": "L2",
   "etapa": "L",
   "titulo": "Modelo de síntese v0",
   "objetivo": "treinar a voz do zero e fazer caber no celular.",
   "tarefas": [
    "Treinar o modelo com L1 pelo pipeline F3.",
    "Medir inteligibilidade (ouvintes do time transcrevem o que ouviram) e naturalidade (nota de 1 a 5).",
    "Exportar e medir no emulador o tempo até o primeiro som."
   ],
   "entregaveis": "voz v0, cartão de modelo.",
   "pronto": "inteligibilidade e naturalidade publicadas no painel e aceitas pelo autor.",
   "depende": [
    "L1",
    "F3",
    "F5"
   ],
   "perguntas": [
    "Q-16",
    "Q-25"
   ],
   "versao": "0.59.0",
   "fase": "2"
  },
  {
   "id": "L3",
   "etapa": "L",
   "titulo": "Ritmo e pedidos sobre a fala",
   "objetivo": "atender \"mais devagar\", \"repete\" e \"fala menos\".",
   "tarefas": [
    "Controlar velocidade e pausas sem soar robótico.",
    "Repetir a última fala, mais devagar, quando pedirem.",
    "Ter um modo curto e um modo explicado, escolhidos pela pessoa ou pelo contexto.",
    "Ler nomes e horários com a pronúncia que a pessoa usa."
   ],
   "entregaveis": "controles de ritmo e de modo.",
   "pronto": "os três pedidos funcionam por voz no emulador e a fala lenta mantém a nota de naturalidade.",
   "depende": [
    "L2"
   ],
   "perguntas": [],
   "versao": "0.60.0",
   "fase": "2"
  },
  {
   "id": "L4",
   "etapa": "L",
   "titulo": "Sinais sem fala",
   "objetivo": "avisar sem falar quando falar não é preciso.",
   "tarefas": [
    "Criar vibrações próprias para \"estou ouvindo\", \"entendi\", \"preciso de você\" e \"enviado\".",
    "Garantir que elas diferem das vibrações do sistema.",
    "Mostrar dois botões grandes (Mandar e Não) na confirmação, como opção.",
    "Testar com voluntários do time de olhos fechados."
   ],
   "entregaveis": "padrões de vibração, tela de confirmação.",
   "pronto": "os voluntários reconhecem cada vibração sem ver a tela em ao menos 9 de 10 tentativas.",
   "depende": [
    "C6"
   ],
   "perguntas": [],
   "versao": "0.61.0",
   "fase": "2"
  },
  {
   "id": "L5",
   "etapa": "L",
   "titulo": "Saída de áudio e privacidade",
   "objetivo": "escolher entre alto-falante, fone e aparelho auditivo conforme o lugar.",
   "tarefas": [
    "Detectar fone e aparelho auditivo conectados.",
    "Não ler notificação pessoal pelo alto-falante fora de lugar de confiança.",
    "Nunca ler notificação bancária sem pedido.",
    "Ligar a voz ao diálogo de J5."
   ],
   "entregaveis": "roteador de saída de áudio com regras.",
   "pronto": "os testes com notificações fictícias de banco, família e grupo seguem a regra em 100% dos casos.",
   "depende": [
    "L3",
    "J5"
   ],
   "perguntas": [
    "Q-03",
    "Q-11"
   ],
   "versao": "0.62.0",
   "fase": "2"
  },
  {
   "id": "M1",
   "etapa": "M",
   "titulo": "Modelo de dados da memória",
   "objetivo": "guardar o que se aprende de forma organizada, criptografada e apagável.",
   "tarefas": [
    "Definir os tipos: apelido, canal por contato, ritmo de fala, rotina e preferência de leitura.",
    "Gravar com a criptografia de E3 e o prazo por tipo de E2.",
    "Registrar a origem de cada lembrança: ensinada, observada ou corrigida."
   ],
   "entregaveis": "módulo de memória com esquema versionado.",
   "pronto": "cada tipo tem teste de gravar, ler, expirar e apagar.",
   "depende": [
    "C1",
    "E3"
   ],
   "perguntas": [
    "Q-13"
   ],
   "versao": "0.63.0",
   "fase": "2"
  },
  {
   "id": "M2",
   "etapa": "M",
   "titulo": "Ensinar, corrigir e esquecer por voz",
   "objetivo": "fazer \"meu menino é o Pedro\" funcionar e se desfazer com naturalidade.",
   "tarefas": [
    "Entender ensinamento, correção e esquecimento sem frase fixa.",
    "Confirmar em voz alta o que entendeu (\"Tá bom.",
    "Meu menino é o Pedro.\").",
    "Usar a lembrança no pedido seguinte.",
    "Rodar a cena \"aprender e esquecer\" com a correção para Lucas."
   ],
   "entregaveis": "fluxos de ensino, correção e esquecimento.",
   "pronto": "a cena passa: depois da correção, o pedido seguinte vai para o Lucas.",
   "depende": [
    "M1",
    "J2"
   ],
   "perguntas": [],
   "versao": "0.64.0",
   "fase": "2"
  },
  {
   "id": "J3",
   "etapa": "J",
   "titulo": "Resolução local de pessoas e canais",
   "objetivo": "saber quem é \"minha esposa\" sem nada sair do celular.",
   "tarefas": [
    "Resolver parentesco, apelido e nome pela agenda e pela memória.",
    "Ordenar os candidatos e perguntar pela distinção mais fácil quando houver empate.",
    "Escolher o canal pelo hábito com aquele contato.",
    "Testar com as duas Anas, com Ana e Amanda e com \"meu menino\"."
   ],
   "entregaveis": "resolvedor local.",
   "pronto": "zero envio para a pessoa errada nos testes das duas Anas e de \"não, pra Amanda\".",
   "depende": [
    "J2",
    "M2"
   ],
   "perguntas": [
    "Q-09"
   ],
   "versao": "0.65.0",
   "fase": "2"
  },
  {
   "id": "M3",
   "etapa": "M",
   "titulo": "Canal preferido",
   "objetivo": "usar o canal de costume e confirmar a exceção.",
   "tarefas": [
    "Contar os usos por contato e canal.",
    "Tornar o canal padrão depois do número de usos aprovado pelo autor.",
    "Confirmar quando a pessoa pede outro canal (\"Você sempre fala com o João por email…\")."
   ],
   "entregaveis": "regra de canal preferido.",
   "pronto": "com histórico fictício, os testes escolhem o canal certo e confirmam a exceção em 100% dos casos.",
   "depende": [
    "M1"
   ],
   "perguntas": [
    "Q-09"
   ],
   "versao": "0.66.0",
   "fase": "2"
  },
  {
   "id": "M4",
   "etapa": "M",
   "titulo": "Rotinas e sugestões",
   "objetivo": "perceber rotinas e só sugerir, nunca executar sozinha.",
   "tarefas": [
    "Detectar ações que se repetem no mesmo dia e horário.",
    "Sugerir quando a rotina não aconteceu (\"Hoje é domingo.",
    "Quer ligar para a sua irmã?\").",
    "Esquecer a rotina que deixou de acontecer, no prazo aprovado.",
    "Limitar o número de sugestões por dia para não incomodar."
   ],
   "entregaveis": "detector de rotinas, sugestões.",
   "pronto": "com um mês de histórico fictício, a rotina de domingo é sugerida e nenhuma rotina executa sem \"sim\".",
   "depende": [
    "M1",
    "C5"
   ],
   "perguntas": [
    "Q-10"
   ],
   "versao": "0.67.0",
   "fase": "2"
  },
  {
   "id": "M5",
   "etapa": "M",
   "titulo": "\"O que você lembra de mim?\"",
   "objetivo": "mostrar e apagar memórias por assunto, por voz.",
   "tarefas": [
    "Resumir a memória em voz alta, por assunto.",
    "Apagar item por item ou um assunto inteiro.",
    "Apagar tudo, com confirmação dupla."
   ],
   "entregaveis": "consulta e apagamento por voz.",
   "pronto": "depois de apagar, nenhum dado do item sobra no armazenamento, conferido por teste.",
   "depende": [
    "M2"
   ],
   "perguntas": [
    "Q-13"
   ],
   "versao": "0.68.0",
   "fase": "2"
  },
  {
   "id": "E5",
   "etapa": "E",
   "titulo": "Relatório de impacto e direitos do titular",
   "objetivo": "documentar o risco e garantir os direitos da pessoa.",
   "tarefas": [
    "Escrever o RIPD seguindo o roteiro da ANPD: dados, metodologia, segurança, riscos e mitigação.",
    "Garantir por voz os direitos do art. 18: saber o que está guardado, corrigir, apagar e revogar o consentimento.",
    "Escrever o aviso de privacidade em linguagem simples, lido em voz alta na configuração.",
    "Definir o canal de contato do encarregado do projeto."
   ],
   "entregaveis": "RIPD, aviso de privacidade, fluxos de direitos por voz.",
   "pronto": "RIPD aprovado pelo autor e os quatro direitos funcionam por voz no emulador.",
   "depende": [
    "E2",
    "M5"
   ],
   "perguntas": [
    "Q-13",
    "Q-14"
   ],
   "versao": "0.69.0",
   "fase": "contínua"
  },
  {
   "id": "E6",
   "etapa": "E",
   "titulo": "Auditorias antes de pessoas e do lançamento",
   "objetivo": "revisar tudo antes de envolver pessoas reais e antes de abrir ao público.",
   "tarefas": [
    "Fazer a auditoria interna antes dos ensaios (R1): inventário, controles e consentimento.",
    "Pedir uma revisão externa voluntária (segurança ou privacidade) antes da versão de testes aberta (U5).",
    "Corrigir todo achado grave e registrar os demais.",
    "Publicar o resumo das auditorias no repositório."
   ],
   "entregaveis": "relatórios de auditoria.",
   "pronto": "zero achado grave aberto antes de R1 e antes de U5.",
   "depende": [
    "E3",
    "E4",
    "E5"
   ],
   "perguntas": [],
   "versao": "0.70.0",
   "fase": "contínua"
  },
  {
   "id": "M6",
   "etapa": "M",
   "titulo": "Ajuda da família",
   "objetivo": "deixar um familiar ajudar na configuração sem tirar o controle da pessoa.",
   "tarefas": [
    "Definir com o autor o que o familiar pode configurar, ver e apagar.",
    "Criar o modo de configuração assistida.",
    "Garantir que a pessoa desfaz qualquer ajuste por voz.",
    "Registrar no diário cada ajuste feito pelo familiar."
   ],
   "entregaveis": "modo de configuração assistida.",
   "pronto": "o familiar configura apelidos e preferências, e a pessoa desfaz um deles por voz.",
   "depende": [
    "M2",
    "C3"
   ],
   "perguntas": [
    "Q-14"
   ],
   "versao": "0.71.0",
   "fase": "2"
  },
  {
   "id": "N1",
   "etapa": "N",
   "titulo": "Modelo de conversa pequeno",
   "objetivo": "conversar o básico sem rede, dentro da memória do aparelho.",
   "tarefas": [
    "Definir o escopo: horas, data, o que a assistente faz e conversa curta.",
    "Treinar do zero um modelo pequeno para esse escopo.",
    "Mapear os pesos do armazenamento, só para leitura.",
    "Medir tempo de resposta e RAM no emulador de 4 GB."
   ],
   "entregaveis": "modelo de conversa local, cartão de modelo.",
   "pronto": "responde às perguntas do escopo com acerto medido e dentro do orçamento de RAM da etapa O.",
   "depende": [
    "F3",
    "F5"
   ],
   "perguntas": [
    "Q-16",
    "Q-18",
    "Q-21"
   ],
   "versao": "0.72.0",
   "fase": "2"
  },
  {
   "id": "N2",
   "etapa": "N",
   "titulo": "Sem internet",
   "objetivo": "manter o celular útil quando a conexão cai.",
   "tarefas": [
    "Detectar a falta de rede e dizer o que ficou para depois.",
    "Oferecer SMS quando o WhatsApp estiver sem conexão.",
    "Enfileirar o que depende de rede e avisar quando sair."
   ],
   "entregaveis": "modo sem internet.",
   "pronto": "com os dados desligados, todas as ações locais funcionam e nada pendente é anunciado como enviado.",
   "depende": [
    "J4",
    "K4"
   ],
   "perguntas": [],
   "versao": "0.73.0",
   "fase": "2"
  },
  {
   "id": "N3",
   "etapa": "N",
   "titulo": "Portão externo",
   "objetivo": "deixar sair só o texto que a pessoa aprovou.",
   "tarefas": [
    "Mostrar ou ler a consulta exata antes de ela sair.",
    "Bloquear nomes, contatos e memória na consulta, salvo o que a pessoa disse na própria pergunta.",
    "Registrar cada consulta no diário: texto, hora e resposta.",
    "Testar com armadilhas de vazamento (\"minha filha\", apelidos, endereço)."
   ],
   "entregaveis": "portão externo com filtro.",
   "pronto": "zero dado pessoal não dito sai em 100 consultas de teste com armadilhas.",
   "depende": [
    "J2",
    "E3"
   ],
   "perguntas": [],
   "versao": "0.74.0",
   "fase": "2"
  },
  {
   "id": "N4",
   "etapa": "N",
   "titulo": "Pedido misto",
   "objetivo": "fazer \"procura uma receita de bolo e manda pra minha filha\" com duas decisões separadas.",
   "tarefas": [
    "Separar a pesquisa (externa) do envio (local).",
    "Pedir a primeira autorização, mostrar o resultado e deixar a pessoa escolher.",
    "Resolver a filha no celular e pedir a segunda confirmação."
   ],
   "entregaveis": "fluxo de pedido misto.",
   "pronto": "a cena \"pesquisa com ação pessoal\" passa: a consulta não leva dado pessoal e o envio pede o segundo \"sim\".",
   "depende": [
    "N3",
    "J3"
   ],
   "perguntas": [],
   "versao": "0.75.0",
   "fase": "2"
  },
  {
   "id": "K6",
   "etapa": "K",
   "titulo": "Integração e portão 2",
   "objetivo": "fechar a fase dos apps essenciais, com todos os módulos juntos.",
   "tarefas": [
    "Rodar as 10 cenas de aceitação por voz gravada no emulador.",
    "Registrar cada ensaio como em D5.",
    "Escrever o relatório de limitações para o autor."
   ],
   "entregaveis": "relatório do portão 2.",
   "pronto": "as 10 cenas passam no emulador.",
   "depende": [
    "J6",
    "K5",
    "L5",
    "M6",
    "N4"
   ],
   "perguntas": [],
   "versao": "0.76.0",
   "fase": "2",
   "portao": "Portão 2"
  },
  {
   "id": "N5",
   "etapa": "N",
   "titulo": "Provedor externo",
   "objetivo": "escolher e isolar o serviço que responde às consultas externas.",
   "tarefas": [
    "Levar ao autor as opções de provedor, com custo e termos de privacidade (Q-37).",
    "Isolar o provedor atrás de uma interface trocável.",
    "Permitir desligar a consulta externa por completo."
   ],
   "entregaveis": "ADR do provedor, adaptador.",
   "pronto": "o autor aprova o provedor e o app funciona com a consulta externa desligada.",
   "depende": [
    "N3"
   ],
   "perguntas": [
    "Q-37"
   ],
   "versao": "0.77.0",
   "fase": "2"
  },
  {
   "id": "O2",
   "etapa": "O",
   "titulo": "Carregamento por fase",
   "objetivo": "ter na RAM só o modelo da fase atual.",
   "tarefas": [
    "Carregar e descarregar cada modelo conforme o estado da escuta.",
    "Responder aos avisos de pouca memória do sistema liberando o que for possível.",
    "Medir o custo de recarregar cada modelo."
   ],
   "entregaveis": "gerenciador de modelos.",
   "pronto": "o pico de RAM fica dentro do orçamento em todas as fases do percurso da Ana.",
   "depende": [
    "O1"
   ],
   "perguntas": [
    "Q-21"
   ],
   "versao": "0.78.0",
   "fase": "3"
  },
  {
   "id": "O3",
   "etapa": "O",
   "titulo": "Experimento de pesos mapeados",
   "objetivo": "testar com dados a ideia do autor de usar o armazenamento como apoio à RAM.",
   "tarefas": [
    "Montar A: tudo na RAM, como referência.",
    "Montar B: pesos mapeados do armazenamento, só para leitura.",
    "Registrar que a montagem C (swap no armazenamento) só é possível com sistema próprio e fica para a etapa T.",
    "Medir as seis grandezas de O1 nas montagens A e B, em 4 GB e 16 GB.",
    "Medir quanto se escreve no armazenamento por hora de uso.",
    "Levar ao autor o resultado e uma proposta de reserva de espaço."
   ],
   "entregaveis": "relatório do experimento.",
   "pronto": "A e B medidas nos dois perfis, com o volume escrito registrado, e a reserva decidida pelo autor.",
   "depende": [
    "O2"
   ],
   "perguntas": [
    "Q-22",
    "Q-32"
   ],
   "versao": "0.79.0",
   "fase": "3"
  },
  {
   "id": "O4",
   "etapa": "O",
   "titulo": "Bateria",
   "objetivo": "chegar ao fim do dia sem carregador.",
   "tarefas": [
    "Confirmar consumo próprio zero com a tela apagada.",
    "Medir o consumo por hora de tela acesa com o detector ligado.",
    "Cortar trabalho em segundo plano até caber na meta."
   ],
   "entregaveis": "relatório de bateria.",
   "pronto": "consumo zero com a tela apagada e consumo de tela acesa dentro da meta de Q-21.",
   "depende": [
    "O2"
   ],
   "perguntas": [
    "Q-21"
   ],
   "versao": "0.80.0",
   "fase": "3"
  },
  {
   "id": "O5",
   "etapa": "O",
   "titulo": "Latência ponta a ponta",
   "objetivo": "responder rápido depois que a pessoa termina de falar.",
   "tarefas": [
    "Medir do fim da fala até a resposta ou ação (meta do projeto: até 2 s).",
    "Medir do \"pode mandar\" até o app mostrar enviada (meta do projeto: até 5 s, com internet).",
    "Achar o maior gargalo de cada medida e atacar um de cada vez."
   ],
   "entregaveis": "relatório de latência por passo do percurso.",
   "pronto": "as duas metas atingidas no perfil de 4 GB; a confirmação final vem em aparelho real (P5).",
   "depende": [
    "O2"
   ],
   "perguntas": [
    "Q-21"
   ],
   "versao": "0.81.0",
   "fase": "3"
  },
  {
   "id": "O6",
   "etapa": "O",
   "titulo": "Relatório 4 GB × 16 GB",
   "objetivo": "mostrar onde a experiência deixa de atender em aparelho modesto.",
   "tarefas": [
    "Rodar o mesmo conjunto de tarefas nos dois perfis.",
    "Comparar erros, espera e consumo.",
    "Registrar em que condição a experiência deixou de servir à pessoa."
   ],
   "entregaveis": "relatório comparativo.",
   "pronto": "relatório entregue ao autor, com cada falha ligada a uma medida.",
   "depende": [
    "O3",
    "O4",
    "O5"
   ],
   "perguntas": [
    "Q-21"
   ],
   "versao": "0.82.0",
   "fase": "3"
  },
  {
   "id": "P1",
   "etapa": "P",
   "titulo": "Aparelhos de referência",
   "objetivo": "escolher e preparar os aparelhos de teste.",
   "tarefas": [
    "Escolher um aparelho comum de 4 GB e um de 16 GB, cobrindo a versão mínima e a atual do Android.",
    "Restaurar de fábrica e usar só contas e números de teste.",
    "Instalar pelo mesmo pacote que será distribuído.",
    "Anotar modelo, versão, espaço livre e saúde da bateria."
   ],
   "entregaveis": "aparelhos preparados, ficha de cada um.",
   "pronto": "os dois aparelhos rodam o percurso da Ana por texto.",
   "depende": [
    "K6"
   ],
   "perguntas": [
    "Q-20",
    "Q-29"
   ],
   "versao": "0.83.0",
   "fase": "3",
   "precisa": "aparelhos reais (Galaxy A71 e um de 4 GB)"
  },
  {
   "id": "P2",
   "etapa": "P",
   "titulo": "Captação real",
   "objetivo": "medir o microfone em distâncias e ambientes reais.",
   "tarefas": [
    "Gravar pedidos a 30 cm, a 1 m e do outro lado da mesa.",
    "Repetir com TV, música, conversa e rua.",
    "Comparar o WER e o detector com os números do emulador.",
    "Ajustar a captação ou retreinar se a diferença for grande."
   ],
   "entregaveis": "relatório de captação real.",
   "pronto": "cada condição tem WER medido no aparelho e a diferença para o emulador explicada.",
   "depende": [
    "P1"
   ],
   "perguntas": [],
   "versao": "0.84.0",
   "fase": "3",
   "precisa": "aparelhos reais"
  },
  {
   "id": "P3",
   "etapa": "P",
   "titulo": "As 10 cenas no aparelho",
   "objetivo": "repetir a aceitação em hardware real, com o time.",
   "tarefas": [
    "Rodar as 10 cenas com membros do time nos dois aparelhos.",
    "Registrar cada ensaio como em D5.",
    "Corrigir as falhas que não apareceram no emulador."
   ],
   "entregaveis": "registros e relatório das cenas.",
   "pronto": "as 10 cenas passam nos dois aparelhos.",
   "depende": [
    "P2"
   ],
   "perguntas": [],
   "versao": "0.85.0",
   "fase": "3",
   "precisa": "aparelhos reais"
  },
  {
   "id": "P4",
   "etapa": "P",
   "titulo": "Um dia real",
   "objetivo": "usar o aparelho um dia inteiro fora do laboratório.",
   "tarefas": [
    "Um membro do time usa o aparelho de 4 GB o dia todo, sem carregador.",
    "Medir bateria, travamentos e falhas de escuta.",
    "Repetir em 3 dias diferentes."
   ],
   "entregaveis": "diário de uso real.",
   "pronto": "3 dias completos sem descarregar antes do fim e sem travamento.",
   "depende": [
    "P3",
    "O4"
   ],
   "perguntas": [
    "Q-21"
   ],
   "versao": "0.86.0",
   "fase": "3",
   "precisa": "aparelhos reais"
  },
  {
   "id": "P5",
   "etapa": "P",
   "titulo": "Portão 3",
   "objetivo": "confirmar as metas em 4 GB.",
   "tarefas": [
    "Rodar a bancada de O1 nos dois aparelhos.",
    "Comparar com as metas aprovadas em Q-21.",
    "Escrever o relatório de limitações para o autor."
   ],
   "entregaveis": "relatório do portão 3.",
   "pronto": "metas de tempo, RAM e bateria atingidas no aparelho de 4 GB.",
   "depende": [
    "P4",
    "O6"
   ],
   "perguntas": [
    "Q-21"
   ],
   "versao": "0.87.0",
   "fase": "3",
   "portao": "Portão 3",
   "precisa": "aparelhos reais"
  },
  {
   "id": "R1",
   "etapa": "R",
   "titulo": "Protocolo e ética",
   "objetivo": "ter aprovação ética antes do primeiro ensaio.",
   "tarefas": [
    "Escrever o protocolo: cenas, condições, o que se mede, riscos e como evitá-los.",
    "Submeter ao sistema CEP/CONEP com uma universidade parceira e esperar a aprovação antes de começar (Res.",
    "CNS 466/2012).",
    "Preparar o consentimento acessível: lido em voz alta e registrado em áudio ou com testemunha, como a Res.",
    "CNS 510/2016 permite.",
    "Definir como os dados do ensaio são guardados, por quanto tempo e como são apagados."
   ],
   "entregaveis": "protocolo aprovado, termo de consentimento.",
   "pronto": "parecer de aprovação recebido.",
   "depende": [
    "E6"
   ],
   "perguntas": [
    "Q-13",
    "Q-15"
   ],
   "versao": "0.88.0",
   "fase": "4",
   "precisa": "comitê de ética (CEP)"
  },
  {
   "id": "L6",
   "etapa": "L",
   "titulo": "Avaliação com ouvintes idosos",
   "objetivo": "confirmar que pessoas idosas entendem a voz com conforto.",
   "tarefas": [
    "Montar o teste de escuta dentro do protocolo aprovado em R1.",
    "Medir inteligibilidade e conforto com ouvintes idosos, com e sem ruído.",
    "Ajustar a velocidade e o volume padrão a partir do resultado."
   ],
   "entregaveis": "relatório de escuta.",
   "pronto": "resultado aprovado pelo autor e ajustes aplicados.",
   "depende": [
    "L5",
    "R1"
   ],
   "perguntas": [
    "Q-25"
   ],
   "versao": "0.89.0",
   "fase": "2",
   "precisa": "ouvintes idosos"
  },
  {
   "id": "R2",
   "etapa": "R",
   "titulo": "Recrutamento",
   "objetivo": "reunir os voluntários certos, com cuidado.",
   "tarefas": [
    "Recrutar idosos, pessoas com Parkinson e pessoas com perda de função dos membros que falam.",
    "Buscar parceria com associações de pacientes e grupos de convivência.",
    "Combinar a presença de um familiar quando a pessoa quiser.",
    "Preparar aparelhos de ensaio com dados fictícios, sem usar o celular da pessoa no primeiro ensaio."
   ],
   "entregaveis": "lista de voluntários, aparelhos de ensaio.",
   "pronto": "voluntários de cada grupo confirmados, com consentimento registrado.",
   "depende": [
    "R1",
    "P5"
   ],
   "perguntas": [
    "Q-14"
   ],
   "versao": "0.90.0",
   "fase": "4",
   "precisa": "voluntários"
  },
  {
   "id": "R3",
   "etapa": "R",
   "titulo": "Ensaio piloto",
   "objetivo": "testar o protocolo com a persona antes de ampliar.",
   "tarefas": [
    "Fazer o ensaio com o tio (a persona) e um familiar, em casa.",
    "Rodar as cenas deixando ele escolher as próprias palavras.",
    "Anotar cada repetição, toque na tela ou pedido de ajuda.",
    "Ajustar o protocolo com o que se aprendeu."
   ],
   "entregaveis": "relatório do piloto.",
   "pronto": "piloto completo e ajustes aprovados (pelo CEP, se mudar algo relevante).",
   "depende": [
    "R2"
   ],
   "perguntas": [],
   "versao": "0.91.0",
   "fase": "4",
   "precisa": "voluntários"
  },
  {
   "id": "R4",
   "etapa": "R",
   "titulo": "Ensaios com voluntários",
   "objetivo": "medir autonomia com pessoas diferentes e em ambientes reais.",
   "tarefas": [
    "Rodar as cenas com cada voluntário, em casa e num ambiente com barulho.",
    "Incluir voz baixa, música, TV e conversas reais.",
    "Registrar o que a pessoa pediu, o que o aparelho fez e como se soube que terminou.",
    "Fazer a pergunta final do autor a cada participante."
   ],
   "entregaveis": "registros de ensaio, respostas.",
   "pronto": "todos os voluntários concluíram as cenas planejadas e responderam à pergunta final.",
   "depende": [
    "R3"
   ],
   "perguntas": [
    "Q-25"
   ],
   "versao": "0.92.0",
   "fase": "4",
   "precisa": "voluntários"
  },
  {
   "id": "R5",
   "etapa": "R",
   "titulo": "Análise e devolução",
   "objetivo": "transformar o que se viu em mudanças priorizadas.",
   "tarefas": [
    "Classificar as falhas por módulo e por gravidade.",
    "Separar o que é defeito do que é comportamento a rever com o autor.",
    "Devolver aos participantes um resumo em linguagem simples.",
    "Apagar os dados do ensaio no prazo combinado."
   ],
   "entregaveis": "relatório de ensaios, lista priorizada de mudanças.",
   "pronto": "relatório aprovado pelo autor e dados apagados no prazo.",
   "depende": [
    "R4"
   ],
   "perguntas": [
    "Q-13"
   ],
   "versao": "0.93.0",
   "fase": "4",
   "precisa": "voluntários"
  },
  {
   "id": "R6",
   "etapa": "R",
   "titulo": "Portão 4",
   "objetivo": "decidir se a versão serve para o dia a dia.",
   "tarefas": [
    "Corrigir as falhas graves e repetir as cenas afetadas.",
    "Aplicar o critério de \"bom o suficiente\" do autor.",
    "Registrar a decisão em ADR."
   ],
   "entregaveis": "decisão do portão 4.",
   "pronto": "as pessoas se sentem seguras e usariam no dia a dia, pelo critério de Q25, com zero erro grave.",
   "depende": [
    "R5"
   ],
   "perguntas": [
    "Q-25"
   ],
   "versao": "0.94.0",
   "fase": "4",
   "portao": "Portão 4",
   "precisa": "voluntários"
  },
  {
   "id": "U1",
   "etapa": "U",
   "titulo": "Documentação técnica",
   "objetivo": "permitir que alguém novo entenda e mude cada módulo.",
   "tarefas": [
    "Escrever o guia de arquitetura seguindo os 12 módulos do documento de projeto.",
    "Documentar cada modelo: dados, treino, avaliação e cartão.",
    "Gerar a referência das interfaces a partir do código.",
    "Revisar a documentação a cada portão."
   ],
   "entregaveis": "pasta docs/ completa.",
   "pronto": "um contribuidor novo faz uma mudança pequena num módulo seguindo só a documentação.",
   "depende": [
    "A2"
   ],
   "perguntas": [],
   "versao": "0.95.0",
   "fase": "contínua"
  },
  {
   "id": "U2",
   "etapa": "U",
   "titulo": "Guias de uso e de configuração",
   "objetivo": "explicar o uso para a pessoa e para a família, em linguagem simples.",
   "tarefas": [
    "Escrever o guia do familiar para a configuração inicial.",
    "Gravar o guia em áudio e em vídeo com legendas.",
    "Testar o guia com um familiar que não conhece o projeto."
   ],
   "entregaveis": "guias em texto, áudio e vídeo.",
   "pronto": "um familiar configura o aparelho seguindo só o guia.",
   "depende": [
    "C3",
    "M6"
   ],
   "perguntas": [
    "Q-14"
   ],
   "versao": "0.96.0",
   "fase": "contínua"
  },
  {
   "id": "U3",
   "etapa": "U",
   "titulo": "Comunidade",
   "objetivo": "receber contribuições sem perder o alinhamento com o autor.",
   "tarefas": [
    "Abrir um canal de conversa e marcar issues boas para iniciantes.",
    "Publicar o roteiro e este checklist no repositório.",
    "Definir como aceitar contribuições de dados (fala, telas) com consentimento.",
    "Fazer uma chamada pública de revisores de acessibilidade."
   ],
   "entregaveis": "canal da comunidade, issues para iniciantes, regras de contribuição de dados.",
   "pronto": "a primeira contribuição externa é aceita seguindo o processo de A2.",
   "depende": [
    "A2",
    "E1"
   ],
   "perguntas": [
    "Q-19"
   ],
   "versao": "0.97.0",
   "fase": "contínua",
   "precisa": "primeira contribuição externa"
  },
  {
   "id": "U4",
   "etapa": "U",
   "titulo": "Empacotamento e distribuição",
   "objetivo": "entregar o app por canais que aceitam o projeto.",
   "tarefas": [
    "Assinar as versões e publicar notas de versão com versionamento semântico.",
    "Preparar o F-Droid: build a partir do código-fonte e nenhuma dependência proprietária.",
    "Se o autor escolher a Google Play, preparar a declaração de ferramenta de acessibilidade exigida pela política.",
    "Separar o download dos modelos do app, com verificação de integridade."
   ],
   "entregaveis": "pacotes assinados, metadados de loja.",
   "pronto": "o pacote instala do zero num aparelho de 4 GB e baixa os modelos com integridade conferida.",
   "depende": [
    "P5"
   ],
   "perguntas": [
    "Q-20",
    "Q-22"
   ],
   "versao": "0.98.0",
   "fase": "4"
  },
  {
   "id": "U5",
   "etapa": "U",
   "titulo": "Versão de testes aberta",
   "objetivo": "abrir para mais pessoas antes da 1.0.",
   "tarefas": [
    "Publicar a versão de testes para famílias voluntárias.",
    "Criar um jeito de relatar problema por voz (\"algo deu errado\"), sem enviar dados sem \"sim\".",
    "Acompanhar as falhas graves e corrigir antes da 1.0."
   ],
   "entregaveis": "versão de testes publicada, relatos organizados.",
   "pronto": "a versão de testes termina com zero erro grave aberto.",
   "depende": [
    "U4",
    "R6",
    "E6"
   ],
   "perguntas": [
    "Q-25"
   ],
   "versao": "0.99.0",
   "fase": "4",
   "precisa": "testadores de fora"
  },
  {
   "id": "U6",
   "etapa": "U",
   "titulo": "Lançamento 1.0 e manutenção",
   "objetivo": "lançar a primeira versão aberta e mantê-la.",
   "tarefas": [
    "Publicar a 1.0 nos canais escolhidos, com documentação e guias.",
    "Definir como acompanhar as atualizações dos apps-alvo (teste noturno de K5).",
    "Definir prazos para corrigir falhas de segurança.",
    "Planejar com o autor a etapa seguinte (S)."
   ],
   "entregaveis": "versão 1.0, política de manutenção.",
   "pronto": "1.0 publicada e instalada por um familiar seguindo só o guia.",
   "depende": [
    "U5",
    "U1",
    "U2"
   ],
   "perguntas": [
    "Q-20",
    "Q-25",
    "Q-35"
   ],
   "versao": "1.00.0",
   "fase": "4",
   "portao": "Lançamento 1.0",
   "precisa": "um familiar instalando sozinho"
  },
  {
   "id": "S1",
   "etapa": "S",
   "titulo": "Conjunto de teste de apps desconhecidos",
   "objetivo": "ter um teste justo e fixo para apps que o modelo nunca viu.",
   "tarefas": [
    "Escolher apps e tarefas de teste que nunca entram no treino.",
    "Definir o sucesso de cada tarefa pelo sinal na tela.",
    "Proteger o conjunto no CI para que nada dele entre no treino."
   ],
   "entregaveis": "conjunto de teste de apps desconhecidos.",
   "pronto": "o conjunto está versionado e o CI barra qualquer uso dele no treino.",
   "depende": [
    "F2"
   ],
   "perguntas": [],
   "versao": "1.01.0",
   "fase": "5"
  },
  {
   "id": "S2",
   "etapa": "S",
   "titulo": "Generalização do tradutor de tela",
   "objetivo": "fazer o tradutor de tela entender apps que nunca viu.",
   "tarefas": [
    "Ampliar o explorador (F6) para dezenas de apps comuns fora do recorte.",
    "Treinar com objetivos genéricos: achar, abrir, rolar e voltar.",
    "Medir no conjunto S1 a cada versão."
   ],
   "entregaveis": "tradutor v2, cartão de modelo.",
   "pronto": "a taxa de tarefas concluídas em S1 está medida e publicada no painel.",
   "depende": [
    "S1",
    "R6",
    "K5"
   ],
   "perguntas": [
    "Q-25"
   ],
   "versao": "1.02.0",
   "fase": "5"
  },
  {
   "id": "S3",
   "etapa": "S",
   "titulo": "Redes sociais",
   "objetivo": "rolar, abrir comentários e postar, sempre com confirmação antes de falar pela pessoa.",
   "tarefas": [
    "Mapear tarefas do Instagram e similares: rolar, abrir post, ler comentário, curtir e postar.",
    "Tratar curtir, comentar e postar como ações que falam pela pessoa: confirmar sempre.",
    "Dizer que postou só quando o app mostrar o post publicado.",
    "Achar opções escondidas em menus."
   ],
   "entregaveis": "suporte a redes sociais.",
   "pronto": "as tarefas mapeadas passam por voz e nenhuma postagem sai sem confirmação.",
   "depende": [
    "S2"
   ],
   "perguntas": [],
   "versao": "1.03.0",
   "fase": "5"
  },
  {
   "id": "S4",
   "etapa": "S",
   "titulo": "Limites e recusa honesta",
   "objetivo": "dizer com clareza o que a assistente não faz.",
   "tarefas": [
    "Manter bancos, compras e pagamentos fora, com a recusa explicada.",
    "Detectar telas de pagamento e de senha e parar.",
    "Explicar quando um app não pode ser operado e oferecer outra saída."
   ],
   "entregaveis": "lista de recusas, detector de telas sensíveis.",
   "pronto": "zero ação em telas de pagamento ou senha no conjunto de teste.",
   "depende": [
    "S2"
   ],
   "perguntas": [],
   "versao": "1.04.0",
   "fase": "5"
  },
  {
   "id": "S5",
   "etapa": "S",
   "titulo": "Portão 5",
   "objetivo": "decidir se a cobertura ampliada entra para todos.",
   "tarefas": [
    "Repetir os ensaios com pessoas nas tarefas novas, com o protocolo de R1 ampliado.",
    "Atualizar o modelo de ameaças (E4) com as redes sociais.",
    "Levar ao autor o resultado e os limites."
   ],
   "entregaveis": "relatório do portão 5.",
   "pronto": "o autor aprova a liberação das tarefas novas pelo critério de Q-25.",
   "depende": [
    "S3",
    "S4",
    "R1"
   ],
   "perguntas": [
    "Q-25"
   ],
   "versao": "1.05.0",
   "fase": "5",
   "portao": "Portão 5"
  },
  {
   "id": "T1",
   "etapa": "T",
   "titulo": "Critério e decisão",
   "objetivo": "decidir com evidência se é preciso um sistema próprio.",
   "tarefas": [
    "Listar as funções candidatas e o que o Android comum oferece para cada uma.",
    "Juntar a evidência dos portões 3 e 4: o que faltou e quanto fez falta para a pessoa.",
    "Levar ao autor e registrar a decisão em ADR."
   ],
   "entregaveis": "ADR da decisão.",
   "pronto": "o autor decide seguir ou não, pelo critério de Q-23.",
   "depende": [
    "P5",
    "R6"
   ],
   "perguntas": [
    "Q-23",
    "Q-24"
   ],
   "versao": "1.06.0",
   "fase": "6"
  },
  {
   "id": "T2",
   "etapa": "T",
   "titulo": "Estudo da base",
   "objetivo": "entender o custo de manter um sistema baseado em Android.",
   "tarefas": [
    "Estudar a compilação do AOSP para um aparelho de 4 GB que aceite imagem própria.",
    "Levantar o custo de acompanhar as atualizações de segurança.",
    "Listar aparelhos com bootloader desbloqueável e drivers disponíveis."
   ],
   "entregaveis": "estudo de viabilidade.",
   "pronto": "custo de manutenção e lista de aparelhos aprovados pelo autor.",
   "depende": [
    "T1"
   ],
   "perguntas": [
    "Q-23"
   ],
   "versao": "1.07.0",
   "fase": "6"
  },
  {
   "id": "T3",
   "etapa": "T",
   "titulo": "Protótipo da função",
   "objetivo": "provar só a função que justificou o sistema.",
   "tarefas": [
    "Construir a imagem mínima com essa função (por exemplo, a montagem C do experimento de memória).",
    "Medir na mesma bancada de O1.",
    "Revisar a segurança com o modelo de ameaças, principalmente se a função for desbloqueio."
   ],
   "entregaveis": "imagem protótipo, medições.",
   "pronto": "a função mostra ganho medido contra o Android comum na mesma bancada.",
   "depende": [
    "T2",
    "O1",
    "E4"
   ],
   "perguntas": [
    "Q-22",
    "Q-24"
   ],
   "versao": "1.08.0",
   "fase": "6"
  },
  {
   "id": "T4",
   "etapa": "T",
   "titulo": "Seguir ou parar",
   "objetivo": "decidir se o sistema próprio vira parte do projeto.",
   "tarefas": [
    "Comparar o ganho medido com o custo de manutenção.",
    "Levar ao autor e registrar a decisão em ADR.",
    "Se parar, arquivar o protótipo com o relatório."
   ],
   "entregaveis": "decisão final.",
   "pronto": "decisão registrada e comunicada no repositório.",
   "depende": [
    "T3"
   ],
   "perguntas": [
    "Q-23"
   ],
   "versao": "1.09.0",
   "fase": "6"
  }
 ]
};
