# Livre Movimento 0.01.0 · A1 · Repositório e licença

03/12/2026 · Relatório da entrega. Plano: [plano-0.01.0-A1-repositorio.md](plano-0.01.0-A1-repositorio.md).

## Em uma frase

O projeto agora tem um repositório git (só neste computador), com licença dupla registrada em todos os arquivos, as pastas do código prontas e uma barreira que recusa áudio, contatos reais e chaves antes que entrem no git.

## O que foi feito

- **Git:** criado no `main`, com o primeiro commit só com o método (17 arquivos). A pasta `originais/` ficou fora, só o `LEIA-ME.md` dela entrou, como você decidiu. O trabalho da A1 está no branch `fase/0.01.0-a1`.
- **Licença:** [LICENSE](../../LICENSE) com o texto oficial da GPL-3.0 (só a versão 3), [LICENSE-COMERCIAL.md](../../LICENSE-COMERCIAL.md) avisando da licença comercial e dizendo que o contrato é com a Buritelo, e a marca de licença em todos os 34 arquivos: no topo dos arquivos de código e, para os textos e o catálogo, no [REUSE.toml](../../REUSE.toml).
- **Pastas do código:** `app/`, `core/`, `feature/`, `ml/`, `runtime/`, `tools/` e `data/`, cada uma com um `LEIA-ME.md` dizendo o que vai ali e o que nunca vai. O mapa da [organização](../metodo/organizacao.md) e o [LEIA-ME da raiz](../../LEIA-ME.md) foram atualizados.
- **README:** [README.md](../../README.md) com a visão em três frases, o primeiro recorte e a licença.
- **Barreira de commit** ([tools/](../../tools/LEIA-ME.md)): recusa
  - áudio, pelo nome e também pelo começo do arquivo (pega áudio com o nome trocado);
  - contatos: cartão de contato, banco de contatos e número de telefone sem a palavra "fictício" na mesma linha;
  - chaves e senhas: arquivos de chave, chave privada e tokens conhecidos.

  Ela também recusa **qualquer push** até você decidir onde publicar. Um script liga a barreira numa cópia nova do repositório, e 15 testes automáticos provam cada caso.

## Pronto quando: passou?

| Critério do catálogo | Como foi medido | Resultado |
| --- | --- | --- |
| `reuse lint` passa sem erro | `python -m reuse lint` (versão 6.3.0) no repositório | **Passou**: 34 de 34 arquivos com licença e direitos, "compliant" com a versão 3.3 do padrão REUSE |
| Um commit de teste com um `.wav` é barrado | Com a barreira ligada, `um.wav` (0,1 s de silêncio) copiado para `data/`, `git add` e `git commit` no repositório de verdade | **Passou**: commit recusado ("data/um.wav: é um arquivo de áudio"), código de saída 1, nenhum commit novo; o arquivo saiu e a pasta ficou limpa |

## Verificação

- `tools/verificar.ps1`: ainda não existe (nasce na A3).
- `python acompanhamento/conferir.py`: Tudo certo (inclui a organização: nada solto na raiz, todas as pastas de topo com `LEIA-ME.md`).
- Testes da barreira: 15 de 15 passam. A barreira em modo `tudo` não acha áudio, contato real nem chave em nenhum arquivo do git.
- Links de todos os `.md`: nenhum quebrado.
- Evidências em [evidencias-0.01.0/](evidencias-0.01.0/): [reuse-lint.txt](evidencias-0.01.0/reuse-lint.txt), [commit-wav-barrado.txt](evidencias-0.01.0/commit-wav-barrado.txt) e [teste-barreira.txt](evidencias-0.01.0/teste-barreira.txt).

## Auditoria da entrega anterior

A 0.00.1 (método, acompanhamento e mudança de pasta) estava em ordem. Os 31 arquivos estavam lá (os 27 que vieram da pasta antiga mais os 4 novos), sem caminho antigo, sem link quebrado e com o catálogo certo. Dois achados pequenos:

- o CLAUDE.md dizia "versão atual 0.00.0": corrigido no fechamento desta versão;
- a ferramenta `reuse` não estava instalada: foi instalada nesta subfase, com o seu ok.

## Limitações e o que ficou pendente

- **"Repositório público" e "branch protegida"** viraram, por enquanto, git local com push barrado. A regra do `main` é a do método: só entra o merge que você aprovar. Publicar e proteger a branch num serviço esperam você decidir onde publicar.
- **A barreira pode ser pulada** com `git commit --no-verify`, e só vale numa cópia em que alguém rodou `tools/instalar-ganchos.ps1`. A verificação completa da **A3** vai rodar a barreira em modo `tudo`, para pegar o que escapar.
- **A barreira de telefone** pega celular com DDD e fixo escrito com separador. Um número escrito de outro jeito pode passar. Dados de teste precisam ter "fictício" na mesma linha do número.
- **Fim de linha:** o git avisa que troca o fim de linha (LF/CRLF) dos arquivos. Só os ganchos foram fixados em LF, porque sem isso eles podem quebrar. O resto fica para a formatação da **A3**.
- **`reuse` na máquina:** instalado para o usuário pelo `pip`, com o extra `charset-normalizer`. Sem ele, a ferramenta não abre no Windows.
- **Regras de contribuição, DCO e CLA:** na **A2**, que é a próxima.

## Decisões que precisam do dono

- Onde e quando publicar o repositório (GitHub, GitLab ou Codeberg). Não trava a próxima subfase.
- Trocar os nomes dos PDFs de `originais/impressao/` (continua em aberto, não trava nada).
- Aprovar o merge desta versão no `main` e a tag `v0.01.0`.

## Próxima subfase

0.02.0 · A2 · Regras de contribuição. O prompt vai no chat no fechamento e fica copiado em [docs/metodo/proxima-sessao.md](../metodo/proxima-sessao.md).
