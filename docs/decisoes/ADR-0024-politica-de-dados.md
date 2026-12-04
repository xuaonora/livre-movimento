# ADR-0024 · Política de dados de desenvolvimento

| Campo | Valor |
| --- | --- |
| Situação | aceito |
| Data | 2026-12-03 |
| Dono | João Pedro Nora Bueno, o autor |
| Perguntas | [Q-13](perguntas/Q-13.md), [Q-15](perguntas/Q-15.md), [Q-18](perguntas/Q-18.md) |
| Aprovação | 2026-12-04, pelo autor no chat da sessão da E1 (diário da 0.05.0) |

Nasce na E1 (0.05.0). É a primeira decisão nova do registro: não está entre as ADR00 a ADR23 da seção 22 do Documento de Projeto, mas junta o que ele diz nas seções 13 (governança dos dados), 17 (LGPD) e 23 ("nenhum dado pessoal de usuário entra no repositório").

## Contexto

O projeto vai treinar oito modelos do zero (ADR-0001), e para isso precisa de dados: fala, frases, telas, contatos e conversas de teste. Esses dados chegam por três caminhos, e cada um tem um risco diferente:

- **Dados de teste** (a agenda com as duas Anas, as conversas de teste): o risco é alguém copiar um contato ou uma conversa real "só para testar". O repositório é público desde a 0.02.1: o que entra no git fica no mundo para sempre.
- **Bases abertas** (fala e texto publicados por outros): o risco é usar uma base cuja licença não permite treinar ou distribuir os pesos, e descobrir isso depois que o modelo já está pronto. Como o projeto tem licença dupla e vende uso comercial (Q-19), uma base "não comercial" contaminaria os pesos vendidos.
- **Fala de voluntários** (idosos e pessoas com Parkinson, Q-15): voz é dado biométrico e Parkinson é dado de saúde, os dois "sensíveis" na LGPD (art. 5º, II, e art. 11). Na coleta para treino, o projeto é o controlador e a lei vale por inteiro. Pesquisa com pessoas passa pelo sistema CEP/CONEP (Resolução CNS 466/2012). A Q-15 segue em aberto: depende de financiamento.

A política precisa existir **antes** do primeiro dado (a B3 cria os fictícios, a F1 escolhe as bases) e precisa ser conferida por máquina, não só lida.

Esta política trata dos dados **de desenvolvimento**. Os dados do titular no próprio celular (voz, memória, contatos) seguem o ADR-0002 (local primeiro) e a retenção da Q-13 (45 dias por padrão, com o gerenciador), que nascem na E2, na I1 e na M5.

## Decisão

### 1. Regra base: só dados fictícios

- **Nenhum dado real entra no repositório:** áudio ou gravação de voz, contato, conversa, CPF ou documento, foto de pessoa, chave ou senha. Nem "trocando o nome".
- **No emulador e nos testes, só dados fictícios:** contas, agendas e conversas inventadas pelo projeto. Dados de tela vêm só do emulador, nunca de aparelho de usuário.
- **Como se marca um dado fictício:** ele fica em `data/ficticios/` e diz "fictício" (ou "fictícia") nas 5 primeiras linhas. Número de telefone e CPF, em qualquer arquivo, só com "fictício" na mesma linha.
- **Pesos de modelo não vão para o git:** nem os prontos (que não entram no produto, ADR-0001) nem os do projeto, que serão publicados como anexo de versão. Também não entram arquivos de base de dados (`.parquet`, `.arrow`, `.npy` e afins) nem compactados (`.zip`, `.tar`, `.7z` e afins), que podem esconder qualquer coisa.
- **Voz de teste** é gerada na hora pelos testes e nunca é guardada no repositório.

### 2. Bases de dados abertas: licença conferida e origem registrada

