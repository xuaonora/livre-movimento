# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Testes da barreira de commit (A1).

Uso:  python -m unittest tools/ganchos/test_barreira.py -v

Cada teste cria um repositório git descartável na pasta temporária do sistema (nunca dentro do projeto),
liga os ganchos de tools/ganchos/ e tenta fazer commit e push de verdade.
Os "segredos" de teste são montados aqui na hora, em pedaços, para este arquivo não barrar a si mesmo.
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
import barreira  # noqa: E402

WAV = b"RIFF" + (36).to_bytes(4, "little") + b"WAVEfmt " + bytes(28)


def rodar(pasta, *args):
    return subprocess.run(["git", *args], cwd=pasta, capture_output=True, text=True, encoding="utf-8", errors="replace")


class RepositorioDeTeste(unittest.TestCase):
    def setUp(self):
        self.pasta = pathlib.Path(tempfile.mkdtemp(prefix="lm-barreira-"))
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

    def tentar_commit(self, caminho, conteudo):
        arquivo = self.pasta / caminho
        arquivo.parent.mkdir(parents=True, exist_ok=True)
        arquivo.write_bytes(conteudo if isinstance(conteudo, bytes) else conteudo.encode("utf-8"))
        rodar(self.pasta, "add", caminho)
        return rodar(self.pasta, "commit", "-s", "-m", f"teste {caminho}")

    def assert_barrado(self, caminho, conteudo, motivo):
        r = self.tentar_commit(caminho, conteudo)
        self.assertNotEqual(r.returncode, 0, f"{caminho} deveria ser barrado")
        self.assertIn("commit recusado", r.stderr)
        self.assertIn(motivo, r.stderr)

    def assert_passa(self, caminho, conteudo):
        r = self.tentar_commit(caminho, conteudo)
        self.assertEqual(r.returncode, 0, r.stderr)

    # Áudio
    def test_wav_barrado(self):
        self.assert_barrado("data/um.wav", WAV, "é um arquivo de áudio")

    def test_outros_audios_barrados(self):
        for ext in (".mp3", ".m4a", ".ogg", ".opus", ".flac", ".amr", ".3gp"):
            with self.subTest(ext=ext):
                self.assert_barrado(f"data/fala{ext}", b"qualquer coisa", "é um arquivo de áudio")
                rodar(self.pasta, "reset", "-q")

    def test_audio_com_nome_trocado_barrado(self):
        self.assert_barrado("data/fala.txt", WAV, "áudio (com outro nome)")

    # Contatos
    def test_vcf_barrado(self):
        self.assert_barrado("data/agenda.vcf", "x", "arquivo de contatos")

    def test_vcard_dentro_de_texto_barrado(self):
        cartao = "BEGIN:" + "VCARD\nFN:Alguém\nEND:VCARD\n"
        self.assert_barrado("data/exportado.txt", cartao, "cartão de contato")

    def test_banco_de_contatos_barrado(self):
        self.assert_barrado("data/contacts2.db", b"\0\0", "arquivo de contatos")

    def test_celular_sem_marca_barrado(self):
        self.assert_barrado("data/contatos.json", '{"nome": "Ana", "tel": "(14) 9' + '8765-4321"}\n', "número de telefone")

    def test_fixo_formatado_barrado(self):
        self.assert_barrado("data/fixos.txt", "Ana: (14) 3" + "812-3456\n", "número de telefone")

    def test_celular_ficticio_passa(self):
        self.assert_passa("data/duas-anas.json", '{"nome": "Ana", "tel": "(14) 9' + '0000-0001", "obs": "fictício"}\n')

    # Chaves
    def test_arquivo_de_chave_barrado(self):
        for nome in ("chave.pem", "app.jks", "release.keystore", ".env"):
            with self.subTest(nome=nome):
                self.assert_barrado(nome, "x", "arquivo de chave")
                rodar(self.pasta, "reset", "-q")

    def test_chave_privada_dentro_de_texto_barrada(self):
        texto = "-----BEGIN " + "PRIVATE KEY-----\nabc\n"
        self.assert_barrado("notas.txt", texto, "chave privada")

    def test_token_dentro_de_codigo_barrado(self):
        codigo = 'TOKEN = "sk-' + "ant-" + "a" * 30 + '"\n'
        self.assert_barrado("config.py", codigo, "chave de API")

    # O que é normal passa
    def test_texto_comum_passa(self):
        self.assert_passa("docs/nota.md", "Versão 0.01.0, versionCode 100, data 2026-12-03, 109 subfases.\n")

    # Push
    def test_push_barrado(self):
        remoto = pathlib.Path(tempfile.mkdtemp(prefix="lm-remoto-"))
        try:
            rodar(remoto, "init", "-q", "--bare")
            rodar(self.pasta, "remote", "add", "origem", str(remoto))
            r = rodar(self.pasta, "push", "origem", "main")
            self.assertNotEqual(r.returncode, 0, "o push deveria ser barrado")
            self.assertIn("Push barrado", r.stderr)
        finally:
            shutil.rmtree(remoto, ignore_errors=True)


