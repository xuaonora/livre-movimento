# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Confere a pasta data/ pela política de dados de desenvolvimento (E1, ADR-0024).

Uso:
    python tools/qualidade/dados.py              confere a pasta data/ como está no disco
    python tools/qualidade/dados.py pre-commit   confere só o que está no índice (o gancho chama sozinho)

Regras:
- data/ só tem o LEIA-ME.md e duas pastas: ficticios/ (dados de teste inventados) e bases/ (fichas das
  bases de fala abertas). Nada mais.
- Só texto: .md, .txt, .json, .jsonl, .csv, .tsv, .yaml, .yml e .toml, sem bytes nulos.
- ficticios/: todo arquivo (menos o LEIA-ME.md) diz "fictício" (ou "fictícia") nas 5 primeiras linhas.
- bases/: menos o LEIA-ME.md e o modelo-ficha.md, cada arquivo é uma ficha .md com as seções do modelo
  (Motivação, Composição, Coleta e Usos recomendados) e todos os campos preenchidos (nada vazio nem
  "a conferir"); "Conferida em" é uma data; o "Uso no projeto" é "treino" ou "só avaliação"; uma base
  só serve para treino se permite treinar, permite distribuir os pesos e não é "não comercial" (NC).
Sai com código 1 se achar problema.
"""

import pathlib
import re
import subprocess
import sys

RAIZ = pathlib.Path(__file__).resolve().parents[2]
PASTA = "data"
SUBPASTAS = ("ficticios", "bases")
LEIA_ME = "LEIA-ME.md"
MODELO_FICHA = "modelo-ficha.md"
EXT_TEXTO = {".md", ".txt", ".json", ".jsonl", ".csv", ".tsv", ".yaml", ".yml", ".toml"}
FICTICIO = re.compile(r"fict[íi]ci[oa]", re.I)
LINHAS_DO_CABECALHO = 5
CAMPO = re.compile(r"^\|\s*([^|]+?)\s*\|\s*(.*?)\s*\|\s*$")
DATA = re.compile(r"^\d{4}-\d{2}-\d{2}$")
VAZIO = {"", "—", "-", "...", "…", "a conferir", "a definir"}
CAMPOS_DA_FICHA = (
    "Nome",
    "Origem",
    "Versão",
    "Licença",
    "Permite treinar",
    "Permite distribuir os pesos",
    "Uso no projeto",
    "Conferida em",
    "Conferida por",
    "Resumo dos arquivos (SHA-256)",
)
SECOES_DA_FICHA = ("Motivação", "Composição", "Coleta", "Usos recomendados")
USOS = ("treino", "só avaliação")
NAO_COMERCIAL = re.compile(r"\bNC\b|não comercial|non-?commercial", re.I)


def problemas_da_ficha(caminho, texto):
    achados = []
    campos = {}
    for linha in texto.splitlines():
        m = CAMPO.match(linha)
        if m and m.group(1) not in ("Campo", "---"):
            campos[m.group(1)] = m.group(2)
    for nome in CAMPOS_DA_FICHA:
        valor = campos.get(nome)
        if valor is None:
            achados.append(f"{caminho}: a ficha não tem o campo '{nome}'")
        elif valor.strip().lower() in VAZIO:
            achados.append(f"{caminho}: o campo '{nome}' da ficha está vazio ou 'a conferir'")
    titulos = {linha[3:].strip() for linha in texto.splitlines() if linha.startswith("## ")}
    for secao in SECOES_DA_FICHA:
        if secao not in titulos:
            achados.append(f"{caminho}: a ficha não tem a seção '## {secao}'")
    conferida = campos.get("Conferida em", "")
    if conferida.strip().lower() not in VAZIO and not DATA.match(conferida):
        achados.append(f"{caminho}: 'Conferida em' precisa ser uma data (AAAA-MM-DD), não '{conferida}'")
    uso = campos.get("Uso no projeto", "").strip().lower()
    if uso and uso not in VAZIO and uso not in USOS:
        achados.append(f"{caminho}: 'Uso no projeto' é 'treino' ou 'só avaliação', não '{uso}'")
    if uso == "treino":
        if not campos.get("Permite treinar", "").strip().lower().startswith("sim"):
            achados.append(f"{caminho}: só serve para treino a base que permite treinar")
        if not campos.get("Permite distribuir os pesos", "").strip().lower().startswith("sim"):
            achados.append(f"{caminho}: só serve para treino a base que permite distribuir os pesos")
        if NAO_COMERCIAL.search(campos.get("Licença", "")):
            achados.append(f"{caminho}: base 'não comercial' (NC) é só para avaliação, nunca para treino")
    return achados


def problemas_do_arquivo(caminho, conteudo):
    """caminho: relativo à raiz, com "/". Devolve os problemas (vazio se o arquivo segue a política)."""
    partes = caminho.split("/")
    if partes[0] != PASTA:
        return []
    nome = partes[-1]
    ext = pathlib.PurePosixPath(nome).suffix.lower()
    if len(partes) == 2:
        if nome == LEIA_ME:
            return []
        return [f"{caminho}: na raiz de data/ só fica o LEIA-ME.md; dados vão em data/ficticios/ ou data/bases/"]
    if partes[1] not in SUBPASTAS:
        return [f"{caminho}: data/ só tem as pastas ficticios/ e bases/ (política de dados, ADR-0024)"]
    if ext not in EXT_TEXTO:
        return [f"{caminho}: em data/ só entra texto ({', '.join(sorted(EXT_TEXTO))})"]
    if b"\0" in conteudo:
        return [f"{caminho}: em data/ só entra texto, e este arquivo tem bytes nulos"]
    if nome == LEIA_ME:
        return []
    texto = conteudo.decode("utf-8", errors="replace")
    if partes[1] == "ficticios":
        cabecalho = "\n".join(texto.splitlines()[:LINHAS_DO_CABECALHO])
        if not FICTICIO.search(cabecalho):
            return [f"{caminho}: dado de teste sem a marca 'fictício' nas {LINHAS_DO_CABECALHO} primeiras linhas"]
        return []
    if nome == MODELO_FICHA:
        return []
    if ext != ".md":
        return [f"{caminho}: em data/bases/ só ficam as fichas (.md); a base em si fica fora do projeto"]
    return problemas_da_ficha(caminho, texto)


def conferir(raiz=RAIZ):
    pasta = raiz / PASTA
    achados = []
    total = 0
    if not pasta.is_dir():
        return achados, total
    for arquivo in sorted(p for p in pasta.rglob("*") if p.is_file()):
        total += 1
        achados += problemas_do_arquivo(arquivo.relative_to(raiz).as_posix(), arquivo.read_bytes())
    return achados, total


def git(*args):
    return subprocess.run(["git", *args], capture_output=True, check=True).stdout


def conferir_indice():
    nomes = git("diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z").decode("utf-8").split("\0")
    achados = []
    for caminho in filter(None, nomes):
        if caminho.startswith(PASTA + "/"):
            achados += problemas_do_arquivo(caminho, git("show", f":{caminho}"))
    return achados


def relatar(achados):
    print("Dados: arquivos fora da política de dados (docs/decisoes/ADR-0024-politica-de-dados.md):", file=sys.stderr)
    print("\n".join(f"  - {a}" for a in achados), file=sys.stderr)


def main():
    for fluxo in (sys.stdout, sys.stderr):
        fluxo.reconfigure(encoding="utf-8", errors="replace")
    modo = sys.argv[1] if len(sys.argv) > 1 else "tudo"
    if modo == "pre-commit":
        achados = conferir_indice()
        if achados:
            relatar(achados)
            return 1
        return 0
    if modo != "tudo":
        print(__doc__, file=sys.stderr)
        return 2
    achados, total = conferir()
    if achados:
        relatar(achados)
        return 1
    print(f"Dados: {total} arquivo(s) em data/, todos dentro da política de dados (ADR-0024).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
