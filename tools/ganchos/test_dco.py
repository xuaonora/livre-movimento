# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Testes do conferidor da certificação de origem, DCO (A2).

Uso:  python -m unittest tools/ganchos/test_dco.py -v

Cada teste cria um repositório git descartável na pasta temporária do sistema (nunca dentro do projeto),
liga os ganchos de tools/ganchos/ e faz commits e merges de verdade.
"""
import pathlib
import shutil
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True  # nada de __pycache__ dentro do projeto
GANCHOS = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(GANCHOS))
import dco  # noqa: E402


def rodar(pasta, *args):
    return subprocess.run(["git", *args], cwd=pasta, capture_output=True, text=True, encoding="utf-8", errors="replace")


class Mensagem(unittest.TestCase):
    def test_assinatura_do_autor(self):
        self.assertIsNone(dco.problema("título\n\nSigned-off-by: Ana Teste <ana@exemplo.invalid>\n",
                                       "Ana Teste", "ana@exemplo.invalid"))

    def test_email_sem_diferenca_de_maiusculas(self):
        self.assertIsNone(dco.problema("t\n\nSigned-off-by: Ana Teste <Ana@Exemplo.invalid>", "Ana Teste",
                                       "ana@exemplo.invalid"))

    def test_sem_assinatura(self):
        self.assertIn("falta", dco.problema("título\n", "Ana Teste", "ana@exemplo.invalid"))

    def test_assinatura_de_outra_pessoa(self):
        achado = dco.problema("t\n\nSigned-off-by: Outra <outra@exemplo.invalid>", "Ana Teste", "ana@exemplo.invalid")
        self.assertIn("não é do autor", achado)

    def test_assinatura_em_comentario_nao_vale(self):
        self.assertIsNotNone(dco.problema("t\n# Signed-off-by: Ana Teste <ana@exemplo.invalid>", "Ana Teste",
                                          "ana@exemplo.invalid"))


class RepositorioDeTeste(unittest.TestCase):
    def setUp(self):
        self.pasta = pathlib.Path(tempfile.mkdtemp(prefix="lm-dco-"))
        rodar(self.pasta, "init", "-q", "-b", "main")
        rodar(self.pasta, "config", "user.name", "Teste")
        rodar(self.pasta, "config", "user.email", "teste@exemplo.invalid")
        rodar(self.pasta, "config", "commit.gpgsign", "false")
        shutil.copytree(GANCHOS, self.pasta / "tools" / "ganchos", ignore=shutil.ignore_patterns("__pycache__"))
        rodar(self.pasta, "config", "core.hooksPath", "tools/ganchos")
        (self.pasta / "LEIA-ME.md").write_text("teste\n", encoding="utf-8")
        rodar(self.pasta, "add", "-A")
        primeiro = rodar(self.pasta, "commit", "-q", "-s", "-m", "início")
        self.assertEqual(primeiro.returncode, 0, primeiro.stderr)

    def tearDown(self):
        shutil.rmtree(self.pasta, ignore_errors=True)

    def commit(self, nome, *opcoes):
        (self.pasta / nome).write_text(nome + "\n", encoding="utf-8")
        rodar(self.pasta, "add", nome)
        return rodar(self.pasta, "commit", *opcoes, "-m", f"muda {nome}")

    def faixa(self, intervalo):
        return subprocess.run([sys.executable, str(GANCHOS / "dco.py"), "faixa", intervalo], cwd=self.pasta,
                              capture_output=True, text=True, encoding="utf-8", errors="replace")

    def test_commit_sem_assinatura_recusado(self):
        r = self.commit("a.md")
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("commit recusado", r.stderr)
        self.assertEqual(rodar(self.pasta, "rev-list", "--count", "HEAD").stdout.strip(), "1")

    def test_commit_assinado_passa(self):
        r = self.commit("a.md", "-s")
        self.assertEqual(r.returncode, 0, r.stderr)

    def test_merge_de_branch_sem_assinatura_recusado(self):
        rodar(self.pasta, "switch", "-q", "-c", "pr")
        self.assertEqual(self.commit("a.md", "--no-verify").returncode, 0)  # pulou o gancho de propósito
        rodar(self.pasta, "switch", "-q", "main")
        r = rodar(self.pasta, "merge", "--no-ff", "-m", "merge do pr", "pr")
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("merge recusado", r.stderr)
        self.assertNotEqual(self.faixa("main..pr").returncode, 0)

    def test_merge_de_branch_assinado_passa(self):
        rodar(self.pasta, "switch", "-q", "-c", "pr")
        self.assertEqual(self.commit("a.md", "-s").returncode, 0)
        rodar(self.pasta, "switch", "-q", "main")
        r = rodar(self.pasta, "merge", "--no-ff", "-m", "merge do pr", "pr")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertEqual(self.faixa("HEAD~1..pr").returncode, 0)

    def test_faixa_vazia_passa(self):
        r = self.faixa("HEAD..HEAD")
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn("0 commit(s)", r.stdout)


if __name__ == "__main__":
    unittest.main()
