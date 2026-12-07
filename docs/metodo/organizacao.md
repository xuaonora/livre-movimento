# Organização da pasta

Pedido do dono (03/12/2026): **organização máxima, sempre.** Tudo do projeto fica numa pasta só, `B:\buritelo - livre movimento`, com subpastas, e toda sessão deixa a pasta mais arrumada do que encontrou.

## O mapa

```text
B:\buritelo - livre movimento\
├── CLAUDE.md            guia do agente (lido em toda sessão)
├── LEIA-ME.md           mapa da pasta, para quem chega
├── README.md            a apresentação do projeto, para quem abre o repositório
├── LICENSE              o texto da GPL-3.0 (só a versão 3)
├── LICENSE-COMERCIAL.md o aviso da licença comercial (Q-19)
├── CONTRIBUTING.md      como contribuir: issue, PR, assinatura (DCO) e verificação (A2)
├── CODE_OF_CONDUCT.md   o código de conduta, com o contato para denúncias (A2)
├── GOVERNANCE.md        quem decide o quê e quem revisa o quê (A2)
├── CLA.md               o acordo de cessão de direitos, ainda rascunho (A2, Q-19)
├── DCO.txt              o texto oficial da certificação de origem 1.1 (A2)
├── REUSE.toml           a licença dos arquivos que não levam cabeçalho (padrão REUSE)
├── .gitignore           o que fica fora do git (originais\, menos o LEIA-ME, e docs\captacao\)
├── .gitattributes       fim de linha LF para todo texto (A3)
├── .editorconfig        as regras de formatação que os editores seguem (A3)
├── LICENSES\            os textos das licenças, no padrão REUSE
├── .github\             modelos de issue e de PR (A2), os workflows do CI, do DCO e do Scorecard e o Dependabot (A3)
├── acompanhamento\      checklist em HTML, catálogo, andamento e o conferidor
├── app\                 o app Android, em Kotlin
├── core\                módulos Kotlin do núcleo
├── feature\             módulos Kotlin de cada função (WhatsApp, SMS, telefone…)
├── ml\                  treino dos modelos M1 a M8, em Python
├── runtime\             execução dos modelos no celular, em Rust
├── tools\               scripts (pwsh e Python): a verificação (verificar.ps1), a da máquina (verificar-ambiente.ps1), os ganchos do git, os conferidores (qualidade\), as versões fixas, o instalador e a prova de compilação (ambiente\, B1) os emuladores de referência (emuladores\, B2) e a carga dos dados fictícios no emulador (dados\, B3)
├── data\                só dados fictícios (ficticios\) e as fichas das bases abertas (bases\), pela política de dados (ADR-0024); nunca áudio
├── docs\
│   ├── metodo\          como trabalhamos: prompt padrão, modelos, ajustes, esta organização, o rito do portão
│   ├── projeto\         o que o dono decidiu (decisões Q-01 a Q-37), como ele escreveu
│   ├── guias\           guias para quem contribui: o de instalação da máquina (B1) e os limites do emulador (B2)
│   ├── decisoes\        o registro de decisões: os ADRs e um registro por pergunta (perguntas\Q-01.md a Q-37.md) (A4)
│   ├── fases\           um plano, um relatório e uma pasta de evidências por versão (nasce na 0.01.0)
│   └── historico\       documentos que saíram de uso (nasce quando precisar)
└── originais\           os documentos do dono, só para ler
    ├── word\            relatório inicial e questionários
    └── impressao\       os PDFs, com ABNT\ e PARA A GRAFICA\
```

As pastas do código entraram na A1 (0.01.0), como o Checklist de execução pede, cada uma com o seu `LEIA-ME.md`. Os arquivos de todo repositório aberto (`CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `GOVERNANCE.md`, `CLA.md`, `DCO.txt` e a pasta `.github\`) entraram na A2 (0.02.0). A `.github\` começa com ponto e não leva `LEIA-ME.md`: o GitHub e o Codeberg leem os modelos dali. A verificação (`tools\verificar.ps1`), os conferidores de `tools\qualidade\`, o `.editorconfig`, o `.gitattributes` com LF e os workflows do CI entraram na A3 (0.03.0). O registro de decisões (`docs\decisoes\`), o conferidor dele e o rito do portão entraram na A4 (0.04.0). As versões fixas das ferramentas, o instalador e a prova de compilação (`tools\ambiente\`), o `tools\verificar-ambiente.ps1` e o guia de instalação (`docs\guias\`) entraram na B1 (0.06.0). Os emuladores de referência (`tools\emuladores\`) e a nota de limites do emulador (`docs\guias\limites-do-emulador.md`) entraram na B2 (0.07.0); os emuladores em si (imagens e snapshots, de 5 GB ou mais cada) ficam fora do projeto, em `<pasta das ferramentas>\avd`. Os primeiros dados fictícios (`data\ficticios\`: a agenda, as conversas e o roteiro) e o comando que os carrega no emulador (`tools\dados\`) entraram na B3 (0.08.0). As ferramentas em si ficam **fora** da pasta do projeto, numa pasta própria (nesta máquina, `B:\ferramentas`), e as saídas de compilação (`build\`, `target\`, `.gradle\`) nunca entram no git.

## As regras

1. **Nada solto.** Na raiz ficam só o `CLAUDE.md`, o `LEIA-ME.md`, os arquivos padrão de repositório (`README.md`, `LICENSE`, `.gitignore`…) e as pastas do mapa. Todo o resto vai para uma subpasta.
2. **Cada pasta de topo tem um `LEIA-ME.md`** curto: o que fica ali e o que não fica.
3. **Um lugar para cada coisa.** Antes de criar um arquivo, veja no mapa onde ele vai. Se não houver lugar, crie a subpasta certa e ponha no mapa (aqui e no `LEIA-ME.md` da raiz) no mesmo commit.
4. **Nomes:** arquivos novos em minúsculas, com hífen e sem acento (`plano-0.03.0-A3-integracao.md`). Os documentos de uma versão levam a versão no nome. Os originais do dono mantêm o nome que ele deu.
5. **Os originais não mudam.** `originais\` é só leitura: não edite, não renomeie e não mova sem o dono.
6. **Nada se apaga, vai para o histórico.** Documento que saiu de uso vai para `docs\historico\`. Só se apaga o que a própria sessão criou e não serve mais (arquivo de teste, por exemplo).
7. **Arquivo temporário nunca entra na pasta.** Testes, rascunhos e saídas soltas vão para a pasta temporária da sessão. Se algo de teste entrar por engano, saia na mesma sessão.
8. **Sem cópias.** Um documento existe num lugar só. Para citar, use um link. (O `proxima-sessao.md` é a exceção: é a cópia do prompt que foi entregue no chat.)
9. **Toda sessão arruma.** No fim, antes do relatório, confira a pasta: o `conferir.py` acusa arquivo solto na raiz e pasta de topo sem `LEIA-ME.md`. Se a sessão mudou o mapa, atualize este arquivo e o `LEIA-ME.md` da raiz.
