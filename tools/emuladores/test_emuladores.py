# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Testes do tools/emuladores/emuladores.ps1 (B2) que não precisam de emulador ligado.

Rodam com um Android SDK vazio e uma pasta de emuladores temporária: nada desta máquina é tocado.
O teste de verdade, com os 4 emuladores, é o "emuladores.ps1 provar" (evidências da 0.07.0).
Uso: python -m unittest tools/emuladores/test_emuladores.py -v
"""

import os
import pathlib
import shutil
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True
RAIZ = pathlib.Path(__file__).resolve().parents[2]
SCRIPT = RAIZ / "tools" / "emuladores" / "emuladores.ps1"
PWSH = shutil.which("pwsh")
PERFIS = ["lm-android10-16gb", "lm-android10-4gb", "lm-android16-16gb", "lm-android16-4gb"]


@unittest.skipUnless(PWSH, "precisa do PowerShell 7 (pwsh)")
class Emuladores(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.pasta = pathlib.Path(self.tmp.name)
        (self.pasta / "avd").mkdir()
        (self.pasta / "sdk").mkdir()

    def tearDown(self):
        self.tmp.cleanup()

    def rodar(self, *argumentos, avd=True):
        env = {k: v for k, v in os.environ.items() if k not in ("ANDROID_HOME", "ANDROID_SDK_ROOT", "ANDROID_AVD_HOME")}
        env["PATH"] = os.pathsep.join([str(pathlib.Path(sys.executable).parent), str(pathlib.Path(PWSH).parent)])
        env["ANDROID_HOME"] = str(self.pasta / "sdk")
        if avd:
            env["ANDROID_AVD_HOME"] = str(self.pasta / "avd")
        r = subprocess.run(
            [PWSH, "-NoProfile", "-File", str(SCRIPT), *argumentos],
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            env=env,
            timeout=120,
        )
        return r.returncode, r.stdout + r.stderr

    def test_listar_mostra_os_4_perfis_sem_criar_nada(self):
        codigo, saida = self.rodar("listar")
        self.assertEqual(codigo, 0, saida)
        for perfil in PERFIS:
            self.assertRegex(saida, rf"{perfil}\s+\d+\s+\d+ GB\s+não\s+não")
        self.assertEqual(list((self.pasta / "avd").iterdir()), [])

    def test_sem_pasta_dos_emuladores(self):
        codigo, saida = self.rodar("listar", avd=False)
        self.assertEqual(codigo, 1)
        self.assertIn("ANDROID_AVD_HOME", saida)

    def test_perfil_que_nao_existe(self):
        codigo, saida = self.rodar("subir", "lm-android9-4gb")
        self.assertEqual(codigo, 1)
        self.assertIn("não existe", saida)

    def test_subir_pede_um_perfil(self):
        codigo, saida = self.rodar("subir")
        self.assertEqual(codigo, 1)
        self.assertIn("diga o perfil", saida)

    def test_salvar_com_nome_invalido(self):
        codigo, saida = self.rodar("salvar", "lm-android10-4gb", "Agenda Carregada")
        self.assertEqual(codigo, 1)
        self.assertIn("letras minúsculas", saida)

    def test_salvar_por_cima_do_limpo_so_com_forcar(self):
        codigo, saida = self.rodar("salvar", "lm-android10-4gb", "aparelho-novo")
        self.assertEqual(codigo, 1)
        self.assertIn("-Forcar", saida)

    def test_sem_sdk_diz_o_que_fazer(self):
        codigo, saida = self.rodar("limpar", "lm-android10-4gb")
        self.assertEqual(codigo, 1)
        self.assertIn("guia de instalação", saida)

    def test_comando_desconhecido(self):
        codigo, _ = self.rodar("ligar-tudo")
        self.assertNotEqual(codigo, 0)


if __name__ == "__main__":
    unittest.main()
