# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Testes do conferidor de formatação (A3).  Uso: python -m unittest tools/qualidade/test_formatacao.py -v"""

import os
import pathlib
import shutil
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import formatacao  # noqa: E402

SCRIPT = pathlib.Path(__file__).resolve().parent / "formatacao.py"


class Regras(unittest.TestCase):
    def test_texto_certo_passa(self):
        self.assertEqual(formatacao.problemas("a.md", "Olá, Ana.\nTudo bem.\n".encode()), [])

    def test_crlf_acusado(self):
        self.assertIn("tem fim de linha CRLF ou CR (use LF)", formatacao.problemas("a.py", b"x = 1\r\n"))

    def test_crlf_permitido_no_bat(self):
        self.assertEqual(formatacao.problemas("gradlew.bat", b"@echo off\r\n"), [])

    def test_sem_quebra_no_fim(self):
        self.assertIn("não termina com quebra de linha", formatacao.problemas("a.txt", b"fim"))

    def test_espaco_no_fim_da_linha(self):
        achados = formatacao.problemas("a.py", b"x = 1 \ny = 2\nz = 3\t\n")
        self.assertIn("espaço sobrando no fim da linha 1, 3", achados)

    def test_latin1_acusado(self):
        self.assertEqual(formatacao.problemas("a.txt", "Catálogo\n".encode("cp1252")), ["não está em UTF-8"])

    def test_bom_acusado(self):
        self.assertIn("começa com a marca BOM (salve como UTF-8 sem BOM)", formatacao.problemas("a.ps1", "﻿x\n".encode()))

    def test_binario_pulado(self):
        self.assertEqual(formatacao.problemas("a.png", b"\x89PNG\r\n\x00\x00 \n"), [])

    def test_texto_oficial_so_confere_codificacao_e_fim_de_linha(self):
        self.assertEqual(formatacao.problemas("LICENSES/GPL-3.0-only.txt", b"texto  \nsem fim"), [])
        self.assertIn("tem fim de linha CRLF ou CR (use LF)", formatacao.problemas("LICENSE", b"texto\r\n"))

    def test_evidencia_guarda_a_saida_como_saiu(self):
        caminho = "docs/fases/evidencias-0.03.0/x.txt"
        self.assertEqual(formatacao.problemas(caminho, b"[ok]   \n         \n"), [])
        self.assertEqual(formatacao.problemas(caminho, "Catálogo\n".encode("cp1252")), ["não está em UTF-8"])


class NoGit(unittest.TestCase):
    """Roda o script de verdade num repositório descartável: confere o índice, não a cópia de trabalho."""

    def setUp(self):
        self.pasta = tempfile.mkdtemp(prefix="lm-formatacao-")
        self.amb = {k: v for k, v in os.environ.items() if not k.startswith("GIT_")}
        self.git("init", "-q")
        self.git("config", "core.autocrlf", "false")

    def tearDown(self):
        shutil.rmtree(self.pasta, ignore_errors=True)

    def git(self, *args):
        subprocess.run(["git", *args], cwd=self.pasta, env=self.amb, check=True, capture_output=True)

    def rodar(self):
        return subprocess.run([sys.executable, str(SCRIPT)], cwd=self.pasta, env=self.amb, capture_output=True)

    def escrever(self, nome, conteudo):
        (pathlib.Path(self.pasta) / nome).write_bytes(conteudo)
        self.git("add", nome)

    def test_indice_certo_passa(self):
        self.escrever("a.py", b"x = 1\n")
        self.assertEqual(self.rodar().returncode, 0)

    def test_indice_errado_falha(self):
        self.escrever("a.py", b"x = 1   \n")
        r = self.rodar()
        self.assertEqual(r.returncode, 1)
        self.assertIn("a.py", r.stdout.decode("utf-8"))

    def test_so_o_indice_conta(self):
        self.escrever("a.py", b"x = 1\n")
        (pathlib.Path(self.pasta) / "a.py").write_bytes(b"x = 1   \r\n")  # mudou só na cópia, sem git add
        self.assertEqual(self.rodar().returncode, 0)


if __name__ == "__main__":
    unittest.main()
