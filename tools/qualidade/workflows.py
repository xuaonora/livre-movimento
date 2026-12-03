# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Confere os workflows do GitHub (A3, tarefa 5 do catálogo).

Uso:  python tools/qualidade/workflows.py

Em .github/workflows/*.yml e .github/dependabot.yml:
- toda action usada (uses: dono/repo@...) tem a versão fixa pelo código do commit (SHA de 40 caracteres),
  nunca por etiqueta (v4) ou branch (main), que podem mudar sem aviso;
- nenhum workflow começa sem "permissions:" no topo (o padrão do GitHub dá permissão demais);
- nada de tabulação (o YAML não aceita).
Actions locais (./...) e imagens docker:// com @sha256 também passam. Sai com código 1 se achar problema.
"""

import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parents[2]
USES = re.compile(r"^\s*-?\s*uses:\s*['\"]?([^'\"\s#]+)['\"]?", re.M)
SHA = re.compile(r"^[\w.-]+/[\w.-]+(?:/[\w./-]+)?@[0-9a-f]{40}$")
DOCKER = re.compile(r"^docker://[^@]+@sha256:[0-9a-f]{64}$")
PERMISSOES = re.compile(r"^permissions:", re.M)


def problemas(nome, texto, workflow=True):
    achados = []
    if "\t" in texto:
        achados.append("tem tabulação (o YAML só aceita espaços)")
    for alvo in USES.findall(texto):
        if alvo.startswith("./") or DOCKER.match(alvo) or SHA.match(alvo):
            continue
        achados.append(f"a action {alvo} não está fixa pelo código (use dono/repo@<SHA de 40 caracteres> # vX.Y.Z)")
    if workflow and not PERMISSOES.search(texto):
        achados.append("falta 'permissions:' no topo (diga só a permissão que o workflow precisa)")
    return achados


def main():
    arquivos = sorted((RAIZ / ".github" / "workflows").glob("*.y*ml"))
    dependabot = RAIZ / ".github" / "dependabot.yml"
    achados = []
    for arquivo in arquivos + ([dependabot] if dependabot.exists() else []):
        texto = arquivo.read_text(encoding="utf-8")
        for p in problemas(arquivo.name, texto, workflow=arquivo != dependabot):
            achados.append(f"  - {arquivo.relative_to(RAIZ).as_posix()}: {p}")
    if achados:
        print("Workflows: problemas encontrados:")
        print("\n".join(achados))
        return 1
    print(f"Workflows: {len(arquivos)} workflow(s) conferido(s), toda action fixa pelo código (SHA).")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
