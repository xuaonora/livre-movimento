# Como contribuir com o Livre Movimento

Obrigado por querer ajudar. O Livre Movimento é uma assistente de voz que roda inteira no celular, para quem não consegue usar o aparelho pelas mãos ou pela tela. Toda contribuição precisa respeitar quem vai usar: idosos e pessoas com Parkinson, tremor ou perda de membros.

Antes de começar, leia o [código de conduta](CODE_OF_CONDUCT.md) e a [governança](GOVERNANCE.md), que diz quem decide o quê.

## O que nunca entra no repositório

Isto vale para código, testes, issues e PRs:

- **Áudio de qualquer tipo**, nem de teste. Voz é dado biométrico sensível (LGPD).
- **Contato real, conversa real, número de telefone real.** Use só os dados fictícios do projeto (as duas Anas, a agenda e as conversas de teste). Número de teste leva a palavra "fictício" na mesma linha.
- **Chave, senha, token** ou qualquer segredo.
- **CPF, documento ou foto de pessoa real.** CPF de teste leva "fictício" na mesma linha.
- **Modelo ou peso pronto de terceiros.** Toda a IA é treinada pelo projeto, do zero. Biblioteca só entra se não aprende nem decide.
- **Pesos de modelo, arquivos de base de dados ou compactados** (`.onnx`, `.pt`, `.parquet`, `.zip` e afins), nem os do projeto. De uma base de dados aberta, só entra a ficha dela, em `data/bases/`.

A regra completa é a [política de dados de desenvolvimento](docs/decisoes/ADR-0024-politica-de-dados.md) (ADR-0024). Dado de teste fica em `data/ficticios/`, com a palavra "fictício" nas primeiras linhas. A barreira de commit e o conferidor da pasta `data/` recusam o que estiver fora dela sozinhos. Mesmo assim, a responsabilidade é de quem envia.

## Abrir uma issue

Use um dos modelos:

- **Erro:** algo que não funciona como deveria. Diga o que fez, o que esperava e o que aconteceu. Nunca anexe gravação de voz nem print com contato ou conversa real.
- **Ideia:** algo novo ou diferente. Ideias que mudam o comportamento da assistente, os dados que ela usa ou o escopo do projeto são decididas pelo autor (veja a [governança](GOVERNANCE.md)). Se o autor aceitar, a ideia vira um ADR em [docs/decisoes/](docs/decisoes/LEIA-ME.md).
- **Ensaio:** o relato de um teste com a assistente (no emulador, num aparelho ou com uma pessoa). Conte o aparelho, a cena e o que deu certo ou errado. Sem nome, voz ou dado de saúde de ninguém.

Falha de segurança ou de privacidade **não** vai numa issue aberta: fale direto com o projeto pelo contato do [código de conduta](CODE_OF_CONDUCT.md).

## Propor uma mudança (PR)

1. Faça um branch a partir do `main`.
2. Faça commits pequenos, com a mensagem em português, dizendo o que mudou.
3. **Assine cada commit** (veja abaixo).
4. Rode a verificação (veja abaixo) e confira que passa.
5. Abra o PR pelo modelo e preencha os itens de privacidade.
6. A mudança só entra no `main` depois da revisão e da aprovação, como diz a [governança](GOVERNANCE.md).

## Assinar os commits (DCO)

Todo commit precisa da linha `Signed-off-by: Seu Nome <seu@email>`, com o mesmo nome e e-mail do autor do commit. Com ela você declara, pela [certificação de origem do desenvolvedor](DCO.txt) (DCO 1.1), que tem o direito de enviar aquele código.

O git escreve a linha sozinho:

```powershell
git commit -s -m "o que mudou"
```

Esqueceu no último commit? Corrija com:

```powershell
git commit --amend -s --no-edit
```

Commit sem assinatura é recusado pelo gancho local, o merge de um branch com commit sem assinatura é recusado, e o PR também é recusado. Os commits de antes da versão 0.02.0 não têm assinatura e não são reescritos.

## Cessão de direitos (CLA)

O projeto tem licença dupla: GPL-3.0 para todos e uma licença comercial para quem comercializa ([LICENSE](LICENSE) e [LICENSE-COMERCIAL.md](LICENSE-COMERCIAL.md)). Para poder oferecer as duas, o projeto precisa ter os direitos do código. Por isso, **além do DCO**, quem contribui aceita o [acordo de cessão de direitos](CLA.md) antes do primeiro PR entrar.

O acordo ainda é um rascunho e passa por revisão jurídica antes de o repositório abrir.

## Preparar a máquina

Depois de baixar o repositório, ligue os ganchos uma vez:

```powershell
pwsh tools/instalar-ganchos.ps1
```

Eles recusam áudio, contatos reais e chaves, recusam commit sem assinatura, **recusam o merge se a verificação falhar** e só deixam subir o `main` e as tags de versão para o repositório público. **Nunca** use `git commit --no-verify` nem `git merge --no-verify`: eles pulam tudo isso.

As ferramentas (JDK, Android SDK e NDK, Rust e Python, todas em versões fixas) se instalam pelo [guia de instalação](docs/guias/instalacao.md), para Windows, Linux e macOS. Ele termina com dois comandos que precisam passar:

```powershell
pwsh tools/verificar-ambiente.ps1
pwsh tools/ambiente/compilar-prova.ps1
```

As versões ficam num arquivo só, [tools/ambiente/versoes.toml](tools/ambiente/versoes.toml). Não troque uma versão no seu PR sem combinar antes numa issue.

## Rodar a verificação

Tudo pelo terminal, com um comando só. Ele precisa terminar com "Resultado: tudo certo":

```powershell
pwsh tools/verificar.ps1
```

Ele confere a organização da pasta, as licenças, a barreira, a pasta `data/` (a política de dados), a assinatura dos commits do seu branch, a formatação dos textos (veja o `.editorconfig`), as versões fixas dos workflows, o Python (ruff e testes) e, quando existirem, o app (lint do Android, formatação e testes) e o runtime em Rust. O que ainda não existe aparece como "pulado", com o motivo. Opções úteis:

- `-Partes python,ruff`: só algumas partes;
- `-Emulador`: também os testes do app num emulador ligado;
- `-Relatorio <arquivo>`: grava o resultado num arquivo.

O mesmo script roda no GitHub em todo PR (`.github/workflows/ci.yml`), dividido em jobs, e o resultado de cada job aparece no resumo da execução. O gancho de merge roda ele sozinho: um merge com teste quebrado é recusado.

Para formatar o Python antes do commit: `python -m ruff --config tools/qualidade/ruff.toml format .`

## Arquivos novos

- Siga a [organização da pasta](docs/metodo/organizacao.md): nada solto na raiz, cada coisa na sua subpasta.
- Todo arquivo de código leva no topo:

  ```text
  SPDX-FileCopyrightText: 2026 Buritelo
  SPDX-License-Identifier: GPL-3.0-only
  ```

  (como comentário da linguagem). Textos `.md` já estão cobertos pelo [REUSE.toml](REUSE.toml).
