# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Confere o acompanhamento depois de cada edição.

Uso:  python acompanhamento/conferir.py

Lê catalogo.js e andamento.js, confere o formato e as regras do CLAUDE.md (seção 7)
e mostra um resumo curto. Sai com código 1 se achar erro.
"""

import json
import pathlib
import re
import sys

PASTA = pathlib.Path(__file__).resolve().parent
SITUACOES = {"em andamento", "em revisão", "feito", "bloqueado"}
TIPOS = {"entrega", "andamento", "auditoria", "decisão", "correção"}
VERSAO = re.compile(r"^\d+\.\d{2}\.\d+$")


def ler(nome, variavel):
    texto = (PASTA / nome).read_text(encoding="utf-8")
    marca = f"window.{variavel} ="
    achou = re.search(rf"^window\.{variavel}\s*=", texto, re.M)
    if not achou:
        sys.exit(f"ERRO: {nome} não tem uma linha começando com '{marca}'.")
    corpo = texto[achou.end() :].strip()
    if corpo.endswith(";"):
        corpo = corpo[:-1]
    try:
        return json.loads(corpo)
    except json.JSONDecodeError as erro:
        sys.exit(f"ERRO: {nome} não é JSON válido depois de '{marca}': {erro}")


# Organização da pasta (docs/metodo/organizacao.md): o que pode ficar solto na raiz
# e quais pastas de topo não precisam de LEIA-ME (geradas por ferramenta).
RAIZ_PERMITIDOS = {
    "CLAUDE.md",
    "LEIA-ME.md",
    "README.md",
    "CONTRIBUTING.md",
    "CODE_OF_CONDUCT.md",
    "GOVERNANCE.md",
    "CLA.md",
    "DCO.txt",
    "SECURITY.md",
    "CHANGELOG.md",
    "NOTICE",
    "REUSE.toml",
    ".gitignore",
    ".gitattributes",
    ".editorconfig",
    "settings.gradle.kts",
    "build.gradle.kts",
    "gradle.properties",
    "gradlew",
    "gradlew.bat",
    "Cargo.toml",
    "Cargo.lock",
    "pyproject.toml",
    "local.properties",
}
PASTAS_SEM_LEIAME = {"gradle", "build", "target", "node_modules", "LICENSES"}


def conferir_organizacao():
    raiz = PASTA.parent
    erros = []
    for item in sorted(raiz.iterdir()):
        nome = item.name
        if nome.startswith("."):
            continue
        if item.is_file():
            if nome not in RAIZ_PERMITIDOS and not nome.startswith("LICENSE"):
                erros.append(f"organização: arquivo solto na raiz: {nome} (ponha numa subpasta, veja docs/metodo/organizacao.md)")
        elif nome not in PASTAS_SEM_LEIAME and not (item / "LEIA-ME.md").exists():
            erros.append(f"organização: a pasta {nome}/ não tem LEIA-ME.md")
    return erros


def main():
    catalogo = ler("catalogo.js", "CATALOGO")
    andamento = ler("andamento.js", "ANDAMENTO")
    subfases = {s["id"]: s for s in catalogo["subfases"]}
    erros = []

    for chave in ("atualizado", "versao_atual", "proxima", "subfases", "decisoes_abertas", "diario"):
        if chave not in andamento:
            erros.append(f"falta a chave '{chave}' no andamento.js")

    for sid, estado in andamento.get("subfases", {}).items():
        if sid not in subfases:
            erros.append(f"subfase '{sid}' não existe no catálogo")
            continue
        if estado.get("situacao") not in SITUACOES:
            erros.append(f"{sid}: situação '{estado.get('situacao')}' inválida (use {sorted(SITUACOES)})")
        if estado.get("versao") and estado["versao"].split(".")[:2] != subfases[sid]["versao"].split(".")[:2]:
            erros.append(f"{sid}: versão {estado['versao']} não é a do catálogo ({subfases[sid]['versao']})")
        total = len(subfases[sid]["tarefas"])
        for n in estado.get("tarefas", []):
            if not isinstance(n, int) or not 1 <= n <= total:
                erros.append(f"{sid}: tarefa {n} não existe (a subfase tem {total})")
        if estado.get("situacao") == "feito":
            faltam = [d for d in subfases[sid]["depende"] if andamento["subfases"].get(d, {}).get("situacao") != "feito"]
            if faltam:
                erros.append(f"{sid} está 'feito', mas depende de {faltam}, que não estão feitas")
        if estado.get("situacao") == "bloqueado" and not estado.get("motivo"):
            erros.append(f"{sid}: 'bloqueado' precisa de 'motivo'")

    for i, entrada in enumerate(andamento.get("diario", []), 1):
        for chave in ("data", "versao", "subfase", "tipo", "titulo", "feito"):
            if chave not in entrada:
                erros.append(f"diário, entrada {i}: falta '{chave}'")
        if entrada.get("tipo") not in TIPOS:
            erros.append(f"diário, entrada {i}: tipo '{entrada.get('tipo')}' inválido (use {sorted(TIPOS)})")
        if entrada.get("versao") and not VERSAO.match(entrada["versao"]):
            erros.append(f"diário, entrada {i}: versão '{entrada['versao']}' fora do formato 0.NN.P")
    datas = [e.get("data", "") for e in andamento.get("diario", [])]
    if datas != sorted(datas):
        erros.append("o diário não está em ordem de data (entrada nova vai sempre no fim)")

    prox = andamento.get("proxima", {}).get("subfase")
    if prox and prox not in subfases:
        erros.append(f"próxima subfase '{prox}' não existe no catálogo")

    erros += conferir_organizacao()

    feitas = sum(1 for e in andamento.get("subfases", {}).values() if e.get("situacao") == "feito")
    print(f"Catálogo: {len(catalogo['etapas'])} etapas, {len(subfases)} subfases.")
    print(
        f"Andamento: versão atual {andamento.get('versao_atual')}, {feitas} de {len(subfases)} subfases feitas, "
        f"{len(andamento.get('diario', []))} entradas no diário. Próxima: {prox}."
    )
    if erros:
        print("\nProblemas:")
        for e in erros:
            print(" -", e)
        sys.exit(1)
    print("Tudo certo.")


if __name__ == "__main__":
    # No Windows a tela não usa UTF-8 por padrão: sem isto, os acentos saem trocados (achado na A3).
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    main()
