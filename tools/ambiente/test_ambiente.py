# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Testes do tools/verificar-ambiente.ps1 (B1), com pastas falsas de JDK e de Android SDK.

Uso: python -m unittest tools/ambiente/test_ambiente.py -v
"""

import os
import pathlib
import shutil
import subprocess
import sys
import tempfile
import tomllib
import unittest

sys.dont_write_bytecode = True
RAIZ = pathlib.Path(__file__).resolve().parents[2]
SCRIPT = RAIZ / "tools" / "verificar-ambiente.ps1"
PWSH = shutil.which("pwsh")
with open(RAIZ / "tools" / "ambiente" / "versoes.toml", "rb") as f:
    V = tomllib.load(f)


@unittest.skipUnless(PWSH, "precisa do PowerShell 7 (pwsh)")
class VerificarAmbiente(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.pasta = pathlib.Path(self.tmp.name)

    def tearDown(self):
        self.tmp.cleanup()

    def rodar(self, partes, **amb):
        env = {k: v for k, v in os.environ.items() if k not in ("JAVA_HOME", "ANDROID_HOME", "ANDROID_SDK_ROOT")}
        # Só o Python e o pwsh no caminho: nada do que esta máquina tem instalado entra no teste.
        env["PATH"] = os.pathsep.join([str(pathlib.Path(sys.executable).parent), str(pathlib.Path(PWSH).parent)])
        env.update(amb)
        r = subprocess.run(
            [PWSH, "-NoProfile", "-File", str(SCRIPT), "-Partes", partes],
            capture_output=True,
            text=True,
            encoding="utf-8",
            env=env,
            cwd=RAIZ,
        )
        return r.returncode, r.stdout + r.stderr

    def jdk(self, versao):
        d = self.pasta / f"jdk-{versao}"
        d.mkdir()
        (d / "release").write_text(f'IMPLEMENTOR="Teste"\nSEMANTIC_VERSION="{versao}"\n', encoding="utf-8")
        return str(d)

    def sdk(self, sem=()):
        a = V["android"]
        d = self.pasta / "sdk"
        pacotes = {
            f"cmdline-tools/{a['cmdline_tools']}": a["cmdline_tools"],
            "platform-tools": a["platform_tools"],
            f"platforms/{a['plataforma']}": "2",
            f"build-tools/{a['build_tools']}": a["build_tools"],
            f"ndk/{a['ndk']}": a["ndk"],
        }
        for caminho, rev in pacotes.items():
            if any(caminho.startswith(s) for s in sem):
                continue
            (d / caminho).mkdir(parents=True)
            (d / caminho / "source.properties").write_text(f"Pkg.Revision={rev}\n", encoding="utf-8")
        return str(d)

    def test_sem_java_home_falta(self):
        codigo, saida = self.rodar("java")
        self.assertEqual(codigo, 1)
        self.assertIn("JAVA_HOME não está definido", saida)
        self.assertIn("Como corrigir", saida)

    def test_java_8_falta(self):
        codigo, saida = self.rodar("java", JAVA_HOME=self.jdk("1.8.0_512"))
        self.assertEqual(codigo, 1)
        self.assertIn("1.8.0_512", saida)
        self.assertIn(f"o projeto usa {V['jdk']['versao']}", saida)

    def test_java_home_sem_jdk_falta(self):
        codigo, saida = self.rodar("java", JAVA_HOME=str(self.pasta))
        self.assertEqual(codigo, 1)
        self.assertIn("não há um JDK", saida)

    def test_jdk_certo_passa_com_aviso_do_caminho(self):
        codigo, saida = self.rodar("java", JAVA_HOME=self.jdk(V["jdk"]["versao"]))
        self.assertEqual(codigo, 0, saida)
        self.assertIn("[ok]     JDK (JAVA_HOME)", saida)
        self.assertIn("[aviso]", saida)
        self.assertIn("ambiente certo", saida)

    def test_sdk_completo_passa(self):
        codigo, saida = self.rodar("android", ANDROID_HOME=self.sdk())
        self.assertEqual(codigo, 0, saida)

    def test_sdk_sem_ndk_falta(self):
        codigo, saida = self.rodar("android", ANDROID_HOME=self.sdk(sem=("ndk",)))
        self.assertEqual(codigo, 1)
        self.assertIn(f'"ndk;{V["android"]["ndk"]}"', saida)

    def test_sem_android_home_falta(self):
        codigo, saida = self.rodar("android")
        self.assertEqual(codigo, 1)
        self.assertIn("ANDROID_HOME", saida)

    def test_sem_emulador_falta(self):
        codigo, saida = self.rodar("emulador", ANDROID_HOME=self.sdk())
        self.assertEqual(codigo, 1)
        self.assertIn("sdkmanager", saida)
        self.assertIn('"emulator"', saida)

    def test_sem_rustup_falta(self):
        codigo, saida = self.rodar("rust")
        self.assertEqual(codigo, 1)
        self.assertIn("rustup não encontrado", saida)

    def test_sistema_e_memoria(self):
        codigo, saida = self.rodar("sistema,memoria")
        self.assertEqual(codigo, 0, saida)

    def test_parte_desconhecida(self):
        codigo, saida = self.rodar("nada")
        self.assertEqual(codigo, 2)
        self.assertIn("Parte desconhecida", saida)


if __name__ == "__main__":
    unittest.main()
