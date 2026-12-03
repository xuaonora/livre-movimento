# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Testes do conferidor de workflows (A3).  Uso: python -m unittest tools/qualidade/test_workflows.py -v"""

import pathlib
import sys
import unittest

sys.dont_write_bytecode = True
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import workflows  # noqa: E402

SHA = "3d3c42e5aac5ba805825da76410c181273ba90b1"


def wf(passos):
    return f"name: X\non: push\npermissions:\n  contents: read\njobs:\n  a:\n    steps:\n{passos}"


class Regras(unittest.TestCase):
    def test_action_fixa_passa(self):
        self.assertEqual(workflows.problemas("ci.yml", wf(f"      - uses: actions/checkout@{SHA} # v7.0.1\n")), [])

    def test_action_com_subpasta_fixa_passa(self):
        self.assertEqual(workflows.problemas("ci.yml", wf(f"      - uses: gradle/actions/setup-gradle@{SHA}\n")), [])

    def test_etiqueta_barrada(self):
        achados = workflows.problemas("ci.yml", wf("      - uses: actions/checkout@v4\n"))
        self.assertEqual(len(achados), 1)
        self.assertIn("actions/checkout@v4", achados[0])

    def test_branch_barrado(self):
        self.assertTrue(workflows.problemas("ci.yml", wf("      - uses: dtolnay/rust-toolchain@master\n")))

    def test_sha_curto_barrado(self):
        self.assertTrue(workflows.problemas("ci.yml", wf("      - uses: actions/checkout@3d3c42e\n")))

    def test_action_local_passa(self):
        self.assertEqual(workflows.problemas("ci.yml", wf("      - uses: ./.github/acoes/x\n")), [])

    def test_sem_permissoes_barrado(self):
        texto = f"name: X\non: push\njobs:\n  a:\n    steps:\n      - uses: actions/checkout@{SHA}\n"
        self.assertIn("falta 'permissions:'", workflows.problemas("ci.yml", texto)[0])

    def test_tabulacao_barrada(self):
        self.assertIn("tem tabulação (o YAML só aceita espaços)", workflows.problemas("ci.yml", wf("\t- run: x\n")))

    def test_workflows_do_projeto_passam(self):
        self.assertEqual(workflows.main(), 0)


if __name__ == "__main__":
    unittest.main()
