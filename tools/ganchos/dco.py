# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Conferidor da certificação de origem (DCO) do Livre Movimento (A2).

Todo commit precisa da linha "Signed-off-by: Nome <email>" com o mesmo nome e e-mail de quem é o autor do
commit. É o que `git commit -s` escreve sozinho. Com ela, a pessoa declara que tem o direito de enviar aquele
código (veja DCO.txt e CONTRIBUTING.md).

Modos:
  python tools/ganchos/dco.py commit-msg <arquivo>   gancho commit-msg: recusa o commit sem a assinatura
  python tools/ganchos/dco.py pre-merge-commit        gancho pre-merge-commit: recusa o merge se algum
                                                      commit que está entrando não for assinado
  python tools/ganchos/dco.py faixa <base>..<topo>    confere todos os commits de um PR (o que o serviço
                                                      de PR e a verificação rodam)

Commits de merge não são conferidos: quem assina é cada commit de verdade. Os commits de antes da 0.02.0
(até o 8abc50f, fechamento da 0.01.0) não têm assinatura e não se reescreve o histórico; por isso confira
a faixa de um branch (main..HEAD), não desde o começo.
"""

import os
import pathlib
import re
import subprocess
import sys

sys.dont_write_bytecode = True

ASSINATURA = re.compile(r"^Signed-off-by:\s*(?P<nome>.+?)\s*<(?P<email>[^<>\s]+)>\s*$", re.MULTILINE)
DICA = (
    "Assine o commit com: git commit -s   (para o último commit: git commit --amend -s --no-edit)\n"
    "A linha Signed-off-by precisa ter o mesmo nome e e-mail do autor. Veja CONTRIBUTING.md."
)


def git(*args):
    r = subprocess.run(["git", *args], capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode != 0:
        raise RuntimeError(f"git {' '.join(args)}: {r.stderr.strip()}")
    return r.stdout


def sem_comentarios(mensagem):
    return "\n".join(linha for linha in mensagem.splitlines() if not linha.startswith("#"))


def assinado_por(mensagem, nome, email):
    """True se a mensagem tem Signed-off-by com este nome e e-mail (e-mail sem diferença de maiúsculas)."""
    for m in ASSINATURA.finditer(sem_comentarios(mensagem)):
        if m.group("nome").strip() == nome.strip() and m.group("email").lower() == email.strip().lower():
            return True
    return False


def problema(mensagem, nome, email):
    """Diz o que falta na mensagem, ou None se está certa."""
    if assinado_por(mensagem, nome, email):
        return None
    if ASSINATURA.search(sem_comentarios(mensagem)):
        return f"a assinatura não é do autor ({nome} <{email}>)"
    return "falta a linha Signed-off-by"


def relatar(titulo, achados):
    print(f"Certificação de origem (DCO): {titulo}", file=sys.stderr)
    for achado in achados:
        print(f"  - {achado}", file=sys.stderr)
    print(file=sys.stderr)
    print(DICA, file=sys.stderr)
    return 1


def autor_atual():
    ident = git("var", "GIT_AUTHOR_IDENT").strip()
    m = re.match(r"^(?P<nome>.*?)\s*<(?P<email>[^>]*)>", ident)
    return m.group("nome"), m.group("email")


def gancho_commit_msg(arquivo):
    if topos_do_merge():
        return 0  # commit de merge: os commits que entram já foram conferidos no pre-merge-commit
    mensagem = pathlib.Path(arquivo).read_text(encoding="utf-8", errors="replace")
    nome, email = autor_atual()
    achado = problema(mensagem, nome, email)
    if achado:
        return relatar("commit recusado.", [achado])
    return 0


def conferir_faixa(faixa):
    achados = []
    for sha in git("rev-list", "--no-merges", "--reverse", faixa).split():
        nome = git("show", "-s", "--format=%an", sha).strip()
        email = git("show", "-s", "--format=%ae", sha).strip()
        mensagem = git("show", "-s", "--format=%B", sha)
        assunto = mensagem.strip().splitlines()[0] if mensagem.strip() else ""
        achado = problema(mensagem, nome, email)
        if achado:
            achados.append(f"{sha[:7]} {assunto}: {achado}")
    return achados


def topos_do_merge():
    """Os commits que estão entrando no merge. O git avisa pelas variáveis GITHEAD_<sha> enquanto o gancho
    pre-merge-commit roda; o MERGE_HEAD só existe quando o merge para no meio (conflito)."""
    topos = [nome[len("GITHEAD_") :] for nome in os.environ if nome.upper().startswith("GITHEAD_")]
    if not topos:
        merge_head = pathlib.Path(git("rev-parse", "--git-dir").strip()) / "MERGE_HEAD"
        if merge_head.exists():
            topos = merge_head.read_text(encoding="utf-8").split()
    return topos


def gancho_pre_merge_commit():
    achados = []
    for topo in topos_do_merge():
        achados += conferir_faixa(f"HEAD..{topo}")
    if achados:
        return relatar("merge recusado. Estes commits não estão assinados:", achados)
    return 0


def faixa(intervalo):
    achados = conferir_faixa(intervalo)
    if achados:
        return relatar(f"{len(achados)} commit(s) sem assinatura em {intervalo}:", achados)
    total = len(git("rev-list", "--no-merges", intervalo).split())
    print(f"Certificação de origem (DCO): {total} commit(s) em {intervalo}, todos assinados.")
    return 0


def main():
    for fluxo in (sys.stdout, sys.stderr):
        fluxo.reconfigure(encoding="utf-8", errors="replace")
    modo = sys.argv[1] if len(sys.argv) > 1 else ""
    if modo == "commit-msg" and len(sys.argv) == 3:
        return gancho_commit_msg(sys.argv[2])
    if modo == "pre-merge-commit":
        return gancho_pre_merge_commit()
    if modo == "faixa" and len(sys.argv) == 3:
        return faixa(sys.argv[2])
    print(__doc__, file=sys.stderr)
    return 2


if __name__ == "__main__":
    sys.exit(main())