class ConferenciaDoPush(unittest.TestCase):
    URL = "https://github.com/xuaonora/livre-movimento.git"
    SHA = "a" * 40

    def linha(self, ref, sha=None):
        return f"{ref} {sha or self.SHA} {ref} {'0' * 40}"

    def test_main_e_tags_para_o_aprovado_passam(self):
        for url in (self.URL, "git@github.com:xuaonora/livre-movimento.git", "https://github.com/xuaonora/livre-movimento"):
            with self.subTest(url=url):
                self.assertEqual(
                    barreira.problemas_do_push(url, [self.linha("refs/heads/main"), self.linha("refs/tags/v0.02.1")]), []
                )

    def test_outro_remoto_barrado(self):
        self.assertTrue(barreira.problemas_do_push("https://github.com/outra/coisa.git", [self.linha("refs/heads/main")]))

    def test_branch_de_fase_barrado(self):
        self.assertTrue(barreira.problemas_do_push(self.URL, [self.linha("refs/heads/fase/0.03.0-a3")]))

    def test_tag_fora_do_formato_barrada(self):
        self.assertTrue(barreira.problemas_do_push(self.URL, [self.linha("refs/tags/teste")]))

    def test_apagar_no_github_barrado(self):
        self.assertTrue(barreira.problemas_do_push(self.URL, [self.linha("refs/heads/main", "0" * 40)]))


class PoliticaDeDados(RepositorioDeTeste):
    """O que a política de dados de desenvolvimento (E1, ADR-0024) acrescentou à barreira."""

    def test_pesos_de_modelo_barrados(self):
        for ext in (".pt", ".pth", ".safetensors", ".onnx", ".tflite", ".pte", ".gguf", ".h5"):
            with self.subTest(ext=ext):
                self.assert_barrado(f"ml/modelo{ext}", b"pesos", "pesos de modelo")
                rodar(self.pasta, "reset", "-q")

    def test_pesos_com_nome_trocado_barrados(self):
        self.assert_barrado("ml/modelo.dat", b"GG" + b"UF" + bytes(16), "pesos de modelo")
        rodar(self.pasta, "reset", "-q")
        self.assert_barrado("ml/outro.dat", b"\0\0\0\0" + b"TF" + b"L3" + bytes(16), "pesos de modelo")

    def test_arquivo_de_base_barrado(self):
        for ext in (".parquet", ".arrow", ".tfrecord", ".npy", ".pkl"):
            with self.subTest(ext=ext):
                self.assert_barrado(f"data/base{ext}", b"dados", "base de dados")
                rodar(self.pasta, "reset", "-q")

    def test_compactado_barrado(self):
        for ext in (".zip", ".tar", ".gz", ".7z"):
            with self.subTest(ext=ext):
                self.assert_barrado(f"data/pacote{ext}", b"qualquer coisa", "compactado")
                rodar(self.pasta, "reset", "-q")

    def test_cpf_sem_marca_barrado(self):
        self.assert_barrado("data/pessoa.md", "CPF " + "123.456" + ".789-09\n", "CPF")

    def test_cpf_ficticio_passa(self):
        self.assert_passa("data/ficticios/pessoa.md", "CPF " + "123.456" + ".789-09 (fictício)\n")

    def test_conversa_exportada_barrada(self):
        conversa = "".join(f"0{d}/12/2026 14:0{d} - {quem}: oi\n" for d, quem in ((1, "Ana"), (2, "Zé"), (3, "Ana")))
        self.assert_barrado("data/conversa.txt", conversa, "conversa exportada")
        iphone = "".join(f"[0{d}/12/2026, 14:0{d}:00] Ana: oi\n" for d in (1, 2, 3))
        rodar(self.pasta, "reset", "-q")
        self.assert_barrado("data/outra.txt", iphone, "conversa exportada")

    def test_conversa_ficticia_passa(self):
        conversa = "Conversa de teste fictícia (B3).\n" + "".join(f"0{d}/12/2026 14:0{d} - Ana: oi\n" for d in (1, 2, 3))
        self.assert_passa("data/ficticios/conversa.txt", conversa)

    def test_nome_de_conversa_exportada_barrado(self):
        self.assert_barrado("data/Conversa do WhatsApp com Ana.txt", "oi\n", "conversa exportada do WhatsApp")


class ConferenciaDireta(unittest.TestCase):
    def test_texto_com_datas_nao_e_conversa(self):
        texto = "Diário\n03/12/2026: auditoria\n04/12/2026: plano\n05/12/2026: entrega\n"
        self.assertEqual(barreira.problemas_do_arquivo("x.md", texto.encode("utf-8")), [])

    def test_versoes_nao_sao_cpf(self):
        for linha in ("versão 123.456.789-10a", "ip 10.0.0.1", "0.23.0 e 1.00.0"):
            with self.subTest(linha=linha):
                self.assertEqual(barreira.problemas_do_arquivo("x.txt", linha.encode("utf-8")), [])

    def test_numeros_que_nao_sao_telefone(self):
        for linha in ("timestamp 1733212345", "hash a1198765432b", "versão 0.23.0 → 2300", "preço 1.250,00"):
            with self.subTest(linha=linha):
                self.assertEqual(barreira.problemas_do_arquivo("x.txt", linha.encode("utf-8")), [])


if __name__ == "__main__":
    unittest.main()
