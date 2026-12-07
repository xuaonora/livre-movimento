# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Lê e confere os perfis dos emuladores de referência (tools/emuladores/perfis.toml), da B2.

Uso:
    python tools/emuladores/perfis.py                        confere o arquivo de perfis
    python tools/emuladores/perfis.py --json                 imprime os perfis prontos, em JSON (o .ps1 lê)
    python tools/emuladores/perfis.py aplicar <perfil> <config.ini>
                                                             grava os ajustes do perfil no config.ini do AVD

Confere:
- são exatamente 4 perfis: a imagem da API mínima e a da atual (versoes.toml), cada uma com 4 GB e 16 GB;
- o nome de cada perfil diz a imagem e a memória (lm-android10-4gb), e as portas são pares e únicas;
- a parte [comum] tem a tela, os núcleos, o espaço, a língua, o fuso e os nomes dos snapshots.
Sai com código 1 e diz o que corrigir se algo não bater.
"""

from __future__ import annotations

import json
import re
import sys
import tomllib
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
PERFIS = RAIZ / "tools" / "emuladores" / "perfis.toml"
VERSOES = RAIZ / "tools" / "ambiente" / "versoes.toml"

MEMORIAS_MB = (4096, 16384)
NOME = re.compile(r"^lm-(android\d+)-(\d+)gb$")
SNAPSHOT = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
LINGUA = re.compile(r"^[a-z]{2}-[A-Z]{2}$")
COMUM = [
    ("tela_largura", int),
    ("tela_altura", int),
    ("tela_densidade", int),
    ("nucleos", int),
    ("armazenamento_gb", int),
    ("lingua", str),
    ("fuso", str),
    ("snapshot_limpo", str),
    ("snapshots_reservados", list),
]


def _toml(arquivo: Path) -> dict:
    with open(arquivo, "rb") as f:
        return tomllib.load(f)


def carregar(perfis: Path = PERFIS, versoes: Path = VERSOES) -> tuple[dict, dict]:
    return _toml(perfis), _toml(versoes)


def _inteiro(valor) -> bool:
    return isinstance(valor, int) and not isinstance(valor, bool)


def conferir(p: dict, v: dict) -> list[str]:
    erros: list[str] = []
    comum = p.get("comum", {})
    for campo, tipo in COMUM:
        valor = comum.get(campo)
        if valor is None:
            erros.append(f"falta [comum] {campo}")
        elif tipo is int and not _inteiro(valor) or tipo is not int and not isinstance(valor, tipo):
            erros.append(f"[comum] {campo} devia ser {tipo.__name__}")
    if erros:
        return erros
    for campo in ("tela_largura", "tela_altura", "tela_densidade", "nucleos", "armazenamento_gb"):
        if comum[campo] <= 0:
            erros.append(f"[comum] {campo} devia ser maior que zero")
    if not LINGUA.match(comum["lingua"]):
        erros.append(f"[comum] lingua '{comum['lingua']}' devia ser como 'pt-BR'")
    if "/" not in comum["fuso"]:
        erros.append(f"[comum] fuso '{comum['fuso']}' devia ser como 'America/Sao_Paulo'")
    snapshots = [comum["snapshot_limpo"], *comum["snapshots_reservados"]]
    for s in snapshots:
        if not isinstance(s, str) or not SNAPSHOT.match(s):
            erros.append(f"[comum] snapshot '{s}': só letras minúsculas, números e hífens")
    if len(set(map(str, snapshots))) != len(snapshots):
        erros.append("[comum] os nomes dos snapshots se repetem")

    imagens = v.get("android", {}).get("imagens", {})
    perfis = p.get("perfis", {})
    if len(perfis) != 4:
        erros.append(f"são {len(perfis)} perfis; deviam ser 4 (2 versões do Android x 4 GB e 16 GB)")
    combinacoes, portas = set(), set()
    for nome, perfil in perfis.items():
        imagem, memoria, porta = perfil.get("imagem"), perfil.get("memoria_mb"), perfil.get("porta")
        if imagem not in imagens:
            erros.append(f"{nome}: imagem '{imagem}' não está em [android.imagens] do versoes.toml")
        if memoria not in MEMORIAS_MB or not _inteiro(memoria):
            erros.append(f"{nome}: memoria_mb devia ser 4096 ou 16384")
        if not _inteiro(porta) or porta % 2 or not 5554 <= porta <= 5584:
            erros.append(f"{nome}: porta devia ser um número par de 5554 a 5584")
        elif porta in portas:
            erros.append(f"{nome}: a porta {porta} se repete")
        portas.add(porta)
        m = NOME.match(nome)
        if not m:
            erros.append(f"{nome}: o nome devia ser como 'lm-android10-4gb'")
        elif m.group(1) != imagem or _inteiro(memoria) and int(m.group(2)) * 1024 != memoria:
            erros.append(f"{nome}: o nome não bate com a imagem ({imagem}) e a memória ({memoria} MB)")
        opcoes = perfil.get("opcoes", [])
        if not isinstance(opcoes, list) or not all(isinstance(o, str) and o for o in opcoes):
            erros.append(f"{nome}: opcoes devia ser uma lista de textos (as opções do emulador)")
        combinacoes.add((imagem, memoria))

    if not erros and imagens:
        apis = {imagens[nome]["api"]: nome for nome in imagens}
        minima = v["android"]["api_minima"]
        atual = int(v["android"]["plataforma"].split("-")[-1])
        esperadas = {(apis.get(a), m) for a in (minima, atual) for m in MEMORIAS_MB}
        if combinacoes != esperadas:
            erros.append(f"os perfis deviam cobrir a API mínima ({minima}) e a atual ({atual}), cada uma com 4 GB e 16 GB")
    return erros


def config(p: dict, v: dict, nome: str) -> dict[str, str]:
    """Os ajustes do config.ini do AVD que este perfil fixa (o resto o avdmanager escreve)."""
    comum, perfil = p["comum"], p["perfis"][nome]
    imagem = v["android"]["imagens"][perfil["imagem"]]
    com_loja = ";google_apis_playstore;" in imagem["pacote"]
    return {
        "hw.ramSize": str(perfil["memoria_mb"]),
        "hw.cpu.ncore": str(comum["nucleos"]),
        "hw.lcd.width": str(comum["tela_largura"]),
        "hw.lcd.height": str(comum["tela_altura"]),
        "hw.lcd.density": str(comum["tela_densidade"]),
        "disk.dataPartition.size": f"{comum['armazenamento_gb']}G",
        "hw.keyboard": "yes",
        # Botões na tela e sem direcional ou trackball, como um celular de hoje.
        "hw.mainKeys": "no",
        "hw.dPad": "no",
        "hw.trackBall": "no",
        # Memória de cada app (o padrão do avdmanager, 32 MB, é de celular antigo); 512 MB é o de um aparelho real.
        "vm.heapSize": "512M",
        "hw.audioInput": "yes",
        "hw.gpu.enabled": "yes",
        "hw.gpu.mode": "auto",
        "hw.initialOrientation": "portrait",
        "showDeviceFrame": "no",
        "PlayStore.enabled": "yes" if com_loja else "no",
    }


def resolvidos(p: dict, v: dict) -> dict:
    """Tudo o que o emuladores.ps1 precisa, já pronto."""
    saida = {"comum": p["comum"], "perfis": {}}
    for nome, perfil in p["perfis"].items():
        imagem = v["android"]["imagens"][perfil["imagem"]]
        saida["perfis"][nome] = {"opcoes": [], **perfil, **imagem, "config": config(p, v, nome)}
    return saida


def aplicar(arquivo: Path, valores: dict[str, str]) -> None:
    """Troca (ou acrescenta) as chaves no config.ini, mantendo as outras linhas como estão."""
    linhas = arquivo.read_text(encoding="utf-8").splitlines() if arquivo.exists() else []
    faltam = dict(valores)
    saida = []
    for linha in linhas:
        chave = linha.split("=", 1)[0].strip()
        if "=" in linha and chave in faltam:
            saida.append(f"{chave}={faltam.pop(chave)}")
        else:
            saida.append(linha)
    saida += [f"{k}={val}" for k, val in faltam.items()]
    arquivo.write_text("\n".join(saida) + "\n", encoding="utf-8", newline="\n")


def main(argv: list[str]) -> int:
    try:
        p, v = carregar()
    except (OSError, tomllib.TOMLDecodeError) as e:
        print(f"Perfis: não consegui ler os arquivos: {e}")
        return 1
    erros = conferir(p, v)
    if erros:
        print("Perfis: há problemas.")
        for e in erros:
            print(f"  - {e}")
        return 1
    if argv[:1] == ["--json"]:
        print(json.dumps(resolvidos(p, v), ensure_ascii=False))
        return 0
    if argv[:1] == ["aplicar"]:
        if len(argv) != 3 or argv[1] not in p["perfis"]:
            print(f"Uso: perfis.py aplicar <perfil> <config.ini>   (perfis: {', '.join(p['perfis'])})")
            return 1
        aplicar(Path(argv[2]), config(p, v, argv[1]))
        return 0
    print(f"Perfis: tudo certo. {len(p['perfis'])} perfis: {', '.join(p['perfis'])}.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
