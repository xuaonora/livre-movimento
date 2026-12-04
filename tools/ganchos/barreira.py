# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Barreira de commit do Livre Movimento (A1, CLAUDE.md seção 8).

Recusa que entre no git: áudio, contatos reais e chaves ou senhas. Desde a E1 (política de dados,
ADR-0024), também pesos de modelo, arquivos de base de dados, compactados, CPF sem a marca
"fictício" e conversas exportadas.
E só deixa sair do computador o que o dono aprovou: push só para o repositório público
decidido por ele (github.com/xuaonora/livre-movimento, desde a 0.02.1) e só do main e das
tags de versão. Branch de fase em andamento nunca sobe.

Uso (os ganchos chamam sozinhos; veja tools/LEIA-ME.md):
    python tools/ganchos/barreira.py pre-commit   confere o que está no índice (git add)
    python tools/ganchos/barreira.py pre-push     confere o push (o git passa o remoto e as referências)
    python tools/ganchos/barreira.py tudo         confere todos os arquivos que já estão no git
Sai com código 1 se achar problema.
"""

import pathlib
import re
import subprocess
import sys

# --- Áudio: voz é dado biométrico sensível (LGPD). Nunca entra no git. ---
EXT_AUDIO = {
    ".wav",
    ".wave",
    ".mp3",
    ".m4a",
    ".aac",
    ".ogg",
    ".oga",
    ".opus",
    ".flac",
    ".amr",
    ".awb",
    ".3gp",
    ".3ga",
    ".wma",
    ".aif",
    ".aiff",
    ".aifc",
    ".caf",
    ".mka",
    ".spx",
    ".pcm",
    ".webm",
}
# Começo de arquivo de áudio, para pegar áudio com o nome trocado.
ASSINATURAS_AUDIO = [
    (0, b"RIFF", 8, b"WAVE"),
    (0, b"ID3", None, None),
    (0, b"OggS", None, None),
    (0, b"fLaC", None, None),
    (0, b"#!AMR", None, None),
    (0, b"FORM", 8, b"AIFF"),
    (4, b"ftypM4A", None, None),
]

# --- Contatos reais. ---
EXT_CONTATOS = {".vcf", ".vcard"}
NOME_CONTATOS = re.compile(r"^(contacts|contatos|agenda)\d*\.(db|sqlite|sqlite3)$", re.I)
VCARD = re.compile(rb"BEGIN:" + rb"VCARD", re.I)  # partido em dois para este arquivo não barrar a si mesmo
# Celular brasileiro com DDD (formatado ou não) e fixo formatado. Passa se a linha disser "fictício".
CELULAR = re.compile(r"(?<![\w.])(?:\+?55[\s.-]?)?\(?[1-9][0-9]\)?[\s.-]?9\d{4}[\s.-]?\d{4}(?![\w])")
FIXO = re.compile(r"(?<![\w.])(?:\+?55[\s.-]?)?(?:\([1-9][0-9]\)\s?|[1-9][0-9][\s.-])[2-5]\d{3}[\s.-]\d{4}(?![\w])")
FICTICIO = re.compile(r"fict[íi]ci[oa]", re.I)

# --- Chaves e senhas. ---
EXT_CHAVES = {".pem", ".key", ".p12", ".pfx", ".jks", ".keystore", ".p8", ".ppk"}
NOME_CHAVES = re.compile(r"^(\.env(\..+)?|id_(rsa|dsa|ecdsa|ed25519)|credentials\.json|google-services\.json)$", re.I)
SEGREDOS = [
    ("chave privada", re.compile(rb"-----BEGIN (?:RSA |EC |DSA |OPENSSH |ENCRYPTED |PGP )?PRIVATE KEY")),
    ("chave da AWS", re.compile(rb"AKIA[0-9A-Z]{16}")),
    ("token do GitHub", re.compile(rb"(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{40,})")),
    ("chave do Google", re.compile(rb"AIza[0-9A-Za-z_\-]{35}")),
    ("chave de API (sk-)", re.compile(rb"sk-(?:ant-|proj-)?[A-Za-z0-9_\-]{20,}")),
    ("token do Slack", re.compile(rb"xox[baprs]-[A-Za-z0-9-]{10,}")),
]

# --- Política de dados de desenvolvimento (E1, ADR-0024). ---
# Pesos de modelo: nenhum peso pronto entra no produto (ADR-0001) e nem os do projeto vão para o git.
EXT_PESOS = {
    ".pt",
    ".pth",
    ".ckpt",
    ".safetensors",
    ".onnx",
    ".ort",
    ".tflite",
    ".lite",
    ".pte",
    ".gguf",
    ".ggml",
    ".h5",
    ".hdf5",
    ".keras",
    ".pb",
    ".mlmodel",
    ".caffemodel",
    ".nemo",
}
ASSINATURAS_PESOS = [(0, b"GGUF"), (4, b"TFL3")]
# Bases de dados: a base fica fora do projeto; no git, só a ficha dela (data/bases/).
EXT_BASES = {".parquet", ".arrow", ".feather", ".tfrecord", ".tfrecords", ".lmdb", ".npy", ".npz", ".pkl", ".pickle"}
# Compactados podem esconder uma base, áudio ou contatos.
EXT_COMPACTADOS = {".zip", ".tar", ".tgz", ".gz", ".bz2", ".xz", ".zst", ".7z", ".rar"}
# CPF formatado (000.000.000-00). Passa se a linha disser "fictício", como o telefone.
CPF = re.compile(r"(?<![\w.])\d{3}\.\d{3}\.\d{3}-\d{2}(?![\w])")
# Conversa exportada do WhatsApp ("03/12/2026 14:05 - Ana: ..." ou "[03/12/2026, 14:05:22] Ana: ...").
LINHA_DE_CONVERSA = re.compile(r"^\[?\d{1,2}/\d{1,2}/\d{2,4},? \d{1,2}:\d{2}(?::\d{2})?\]?(?: -)? [^:\n]{1,60}: ")
NOME_CONVERSA = re.compile(r"conversa do whatsapp|whatsapp chat", re.I)
MINIMO_DE_LINHAS_DE_CONVERSA = 3

# --- Push: só o que o dono aprovou sai do computador (decisão de 03/12/2026, 0.02.1). ---
REMOTO_APROVADO = re.compile(r"github\.com[:/]xuaonora/livre-movimento(?:\.git)?/?$", re.I)
REFS_APROVADAS = re.compile(r"^refs/(?:heads/main|tags/v\d+\.\d{2}\.\d+)$")
PUSH_BARRADO = "Push barrado"
ZERO = "0" * 40


def problemas_do_push(url, linhas):
    """Confere um push. url: o endereço do remoto. linhas: o que o git manda na entrada do gancho
    ("<ref local> <sha local> <ref remota> <sha remoto>"). Devolve a lista de problemas."""
    if not REMOTO_APROVADO.search(url or ""):
        return [f"o remoto {url or '(sem endereço)'} não é o repositório público aprovado (github.com/xuaonora/livre-movimento)"]
    problemas = []
    for linha in linhas:
        partes = linha.split()
        if len(partes) != 4:
            continue
        _, sha_local, ref_remota, _ = partes
        if sha_local == ZERO:
            problemas.append(f"apagar {ref_remota} no GitHub precisa do dono")
        elif not REFS_APROVADAS.match(ref_remota):
            problemas.append(f"{ref_remota} não sobe: só o main e as tags de versão (vX.YY.Z) vão para o público")
    return problemas


def git(*args):
    return subprocess.run(["git", *args], capture_output=True, check=True).stdout


def problemas_do_arquivo(caminho, conteudo):
    """Devolve a lista de motivos para recusar um arquivo (vazia se ele pode entrar)."""
    nome = pathlib.PurePosixPath(caminho).name
    ext = pathlib.PurePosixPath(caminho).suffix.lower()
    motivos = []

    if ext in EXT_AUDIO:
        motivos.append("é um arquivo de áudio")
    else:
        for pos, marca, pos2, marca2 in ASSINATURAS_AUDIO:
            if conteudo[pos : pos + len(marca)] == marca and (pos2 is None or conteudo[pos2 : pos2 + len(marca2)] == marca2):
                motivos.append("é um arquivo de áudio (com outro nome)")
                break

    if ext in EXT_CONTATOS or NOME_CONTATOS.match(nome):
        motivos.append("é um arquivo de contatos")
    elif VCARD.search(conteudo):
        motivos.append("tem um cartão de contato (vCard)")

    if ext in EXT_CHAVES or NOME_CHAVES.match(nome):
        motivos.append("é um arquivo de chave ou de senhas")
    for descricao, padrao in SEGREDOS:
        if padrao.search(conteudo):
            motivos.append(f"tem o que parece ser uma {descricao}")

    if ext in EXT_PESOS or any(conteudo[pos : pos + len(marca)] == marca for pos, marca in ASSINATURAS_PESOS):
        motivos.append("é um arquivo de pesos de modelo (nenhum peso vai para o git, ADR-0024)")
    if ext in EXT_BASES:
        motivos.append("é um arquivo de base de dados (a base fica fora do projeto; no git, só a ficha, ADR-0024)")
    if ext in EXT_COMPACTADOS:
        motivos.append("é um arquivo compactado (pode esconder uma base, áudio ou contatos, ADR-0024)")
    if NOME_CONVERSA.search(nome):
        motivos.append("o nome é de uma conversa exportada do WhatsApp (conversa real nunca entra, ADR-0024)")

    if b"\0" not in conteudo[:8000]:
        texto = conteudo.decode("utf-8", errors="replace")
        arquivo_ficticio = bool(FICTICIO.search(texto))
        linhas_de_conversa = 0
        for n, linha in enumerate(texto.splitlines(), 1):
            if (CELULAR.search(linha) or FIXO.search(linha)) and not FICTICIO.search(linha):
                motivos.append(f"tem um número de telefone na linha {n} sem a marca 'fictício'")
            if CPF.search(linha) and not FICTICIO.search(linha):
                motivos.append(f"tem um CPF na linha {n} sem a marca 'fictício'")
            if LINHA_DE_CONVERSA.match(linha):
                linhas_de_conversa += 1
        if linhas_de_conversa >= MINIMO_DE_LINHAS_DE_CONVERSA and not arquivo_ficticio:
            motivos.append(
                f"parece uma conversa exportada ({linhas_de_conversa} linhas com data, hora e nome) sem a marca 'fictício'"
            )
    return motivos


def relatar(achados, dica):
    saida = sys.stderr
    print("\nBarreira do Livre Movimento: commit recusado.", file=saida)
    print(
        "Nunca entra no git: áudio, contato real, conversa real, chave ou senha, peso de modelo ou base de dados\n"
        "(CLAUDE.md, seção 8, e a política de dados: docs/decisoes/ADR-0024-politica-de-dados.md).\n",
        file=saida,
    )
    for caminho, motivos in achados:
        for motivo in motivos:
            print(f"  - {caminho}: {motivo}", file=saida)
    print(f"\n{dica}", file=saida)


def conferir_indice():
    nomes = git("diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z").decode("utf-8").split("\0")
    achados = []
    for caminho in filter(None, nomes):
        motivos = problemas_do_arquivo(caminho, git("show", f":{caminho}"))
        if motivos:
            achados.append((caminho, motivos))
    if achados:
        relatar(
            achados,
            "Tire do índice com: git restore --staged <arquivo>  (e guarde o arquivo fora do projeto).\n"
            "Número de teste precisa ter 'fictício' na mesma linha.",
        )
        return 1
    return 0


def conferir_tudo():
    nomes = git("ls-files", "-z").decode("utf-8").split("\0")
    achados = []
    for caminho in filter(None, nomes):
        arquivo = pathlib.Path(caminho)
        if arquivo.is_file():
            motivos = problemas_do_arquivo(caminho, arquivo.read_bytes())
            if motivos:
                achados.append((caminho, motivos))
    if achados:
        relatar(achados, "Esses arquivos já estão no git e precisam sair (com o dono).")
        return 1
    print("Barreira: nenhum áudio, contato real, chave, peso de modelo ou base de dados nos arquivos do git.")
    return 0


def main():
    for fluxo in (sys.stdout, sys.stderr):
        fluxo.reconfigure(encoding="utf-8", errors="replace")
    modo = sys.argv[1] if len(sys.argv) > 1 else ""
    if modo == "pre-commit":
        return conferir_indice()
    if modo == "pre-push":
        url = sys.argv[3] if len(sys.argv) > 3 else ""
        problemas = problemas_do_push(url, sys.stdin.read().splitlines())
        if problemas:
            print(PUSH_BARRADO + ":", file=sys.stderr)
            for p_ in problemas:
                print(" - " + p_, file=sys.stderr)
            print("O que sai do computador precisa do dono (CLAUDE.md, seção 3).", file=sys.stderr)
            return 1
        print("Barreira: push aprovado (main e tags de versão para o repositório público).")
        return 0
    if modo == "tudo":
        return conferir_tudo()
    print(__doc__, file=sys.stderr)
    return 2


if __name__ == "__main__":
    sys.exit(main())
