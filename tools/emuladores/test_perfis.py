# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Testes dos perfis dos emuladores (B2).  Uso: python -m unittest tools/emuladores/test_perfis.py -v"""

import copy
import json
import pathlib
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import perfis  # noqa: E402

P, V = perfis.carregar()


class ArquivoDoProjeto(unittest.TestCase):
    def test_perfis_do_projeto_passam(self):
        self.assertEqual(perfis.conferir(P, V), [])

    def test_os_quatro_perfis(self):
        self.assertEqual(
            sorted(P["perfis"]),
            ["lm-android10-16gb", "lm-android10-4gb", "lm-android16-16gb", "lm-android16-4gb"],
        )

    def test_android10_e_a_api_minima_sem_google(self):
        img = V["android"]["imagens"]["android10"]
        self.assertEqual(img["api"], V["android"]["api_minima"])
        self.assertIn(";default;", img["pacote"])

    def test_android16_e_a_plataforma_com_loja(self):
        img = V["android"]["imagens"]["android16"]
        self.assertEqual(f"android-{img['api']}", V["android"]["plataforma"])
        self.assertIn(";google_apis_playstore;", img["pacote"])

    def test_config_de_cada_perfil(self):
        c = perfis.config(P, V, "lm-android10-4gb")
        self.assertEqual(c["hw.ramSize"], "4096")
        self.assertEqual(c["PlayStore.enabled"], "no")
        c = perfis.config(P, V, "lm-android16-16gb")
        self.assertEqual(c["hw.ramSize"], "16384")
        self.assertEqual(c["PlayStore.enabled"], "yes")
        self.assertEqual(c["hw.lcd.width"], "1080")

    def test_so_a_memoria_muda_entre_4_e_16_gb(self):
        a = perfis.config(P, V, "lm-android16-4gb")
        b = perfis.config(P, V, "lm-android16-16gb")
        self.assertEqual({k for k in a if a[k] != b[k]}, {"hw.ramSize"})


class Regras(unittest.TestCase):
    def pv(self):
        return copy.deepcopy(P), copy.deepcopy(V)

    def tem(self, p, v, trecho):
        erros = perfis.conferir(p, v)
        self.assertTrue(any(trecho in e for e in erros), erros)

    def test_perfil_faltando(self):
        p, v = self.pv()
        del p["perfis"]["lm-android16-4gb"]
        self.tem(p, v, "são 3 perfis")

    def test_memoria_fora_do_alvo(self):
        p, v = self.pv()
        p["perfis"]["lm-android10-4gb"]["memoria_mb"] = 6144
        self.tem(p, v, "memoria_mb devia ser")

    def test_nome_que_nao_bate_com_a_memoria(self):
        p, v = self.pv()
        p["perfis"]["lm-android10-4gb"]["memoria_mb"] = 16384
        self.tem(p, v, "não bate")

    def test_imagem_que_nao_existe(self):
        p, v = self.pv()
        p["perfis"]["lm-android10-4gb"]["imagem"] = "android9"
        self.tem(p, v, "não está em [android.imagens]")

    def test_porta_impar_ou_repetida(self):
        p, v = self.pv()
        p["perfis"]["lm-android10-4gb"]["porta"] = 5571
        self.tem(p, v, "número par")
        p, v = self.pv()
        p["perfis"]["lm-android10-4gb"]["porta"] = 5572
        self.tem(p, v, "se repete")

    def test_falta_a_api_atual(self):
        p, v = self.pv()
        v["android"]["plataforma"] = "android-37"
        self.tem(p, v, "a atual (37)")

    def test_campo_comum_faltando(self):
        p, v = self.pv()
        del p["comum"]["fuso"]
        self.tem(p, v, "falta [comum] fuso")

    def test_snapshot_com_espaco(self):
        p, v = self.pv()
        p["comum"]["snapshot_limpo"] = "aparelho novo"
        self.tem(p, v, "só letras minúsculas")

    def test_opcoes_que_nao_sao_lista_de_textos(self):
        p, v = self.pv()
        p["perfis"]["lm-android10-4gb"]["opcoes"] = "-feature -Wifi"
        self.tem(p, v, "opcoes devia ser")

    def test_android10_sem_wifi_virtual(self):
        dados = perfis.resolvidos(P, V)
        self.assertEqual(dados["perfis"]["lm-android10-4gb"]["opcoes"], ["-feature", "-Wifi"])
        self.assertEqual(dados["perfis"]["lm-android16-4gb"]["opcoes"], [])

    def test_snapshot_repetido(self):
        p, v = self.pv()
        p["comum"]["snapshots_reservados"] = ["aparelho-novo"]
        self.tem(p, v, "se repetem")


class Aplicar(unittest.TestCase):
    def test_troca_e_acrescenta_sem_mexer_no_resto(self):
        with tempfile.TemporaryDirectory() as tmp:
            ini = pathlib.Path(tmp) / "config.ini"
            ini.write_text("image.sysdir.1=system-images\\android-29\\\nhw.ramSize=2048\n", encoding="utf-8")
            perfis.aplicar(ini, {"hw.ramSize": "4096", "hw.keyboard": "yes"})
            linhas = ini.read_text(encoding="utf-8").splitlines()
            self.assertEqual(linhas[0], "image.sysdir.1=system-images\\android-29\\")
            self.assertIn("hw.ramSize=4096", linhas)
            self.assertIn("hw.keyboard=yes", linhas)
            self.assertEqual(len(linhas), 3)

    def test_linha_de_comando(self):
        script = pathlib.Path(perfis.__file__)
        r = subprocess.run([sys.executable, str(script), "--json"], capture_output=True, text=True, encoding="utf-8")
        self.assertEqual(r.returncode, 0, r.stdout)
        dados = json.loads(r.stdout)
        self.assertEqual(dados["perfis"]["lm-android10-16gb"]["api"], 29)
        self.assertEqual(dados["perfis"]["lm-android10-16gb"]["config"]["hw.ramSize"], "16384")
        r = subprocess.run([sys.executable, str(script), "aplicar", "lm-nao-existe", "x.ini"], capture_output=True)
        self.assertEqual(r.returncode, 1)


if __name__ == "__main__":
    unittest.main()
