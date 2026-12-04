# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Lê e confere o arquivo de versões das ferramentas (tools/ambiente/versoes.toml), da B1.

Uso:
    python tools/ambiente/versoes.py              confere o arquivo e se o projeto usa as mesmas versões
    python tools/ambiente/versoes.py --json       imprime as versões em JSON (os scripts .ps1 leem assim)

Confere:
- o arquivo tem todos os campos, e cada versão é exata (nada de "latest", "+" de faixa ou "*");
- as imagens dos emuladores (B2): uma da API mínima e uma da plataforma atual, com a revisão exata;
- cada sistema atendido tem o link (https, do site oficial) e a soma de verificação do download;
- os arquivos do projeto que também dizem uma versão usam a mesma: o gradle-wrapper.properties
  (versão e soma do Gradle), o rust-toolchain.toml (versão, alvos e componentes do Rust) e os
  build.gradle.kts (plugin do Android, Kotlin, plataforma, build-tools, NDK e API mínima) e os workflows
  do GitHub (python-version, java-version e o toolchain do Rust).
Sai com código 1 e diz o que corrigir se algo não bater.
"""

from __future__ import annotations

import json
import re
import sys
import tomllib
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
ARQUIVO = RAIZ / "tools" / "ambiente" / "versoes.toml"

SISTEMAS = ["windows-x64", "linux-x64", "linux-arm64", "macos-x64", "macos-arm64"]
HOSTS_OFICIAIS = {
    "jdk": "https://github.com/adoptium/",
    "cmdline_tools": "https://dl.google.com/android/repository/",
}
PASTAS_IGNORADAS = {".git", "originais", "build", "target", ".gradle", "node_modules", "__pycache__"}

# Campos obrigatórios: (seção, campo, tipo)
CAMPOS = [
    ("jdk", "distribuicao", str),
    ("jdk", "versao", str),
    ("jdk", "maior", int),
    ("android", "api_minima", int),
    ("android", "plataforma", str),
    ("android", "build_tools", str),
    ("android", "platform_tools", str),
    ("android", "cmdline_tools", str),
    ("android", "ndk", str),
    ("android", "memoria_minima_gb", int),
    ("gradle", "versao", str),
    ("gradle", "sha256", str),
    ("gradle", "plugin_android", str),
    ("gradle", "kotlin", str),
    ("python", "versao", str),
    ("rust", "versao", str),
    ("rust", "host_windows", str),
    ("rust", "alvos", list),
    ("rust", "componentes", list),
]

VERSAO_EXATA = re.compile(r"^\d+(\.\d+)+(\+\d+)?$")
SHA256 = re.compile(r"^[0-9a-f]{64}$")
SHA1 = re.compile(r"^[0-9a-f]{40}$")


def carregar(arquivo: Path = ARQUIVO) -> dict:
    with open(arquivo, "rb") as f:
        return tomllib.load(f)


def conferir_arquivo(v: dict) -> list[str]:
    """Problemas do próprio versoes.toml."""
    erros: list[str] = []
    for secao, campo, tipo in CAMPOS:
        valor = v.get(secao, {}).get(campo)
        if valor is None:
            erros.append(f"falta [{secao}] {campo}")
        elif not isinstance(valor, tipo):
            erros.append(f"[{secao}] {campo} devia ser {tipo.__name__}")
    if erros:
        return erros

    exatas = [
        ("jdk", "versao"),
        ("android", "build_tools"),
        ("android", "platform_tools"),
        ("android", "cmdline_tools"),
        ("android", "ndk"),
        ("gradle", "versao"),
        ("gradle", "plugin_android"),
        ("gradle", "kotlin"),
        ("python", "versao"),
        ("rust", "versao"),
    ]
    for secao, campo in exatas:
        valor = v[secao][campo]
        if not VERSAO_EXATA.match(valor):
            erros.append(f"[{secao}] {campo} = '{valor}' não é uma versão exata (só números e pontos)")

    if not v["jdk"]["versao"].startswith(f"{v['jdk']['maior']}."):
        erros.append("[jdk] versao não começa pelo número de [jdk] maior")
    if not re.match(r"^android-\d+$", v["android"]["plataforma"]):
        erros.append("[android] plataforma devia ser 'android-<número>'")
    if not SHA256.match(v["gradle"]["sha256"]):
        erros.append("[gradle] sha256 não é uma soma sha256 (64 letras de 0-9 e a-f)")
    if not v["rust"]["alvos"]:
        erros.append("[rust] alvos está vazio")
    erros += conferir_imagens(v)

    downloads = [
        ("jdk", v.get("jdk", {}).get("arquivos", {}), "sha256", SHA256),
        ("cmdline_tools", v.get("android", {}).get("cmdline_tools_arquivos", {}), "sha1", SHA1),
    ]
    for nome, tabela, soma, padrao in downloads:
        for sistema in SISTEMAS:
            item = tabela.get(sistema)
            if not item:
                erros.append(f"{nome}: falta o download para {sistema}")
                continue
            url = item.get("url", "")
            if not url.startswith(HOSTS_OFICIAIS[nome]):
                erros.append(f"{nome} {sistema}: o link não é do site oficial ({HOSTS_OFICIAIS[nome]})")
            if not padrao.match(item.get(soma, "")):
                erros.append(f"{nome} {sistema}: falta a soma {soma} ou ela está malformada")
        if nome == "jdk":
            nome_arquivo = v["jdk"]["versao"].replace("+", "_")
            for sistema, item in tabela.items():
                if nome_arquivo not in item.get("url", ""):
                    erros.append(f"jdk {sistema}: o link não é da versão {v['jdk']['versao']}")
    return erros


PACOTE_IMAGEM = re.compile(r"^system-images;android-(\d+);([a-z_]+);(x86_64|arm64-v8a)$")


def conferir_imagens(v: dict) -> list[str]:
    """As imagens dos emuladores de referência (B2): uma por ponta, a mínima e a atual."""
    erros: list[str] = []
    imagens = v.get("android", {}).get("imagens")
    if not isinstance(imagens, dict) or not imagens:
        return ["falta [android.imagens] (as imagens dos emuladores, B2)"]
    apis = set()
    for nome, img in imagens.items():
        m = PACOTE_IMAGEM.match(str(img.get("pacote", "")))
        if not m:
            erros.append(f"[android.imagens] {nome}: pacote devia ser 'system-images;android-<API>;<tipo>;<cpu>'")
            continue
        if img.get("api") != int(m.group(1)):
            erros.append(f"[android.imagens] {nome}: api não bate com o pacote ({m.group(1)})")
        revisao = img.get("revisao")
        if not isinstance(revisao, int) or isinstance(revisao, bool) or revisao < 1:
            erros.append(f"[android.imagens] {nome}: revisao devia ser um número inteiro exato")
        apis.add(img.get("api"))
    minima = v.get("android", {}).get("api_minima")
    atual = int(str(v.get("android", {}).get("plataforma", "android-0")).split("-")[-1] or 0)
    if minima not in apis:
        erros.append(f"[android.imagens]: falta uma imagem da API mínima ({minima})")
    if atual not in apis:
        erros.append(f"[android.imagens]: falta uma imagem da plataforma atual ({atual})")
    return erros


def _arquivos(raiz: Path, nome: str) -> list[Path]:
    achados = []
    for p in raiz.rglob(nome):
        if not (set(p.relative_to(raiz).parts) & PASTAS_IGNORADAS):
            achados.append(p)
    return sorted(achados)


def conferir_projeto(v: dict, raiz: Path = RAIZ) -> list[str]:
    """Problemas nos arquivos do projeto que repetem uma versão do versoes.toml."""
    erros: list[str] = []

    for p in _arquivos(raiz, "gradle-wrapper.properties"):
        texto = p.read_text(encoding="utf-8")
        rel = p.relative_to(raiz).as_posix()
        if f"gradle-{v['gradle']['versao']}-bin.zip" not in texto:
            erros.append(f"{rel}: o Gradle não é o {v['gradle']['versao']} (bin)")
        if f"distributionSha256Sum={v['gradle']['sha256']}" not in texto:
            erros.append(f"{rel}: falta distributionSha256Sum com a soma do versoes.toml")

    for p in _arquivos(raiz, "rust-toolchain.toml"):
        rel = p.relative_to(raiz).as_posix()
        with open(p, "rb") as f:
            t = tomllib.load(f).get("toolchain", {})
        if t.get("channel") != v["rust"]["versao"]:
            erros.append(f"{rel}: channel devia ser '{v['rust']['versao']}'")
        if sorted(t.get("targets", [])) != sorted(v["rust"]["alvos"]):
            erros.append(f"{rel}: targets devia ser {v['rust']['alvos']}")
        if sorted(t.get("components", [])) != sorted(v["rust"]["componentes"]):
            erros.append(f"{rel}: components devia ser {v['rust']['componentes']}")

    for p in sorted((raiz / ".github" / "workflows").glob("*.yml")):
        rel = p.relative_to(raiz).as_posix()
        texto = p.read_text(encoding="utf-8")
        for achado in re.findall(r'python-version:\s*"([^"]+)"', texto):
            if achado != v["python"]["versao"]:
                erros.append(f"{rel}: python-version '{achado}' devia ser '{v['python']['versao']}'")
        for achado in re.findall(r'java-version:\s*"([^"]+)"', texto):
            if achado.count(".") < 2 or not v["jdk"]["versao"].startswith(achado):
                erros.append(f"{rel}: java-version '{achado}' devia ser o começo de '{v['jdk']['versao']}' (até o 3º número)")
        for achado in re.findall(r'toolchain:\s*"?([^"\s]+)"?', texto):
            if achado != v["rust"]["versao"]:
                erros.append(f"{rel}: toolchain '{achado}' do Rust devia ser '{v['rust']['versao']}'")

    plataforma = int(v["android"]["plataforma"].split("-")[1])
    esperado = {
        r'id\("com\.android\.application"\) version "([^"]+)"': v["gradle"]["plugin_android"],
        r'id\("com\.android\.library"\) version "([^"]+)"': v["gradle"]["plugin_android"],
        r'kotlin-gradle-plugin:([^"]+)"': v["gradle"]["kotlin"],
        r"compileSdk\s*=\s*(\d+)": str(plataforma),
        r"targetSdk\s*=\s*(\d+)": str(plataforma),
        r"minSdk\s*=\s*(\d+)": str(v["android"]["api_minima"]),
        r'buildToolsVersion\s*=\s*"([^"]+)"': v["android"]["build_tools"],
        r'ndkVersion\s*=\s*"([^"]+)"': v["android"]["ndk"],
    }
    for p in _arquivos(raiz, "*.gradle.kts"):
        rel = p.relative_to(raiz).as_posix()
        texto = p.read_text(encoding="utf-8")
        for padrao, valor in esperado.items():
            for achado in re.findall(padrao, texto):
                if achado != valor:
                    erros.append(f"{rel}: '{achado}' devia ser '{valor}' ({padrao.split('(')[0]})")
    return erros


def main(argv: list[str]) -> int:
    try:
        v = carregar()
    except (OSError, tomllib.TOMLDecodeError) as e:
        print(f"Versões: não consegui ler {ARQUIVO.relative_to(RAIZ).as_posix()}: {e}")
        return 1
    if "--json" in argv:
        print(json.dumps(v, ensure_ascii=False))
        return 0
    erros = conferir_arquivo(v)
    if not erros:
        erros = conferir_projeto(v)
    if erros:
        print("Versões: há problemas.")
        for e in erros:
            print(f"  - {e}")
        return 1
    print(
        f"Versões: tudo certo. JDK {v['jdk']['versao']}, Android {v['android']['plataforma']} "
        f"(NDK {v['android']['ndk']}), Gradle {v['gradle']['versao']}, Python {v['python']['versao']}, "
        f"Rust {v['rust']['versao']}."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
