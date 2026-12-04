# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Testes do arquivo de versões (B1).  Uso: python -m unittest tools/ambiente/test_versoes.py -v"""

import copy
import pathlib
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import versoes  # noqa: E402

REAL = versoes.carregar()


class ArquivoDoProjeto(unittest.TestCase):
    def test_versoes_toml_do_projeto_passa(self):
        self.assertEqual(versoes.conferir_arquivo(REAL), [])

    def test_projeto_usa_as_mesmas_versoes(self):
        self.assertEqual(versoes.conferir_projeto(REAL), [])


class Regras(unittest.TestCase):
    def v(self):
        return copy.deepcopy(REAL)

    def test_campo_faltando(self):
        v = self.v()
        del v["android"]["ndk"]
        self.assertIn("falta [android] ndk", versoes.conferir_arquivo(v))

    def test_versao_latest_barrada(self):
        v = self.v()
        v["gradle"]["versao"] = "latest"
        self.assertTrue(any("não é uma versão exata" in e for e in versoes.conferir_arquivo(v)))

    def test_versao_com_faixa_barrada(self):
        v = self.v()
        v["gradle"]["kotlin"] = "2.5.+"
        self.assertTrue(versoes.conferir_arquivo(v))

    def test_jdk_maior_diferente(self):
        v = self.v()
        v["jdk"]["maior"] = 17
        self.assertTrue(any("[jdk] maior" in e for e in versoes.conferir_arquivo(v)))

    def test_sistema_sem_download(self):
        v = self.v()
        del v["jdk"]["arquivos"]["macos-arm64"]
        self.assertIn("jdk: falta o download para macos-arm64", versoes.conferir_arquivo(v))

    def test_link_fora_do_site_oficial(self):
        v = self.v()
        v["android"]["cmdline_tools_arquivos"]["linux-x64"]["url"] = "https://exemplo.com/tools.zip"
        self.assertTrue(any("site oficial" in e for e in versoes.conferir_arquivo(v)))

    def test_soma_malformada(self):
        v = self.v()
        v["jdk"]["arquivos"]["windows-x64"]["sha256"] = "abc"
        self.assertTrue(any("soma sha256" in e for e in versoes.conferir_arquivo(v)))

    def test_link_de_outra_versao_do_jdk(self):
        v = self.v()
        v["jdk"]["versao"] = "21.0.12.1+1"
        self.assertTrue(any("não é da versão" in e for e in versoes.conferir_arquivo(v)))

    def test_sem_imagens_dos_emuladores(self):
        v = self.v()
        del v["android"]["imagens"]
        self.assertTrue(any("[android.imagens]" in e for e in versoes.conferir_arquivo(v)))

    def test_imagem_com_pacote_errado(self):
        v = self.v()
        v["android"]["imagens"]["android10"]["pacote"] = "android-29-default"
        self.assertTrue(any("android10: pacote" in e for e in versoes.conferir_arquivo(v)))

    def test_imagem_com_api_diferente_do_pacote(self):
        v = self.v()
        v["android"]["imagens"]["android16"]["api"] = 35
        self.assertTrue(any("android16: api" in e for e in versoes.conferir_arquivo(v)))

    def test_imagem_sem_revisao_exata(self):
        v = self.v()
        v["android"]["imagens"]["android10"]["revisao"] = "latest"
        self.assertTrue(any("revisao" in e for e in versoes.conferir_arquivo(v)))

    def test_falta_imagem_da_api_minima(self):
        v = self.v()
        v["android"]["api_minima"] = 30
        self.assertTrue(any("API mínima (30)" in e for e in versoes.conferir_arquivo(v)))


class Projeto(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.raiz = pathlib.Path(self.tmp.name)

    def tearDown(self):
        self.tmp.cleanup()

    def escrever(self, caminho, texto):
        p = self.raiz / caminho
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(texto, encoding="utf-8")

    def test_wrapper_certo_passa(self):
        g = REAL["gradle"]
        self.escrever(
            "x/gradle/wrapper/gradle-wrapper.properties",
            f"distributionUrl=https\\://services.gradle.org/distributions/gradle-{g['versao']}-bin.zip\n"
            f"distributionSha256Sum={g['sha256']}\n",
        )
        self.assertEqual(versoes.conferir_projeto(REAL, self.raiz), [])

    def test_wrapper_de_outra_versao(self):
        self.escrever(
            "x/gradle/wrapper/gradle-wrapper.properties",
            "distributionUrl=https\\://services.gradle.org/distributions/gradle-8.0-bin.zip\n",
        )
        erros = versoes.conferir_projeto(REAL, self.raiz)
        self.assertEqual(len(erros), 2)

    def test_rust_toolchain_de_outra_versao(self):
        r = REAL["rust"]
        alvos = ", ".join(f'"{a}"' for a in r["alvos"])
        comps = ", ".join(f'"{c}"' for c in r["componentes"])
        self.escrever(
            "x/rust-toolchain.toml",
            f'[toolchain]\nchannel = "stable"\ntargets = [{alvos}]\ncomponents = [{comps}]\n',
        )
        self.assertEqual(versoes.conferir_projeto(REAL, self.raiz), ["x/rust-toolchain.toml: channel devia ser '1.100.1'"])

    def test_gradle_kts_com_ndk_diferente(self):
        self.escrever("x/app/build.gradle.kts", 'android {\n    ndkVersion = "29.0.1"\n    minSdk = 29\n}\n')
        erros = versoes.conferir_projeto(REAL, self.raiz)
        self.assertEqual(len(erros), 1)
        self.assertIn("29.0.1", erros[0])

    def test_gradle_kts_com_api_minima_diferente(self):
        self.escrever("x/app/build.gradle.kts", "android {\n    minSdk = 26\n}\n")
        self.assertEqual(len(versoes.conferir_projeto(REAL, self.raiz)), 1)

    def test_workflow_com_versoes_certas_passa(self):
        self.escrever(
            ".github/workflows/ci.yml",
            'python-version: "3.12"\njava-version: "21.0.13"\ntoolchain: "1.100.1"\n',
        )
        self.assertEqual(versoes.conferir_projeto(REAL, self.raiz), [])

    def test_workflow_com_versoes_soltas(self):
        self.escrever(
            ".github/workflows/ci.yml",
            'python-version: "3.13"\njava-version: "21"\ntoolchain: stable\n',
        )
        self.assertEqual(len(versoes.conferir_projeto(REAL, self.raiz)), 3)

    def test_pasta_build_ignorada(self):
        self.escrever("x/build/rust-toolchain.toml", '[toolchain]\nchannel = "stable"\n')
        self.assertEqual(versoes.conferir_projeto(REAL, self.raiz), [])


if __name__ == "__main__":
    unittest.main()