- **Toda base tem uma ficha antes de ser usada**, em `data/bases/<nome>.md`, pelo [modelo de ficha](../../data/bases/modelo-ficha.md) (formato *Datasheets for Datasets*): motivação, composição, coleta e usos recomendados.
- **A ficha registra a origem** (endereço, versão, data) e o **resumo SHA-256** de cada arquivo baixado, para provar que a base usada é a mesma da ficha.
- **A licença é conferida no texto da própria licença**, com data e com quem conferiu. A ficha diz se a licença permite **treinar** e se permite **distribuir os pesos**, inclusive sob a licença comercial.
- **Base "não comercial" (NC), ou que não deixa distribuir os pesos, é só para avaliação** (decisão do dono, 03/12/2026): serve para medir os modelos, e os pesos nunca aprendem com ela. Só vai para treino a base que permite treinar e distribuir os pesos e não é NC.
- **A base em si fica fora da pasta do projeto**, num lugar que a subfase que baixar a primeira base define (F1). No git, só a ficha.
- Baixar uma base grande é decisão de peso grande: pede o dono antes (CLAUDE.md, seção 3).

### 3. Fala de voluntários: consentimento, guarda, prazo e apagamento

Enquanto a Q-15 estiver em aberto, **nenhuma fala de voluntário é gravada**. Quando a coleta acontecer, ela segue estas regras:

- **Antes de gravar:** protocolo aprovado no sistema CEP/CONEP, de preferência com uma instituição de pesquisa parceira; relatório de impacto à proteção de dados (LGPD, arts. 5º, XVII, e 38); medidas de segurança (art. 46) e plano de comunicação de incidentes (art. 48).
- **Consentimento:** Termo de Consentimento Livre e Esclarecido em linguagem simples, lido em voz alta, assinado antes de qualquer gravação; consentimento específico e destacado para dado sensível (art. 11, I), **um para cada uso** (treinar modelos, publicar trechos, usar em artigos). Quem não consegue assinar consente pela forma que o protocolo aprovado prever (representante legal com assentimento da própria pessoa, ou registro gravado do "sim"). A pessoa pode recusar ou sair a qualquer momento, sem perder nada.
- **Guarda:** as gravações nunca entram no repositório nem em serviço de nuvem comum. Ficam cifradas, num armazenamento com acesso só das pessoas do protocolo, com o registro de quem acessou. O nome da pessoa fica separado da gravação (pseudônimo).
- **Prazo** (decisão do dono, 03/12/2026): o do protocolo aprovado no CEP, **no máximo 5 anos depois do fim da pesquisa**, a guarda que a Resolução CNS 466/2012 pede (a confirmar com o CEP). Vencido o prazo, tudo é apagado, inclusive as cópias de trabalho.
- **Apagamento** (decisão do dono, 03/12/2026): quem retira o consentimento tem os dados apagados **em até 30 dias**, inclusive das cópias de trabalho. Modelos já treinados não são refeitos, mas o próximo treino já sai sem os dados dessa pessoa.
- **Nunca se publica áudio bruto** de voluntário: só modelos e métricas. Ninguém tenta identificar um participante.

## Consequências

- **Fica proibido:** commitar áudio, contato, conversa, CPF, chave, peso de modelo, arquivo de base ou compactado; usar base sem ficha completa; treinar com base NC; gravar voluntário antes da Q-15 e do protocolo aprovado.
- **Fica mais fácil:** qualquer contribuidor sabe o que pode subir; a F1 já tem o modelo de ficha; a B3 já sabe como marcar a agenda fictícia; a coleta com voluntários, quando houver financiamento, já tem o roteiro do que o CEP vai pedir.
- **Fica mais difícil:** os pesos do projeto precisam de um lugar próprio de publicação (anexo de versão), definido quando houver o primeiro modelo; uma base boa mas NC não ajuda o treino.
- **Como se confere** (o CI barra o que estiver fora desta política):
  - a **barreira de commit** (`tools/ganchos/barreira.py`) recusa áudio, contatos, chaves, pesos, arquivos de base, compactados, telefone ou CPF sem "fictício" na linha e conversas exportadas;
  - o **conferidor da pasta** (`tools/qualidade/dados.py`) recusa arquivo fora de `data/ficticios/` e `data/bases/`, arquivo que não é texto, dado de teste sem a marca e ficha incompleta ou com base NC para treino;
  - os dois rodam no gancho de commit, na verificação (`pwsh tools/verificar.ps1`) e no CI do GitHub, com testes automáticos (`test_barreira.py` e `test_dados.py`).
- O que a máquina não confere (o protocolo do CEP, o termo, a guarda dos voluntários) é conferido nas auditorias antes de pessoas (E6) e no recrutamento (R2).
