# Modelo de relatório de versão

Copie para `docs/fases/relatorio-<versão>.md` e preencha. Quem lê é o dono, que não é programador: resultado primeiro, frases curtas, nada de jargão sem explicar.

---

```markdown
# Livre Movimento <versão> · <ID> · <título>

<data> · Relatório da entrega. Plano: [plano-<versão>-<ID>-<tema>.md](plano-<versão>-<ID>-<tema>.md).

## Em uma frase

<O que mudou para o projeto, em uma frase que o dono entende.>

## O que foi feito

- ...

## Pronto quando: passou?

| Critério do catálogo | Como foi medido | Resultado |
| --- | --- | --- |
| <"pronto quando" da subfase> | <comando ou ensaio> | **Passou** / **Não passou** (e por quê) |

## Verificação

- `tools/verificar.ps1`: <resultado> (a partir da A3)
- `python acompanhamento/conferir.py`: <resultado>
- Evidências em [evidencias-<versão>/](evidencias-<versão>/): <lista curta>

## Auditoria da entrega anterior

<O que foi conferido da versão anterior no começo da sessão e o que foi achado.>

## Limitações e o que ficou pendente

- ... (e para qual subfase vai, ou se espera o dono)

## Decisões que precisam do dono

- ... (ou "Nenhuma.")

## Próxima subfase

<versão> · <ID> · <título>. O prompt está em docs/metodo/proxima-sessao.md.
```
