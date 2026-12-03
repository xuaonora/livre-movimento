# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Confere a formatação básica de todo arquivo de texto do git (A3).

Uso:  python tools/qualidade/formatacao.py

Lê o conteúdo que está no índice do git (o que vai para o commit, ou o resultado de um merge),
não a cópia de trabalho: assim o CRLF que o Windows põe na cópia não atrapalha. Regras, as mesmas
do .editorconfig da raiz:

- texto em UTF-8;
- fim de linha LF (só .bat e .cmd usam CRLF, porque o Windows exige);
- o arquivo termina com uma quebra de linha;
- nenhuma linha termina com espaço ou tabulação.

Arquivos binários (com o byte zero) são pulados. Os textos oficiais copiados como estão (licenças,
DCO, código de conduta) e as evidências das versões (saída de comando gravada como saiu) só passam
pelas duas primeiras regras. Sai com código 1 se achar problema.
"""

import subprocess
import sys

CRLF_PERMITIDO = (".bat", ".cmd")
# Textos oficiais, copiados sem mudar: não se mexe nos espaços deles.
TEXTOS_OFICIAIS = ("LICENSE", "DCO.txt", "CODE_OF_CONDUCT.md")
PASTAS_OFICIAIS = ("LICENSES/", "docs/fases/evidencias-")


def git(*args, entrada=None):
    return subprocess.run(["git", *args], input=entrada, capture_output=True, check=True).stdout


def arquivos_do_indice():
    """Lista (caminho, conteúdo) de cada arquivo do índice."""
    linhas = git("ls-files", "-s", "-z").split(b"\0")
    itens = []
    for linha in linhas:
        if not linha:
            continue
        info, caminho = linha.split(b"\t", 1)
        modo, objeto, _ = info.split(b" ")
        if modo == b"120000":  # atalho (symlink): não é texto de verdade
            continue
        itens.append((caminho.decode("utf-8"), objeto.decode()))
    if not itens:
        return []
    saida = git("cat-file", "--batch", entrada=b"".join(o.encode() + b"\n" for _, o in itens))
    resultado, pos = [], 0
    for caminho, _ in itens:
        fim = saida.index(b"\n", pos)
        tamanho = int(saida[pos:fim].split(b" ")[2])
        conteudo = saida[fim + 1 : fim + 1 + tamanho]
        pos = fim + 1 + tamanho + 1
        resultado.append((caminho, conteudo))
    return resultado


def problemas(caminho, conteudo):
    """Devolve a lista de problemas de formatação de um arquivo (vazia se está tudo certo)."""
    if b"\0" in conteudo or not conteudo:
        return []
    try:
        texto = conteudo.decode("utf-8")
    except UnicodeDecodeError:
        return ["não está em UTF-8"]
    achados = []
    if texto.startswith("﻿"):
        achados.append("começa com a marca BOM (salve como UTF-8 sem BOM)")
    if "\r" in texto and not caminho.lower().endswith(CRLF_PERMITIDO):
        achados.append("tem fim de linha CRLF ou CR (use LF)")
    oficial = caminho in TEXTOS_OFICIAIS or caminho.startswith(PASTAS_OFICIAIS)
    if oficial:
        return achados
    if not texto.endswith("\n"):
        achados.append("não termina com quebra de linha")
    linhas = [n for n, linha in enumerate(texto.split("\n"), 1) if linha.rstrip("\r") != linha.rstrip("\r").rstrip(" \t")]
    if linhas:
        mostrar = ", ".join(str(n) for n in linhas[:5]) + (" ..." if len(linhas) > 5 else "")
        achados.append(f"espaço sobrando no fim da linha {mostrar}")
    return achados


def main():
    achados = []
    for caminho, conteudo in arquivos_do_indice():
        for problema in problemas(caminho, conteudo):
            achados.append(f"  - {caminho}: {problema}")
    if achados:
        print("Formatação: arquivos fora do padrão (veja o .editorconfig):")
        print("\n".join(achados))
        return 1
    print("Formatação: todos os arquivos de texto do git estão no padrão.")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
