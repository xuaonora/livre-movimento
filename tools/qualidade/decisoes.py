# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Confere o registro de decisões (A4): perguntas Q-xx, ADRs e as ligações entre eles e o catálogo.

Uso:  python tools/qualidade/decisoes.py

Em docs/decisoes/:
- perguntas/Q-NN.md: existe um registro para cada pergunta de Q-01 a Q-37 e para toda Q-xx que o catálogo cita;
  cada um tem o título "# Q-NN · ...", os campos Rótulo (decisão-do-autor), Situação (decidida ou em aberto),
  Data, Dono, Subfases e ADR, e as seções "Pergunta" e "Resposta do dono" preenchidas;
- as Subfases de cada registro são exatamente as do catálogo que citam aquela pergunta;
- uma pergunta "em aberto" está nas decisões abertas do andamento.js, e uma "decidida" não está;
- ADR-NNNN-<tema>.md: números em ordem, sem pular nem repetir; título "# ADR-NNNN · ..."; os campos Situação,
  Data, Dono, Perguntas e Aprovação; as seções Contexto, Decisão e Consequências preenchidas; um ADR aceito
  tem aprovação com data, um proposto ainda não tem;
- pergunta e ADR apontam um para o outro;
- o LEIA-ME.md da pasta lista todo ADR e toda pergunta, com a situação certa.
Sai com código 1 se achar problema.
"""

import json
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parents[2]
PRIMEIRA, ULTIMA = 1, 37
ROTULO = "decisão-do-autor"
SITUACOES_PERGUNTA = ("decidida", "em aberto")
DATA = re.compile(r"\b\d{4}-\d{2}-\d{2}\b")
CAMPO = re.compile(r"^\|\s*([^|]+?)\s*\|\s*(.*?)\s*\|\s*$")
SUBFASE = re.compile(r"\b([A-U]\d{1,2})\b")
PERGUNTA = re.compile(r"\bQ-(\d{2})\b")
ADR = re.compile(r"\bADR-(\d{4})\b")
NOME_ADR = re.compile(r"^ADR-(\d{4})-[a-z0-9-]+\.md$")
SUBSTITUIDO = re.compile(r"^substituído pelo ADR-(\d{4})$")


def ler_js(caminho, variavel):
    texto = caminho.read_text(encoding="utf-8")
    return json.loads(texto.rsplit(f"window.{variavel} =", 1)[1].strip().rstrip(";"))


def ler_md(caminho):
    """Devolve (título, campos da primeira tabela, seções)."""
    linhas = caminho.read_text(encoding="utf-8").splitlines()
    titulo = linhas[0] if linhas else ""
    campos, secoes, atual = {}, {}, None
    for linha in linhas[1:]:
        if linha.startswith("## "):
            atual = linha[3:].strip()
            secoes[atual] = []
        elif atual is not None:
            secoes[atual].append(linha)
        else:
            m = CAMPO.match(linha)
            if m and m.group(1) not in ("Campo", "---"):
                campos[m.group(1)] = m.group(2)
    return titulo, campos, {k: "\n".join(v).strip() for k, v in secoes.items()}


def qid(n):
    return f"Q-{n:02d}"


def conferir(raiz=RAIZ):
    """Devolve (achados, resumo). Sem achados, está tudo certo."""
    pasta = raiz / "docs" / "decisoes"
    achados = []
    catalogo = ler_js(raiz / "acompanhamento" / "catalogo.js", "CATALOGO")
    andamento = ler_js(raiz / "acompanhamento" / "andamento.js", "ANDAMENTO")

    citadas = {}
    for s in catalogo["subfases"]:
        for q in s.get("perguntas", []):
            citadas.setdefault(q, set()).add(s["id"])
    abertas = {d["id"] for d in andamento.get("decisoes_abertas", []) if re.fullmatch(r"Q-\d{2}", d["id"])}

    # --- Perguntas ---
    arquivos_q = {p.stem: p for p in (pasta / "perguntas").glob("Q-*.md")} if (pasta / "perguntas").is_dir() else {}
    esperadas = {qid(n) for n in range(PRIMEIRA, ULTIMA + 1)} | set(citadas)
    for q in sorted(esperadas - set(arquivos_q)):
        achados.append(f"falta o registro da pergunta {q} (docs/decisoes/perguntas/{q}.md)")
    perguntas = {}
    for q, caminho in sorted(arquivos_q.items()):
        rel = f"perguntas/{caminho.name}"
        if not re.fullmatch(r"Q-\d{2}", q):
            achados.append(f"{rel}: nome fora do padrão Q-NN.md")
            continue
        titulo, campos, secoes = ler_md(caminho)
        perguntas[q] = campos
        if not titulo.startswith(f"# {q} · "):
            achados.append(f"{rel}: o título precisa começar com '# {q} · '")
        if campos.get("Rótulo") != ROTULO:
            achados.append(f"{rel}: o rótulo precisa ser '{ROTULO}'")
        situacao = campos.get("Situação")
        if situacao not in SITUACOES_PERGUNTA:
            achados.append(f"{rel}: situação '{situacao}' (use: {', '.join(SITUACOES_PERGUNTA)})")
        if not DATA.search(campos.get("Data", "")):
            achados.append(f"{rel}: falta a data (AAAA-MM-DD)")
        if not campos.get("Dono"):
            achados.append(f"{rel}: falta o dono")
        if "Subfases" not in campos:
            achados.append(f"{rel}: falta o campo Subfases")
        else:
            tem = set(SUBFASE.findall(campos["Subfases"]))
            deve = citadas.get(q, set())
            if tem != deve:
                falta, sobra = sorted(deve - tem), sorted(tem - deve)
                achados.append(
                    f"{rel}: as subfases não batem com o catálogo"
                    + (f" (faltam {', '.join(falta)})" if falta else "")
                    + (f" (sobram {', '.join(sobra)})" if sobra else "")
                )
        if "ADR" not in campos:
            achados.append(f"{rel}: falta o campo ADR ('—' se não houver)")
        for secao in ("Pergunta", "Resposta do dono"):
            if not secoes.get(secao):
                achados.append(f"{rel}: falta a seção '## {secao}' preenchida")
        if situacao == "em aberto" and q not in abertas:
            achados.append(f"{rel}: está em aberto, mas não está nas decisões abertas do andamento.js")
        if situacao == "decidida" and q in abertas:
            achados.append(f"{rel}: está decidida, mas ainda está nas decisões abertas do andamento.js")
    for q in sorted(abertas - set(arquivos_q)):
        achados.append(f"o andamento.js tem {q} em aberto, mas não há registro dela")

    # --- ADRs ---
    adrs = {}
    for caminho in sorted(pasta.glob("ADR-*.md")):
        m = NOME_ADR.match(caminho.name)
        if not m:
            achados.append(f"{caminho.name}: nome fora do padrão ADR-NNNN-<tema>.md (minúsculas e hífens)")
            continue
        numero = m.group(1)
        if numero in adrs:
            achados.append(f"{caminho.name}: o número ADR-{numero} se repete")
            continue
        titulo, campos, secoes = ler_md(caminho)
        adrs[numero] = (caminho, campos)
        if not titulo.startswith(f"# ADR-{numero} · "):
            achados.append(f"{caminho.name}: o título precisa começar com '# ADR-{numero} · '")
        for campo in ("Situação", "Data", "Dono", "Perguntas", "Aprovação"):
            if not campos.get(campo):
                achados.append(f"{caminho.name}: falta o campo {campo}")
        if campos.get("Data") and not DATA.search(campos["Data"]):
            achados.append(f"{caminho.name}: a data precisa ser AAAA-MM-DD")
        for secao in ("Contexto", "Decisão", "Consequências"):
            if not secoes.get(secao):
                achados.append(f"{caminho.name}: falta a seção '## {secao}' preenchida")
    numeros = sorted(int(n) for n in adrs)
    if numeros and numeros != list(range(1, len(numeros) + 1)):
        achados.append(f"os ADRs precisam ir de ADR-0001 em diante, sem pular: há {', '.join(f'{n:04d}' for n in numeros)}")
    for numero, (caminho, campos) in sorted(adrs.items()):
        situacao = campos.get("Situação", "")
        aprovacao = campos.get("Aprovação", "")
        sub = SUBSTITUIDO.match(situacao)
        if situacao not in ("proposto", "aceito", "rejeitado") and not sub:
            achados.append(
                f"{caminho.name}: situação '{situacao}' (use: proposto, aceito, rejeitado ou substituído pelo ADR-NNNN)"
            )
        if sub and sub.group(1) not in adrs:
            achados.append(f"{caminho.name}: substituído por um ADR que não existe (ADR-{sub.group(1)})")
        if situacao == "aceito" and not DATA.search(aprovacao):
            achados.append(f"{caminho.name}: um ADR aceito precisa da aprovação do dono com data")
        if situacao == "proposto" and aprovacao not in ("—", "-"):
            achados.append(f"{caminho.name}: um ADR proposto ainda não tem aprovação ('—')")
        for n in PERGUNTA.findall(campos.get("Perguntas", "")):
            q = f"Q-{n}"
            if q not in perguntas:
                achados.append(f"{caminho.name}: cita {q}, que não tem registro")
            elif f"ADR-{numero}" not in perguntas[q].get("ADR", ""):
                achados.append(f"{caminho.name}: cita {q}, mas o registro de {q} não aponta para ADR-{numero}")
    for q, campos in sorted(perguntas.items()):
        for numero in ADR.findall(campos.get("ADR", "")):
            if numero not in adrs:
                achados.append(f"perguntas/{q}.md: aponta para ADR-{numero}, que não existe")
            elif q not in adrs[numero][1].get("Perguntas", ""):
                achados.append(f"perguntas/{q}.md: aponta para ADR-{numero}, mas o ADR não cita {q}")

    # --- Índice (LEIA-ME.md) ---
    indice = pasta / "LEIA-ME.md"
    texto = indice.read_text(encoding="utf-8") if indice.exists() else ""
    if not texto:
        achados.append("falta docs/decisoes/LEIA-ME.md")
    linhas = texto.splitlines()

    def no_indice(alvo, situacao, nome):
        linha = next((x for x in linhas if f"]({alvo})" in x), None)
        if linha is None:
            achados.append(f"o LEIA-ME.md de docs/decisoes não lista {nome}")
        elif situacao and linha.rstrip(" |").rsplit("|", 1)[-1].strip() != situacao:
            achados.append(f"o LEIA-ME.md de docs/decisoes mostra {nome} com a situação errada (é '{situacao}')")

    if texto:
        for numero, (caminho, campos) in sorted(adrs.items()):
            no_indice(caminho.name, campos.get("Situação"), f"ADR-{numero}")
        for q, campos in sorted(perguntas.items()):
            no_indice(f"perguntas/{q}.md", campos.get("Situação"), q)

    decididas = sum(1 for c in perguntas.values() if c.get("Situação") == "decidida")
    aceitos = sum(1 for _, c in adrs.values() if c.get("Situação") == "aceito")
    resumo = (
        f"Decisões: {len(perguntas)} perguntas com registro ({decididas} decididas, {len(perguntas) - decididas} em aberto), "
        f"{len(adrs)} ADR(s) ({aceitos} aceito(s)), ligadas a {sum(len(v) for v in citadas.values())} citações do catálogo."
    )
    return achados, resumo


def main():
    achados, resumo = conferir()
    if achados:
        print("Decisões: problemas encontrados:")
        print("\n".join(f"  - {a}" for a in achados))
        return 1
    print(resumo)
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
