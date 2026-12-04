# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Testes do conferidor da pasta data/ (E1).  Uso: python -m unittest tools/qualidade/test_dados.py -v

Cada teste monta uma pasta descartável com um data/ mínimo, na pasta temporária do sistema.
"""

import pathlib
import shutil
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True
QUALIDADE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(QUALIDADE))
import dados  # noqa: E402

CAMPOS = {
    "Nome": "Base de exemplo",
    "Origem": "https://exemplo.invalid/base",
    "Versão": "1.0",
    "Licença": "CC0 1.0",
    "Permite treinar": "sim",
    "Permite distribuir os pesos": "sim",
    "Uso no projeto": "treino",
    "Conferida em": "2026-12-03",
    "Conferida por": "João, o autor",
    "Resumo dos arquivos (SHA-256)": "manifesto em data/bases/exemplo.md",
}


def ficha(**trocas):
    campos = {**CAMPOS, **trocas}
    linhas = "".join(f"| {k} | {v} |\n" for k, v in campos.items() if v is not None)
    secoes = "".join(f"## {s}\n\nTexto.\n\n" for s in dados.SECOES_DA_FICHA)
    return f"# Ficha · exemplo\n\n| Campo | Valor |\n| --- | --- |\n{linhas}\n{secoes}"


class Base(unittest.TestCase):
    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.raiz = pathlib.Path(self._tmp.name)
        self.escrever("data/LEIA-ME.md", "# data\n")

    def tearDown(self):
        self._tmp.cleanup()

    def escrever(self, caminho, conteudo):
        arquivo = self.raiz / caminho
        arquivo.parent.mkdir(parents=True, exist_ok=True)
        arquivo.write_bytes(conteudo if isinstance(conteudo, bytes) else conteudo.encode("utf-8"))

    def achados(self):
        return dados.conferir(self.raiz)[0]

    def assert_passa(self):
        self.assertEqual(self.achados(), [])

    def assert_barra(self, trecho):
        achados = self.achados()
        self.assertTrue(any(trecho in a for a in achados), achados)


class Estrutura(Base):
    def test_pasta_minima_passa(self):
        self.assert_passa()

    def test_sem_pasta_data_passa(self):
        self._tmp.cleanup()
        self.assertEqual(dados.conferir(self.raiz), ([], 0))

    def test_arquivo_solto_na_raiz_barrado(self):
        self.escrever("data/agenda.json", '{"aviso": "fictício"}')
        self.assert_barra("só fica o LEIA-ME.md")

    def test_pasta_fora_da_politica_barrada(self):
        self.escrever("data/reais/agenda.json", "{}")
        self.assert_barra("só tem as pastas ficticios/ e bases/")

    def test_binario_barrado(self):
        self.escrever("data/ficticios/imagem.png", b"\x89PNG")
        self.assert_barra("só entra texto")

    def test_texto_com_bytes_nulos_barrado(self):
        self.escrever("data/ficticios/agenda.txt", b"fict\xc3\xadcio\0\0")
        self.assert_barra("bytes nulos")


class Ficticios(Base):
    def test_com_a_marca_passa(self):
        self.escrever("data/ficticios/agenda.json", '{\n "aviso": "Agenda fictícia (B3)",\n "contatos": []\n}\n')
        self.escrever("data/ficticios/conversa.md", "# Conversa de teste\n\nTudo aqui é fictício.\n")
        self.assert_passa()

    def test_sem_a_marca_barrado(self):
        self.escrever("data/ficticios/agenda.json", '{"contatos": []}\n')
        self.assert_barra("sem a marca 'fictício'")

    def test_marca_depois_do_cabecalho_barrada(self):
        self.escrever("data/ficticios/notas.txt", "a\nb\nc\nd\ne\nf fictício\n")
        self.assert_barra("sem a marca 'fictício'")


class Fichas(Base):
    def test_ficha_completa_passa(self):
        self.escrever("data/bases/exemplo.md", ficha())
        self.escrever("data/bases/modelo-ficha.md", "# Modelo\n\n| Licença | a conferir |\n")
        self.assert_passa()

    def test_base_em_si_barrada(self):
        self.escrever("data/bases/exemplo.csv", "frase,falante\n")
        self.assert_barra("só ficam as fichas")

    def test_campo_faltando_barrado(self):
        self.escrever("data/bases/exemplo.md", ficha(Origem=None))
        self.assert_barra("não tem o campo 'Origem'")

    def test_licenca_a_conferir_barrada(self):
        self.escrever("data/bases/exemplo.md", ficha(Licença="a conferir"))
        self.assert_barra("'Licença' da ficha está vazio ou 'a conferir'")

    def test_secao_faltando_barrada(self):
        self.escrever("data/bases/exemplo.md", ficha().replace("## Coleta", "## Outra"))
        self.assert_barra("seção '## Coleta'")

    def test_data_invalida_barrada(self):
        self.escrever("data/bases/exemplo.md", ficha(**{"Conferida em": "ontem"}))
        self.assert_barra("precisa ser uma data")

    def test_uso_desconhecido_barrado(self):
        self.escrever("data/bases/exemplo.md", ficha(**{"Uso no projeto": "qualquer"}))
        self.assert_barra("'treino' ou 'só avaliação'")

    def test_nao_comercial_para_treino_barrada(self):
        self.escrever("data/bases/exemplo.md", ficha(Licença="CC BY-NC 4.0"))
        self.assert_barra("não comercial")

    def test_nao_comercial_so_para_avaliacao_passa(self):
        self.escrever(
            "data/bases/exemplo.md",
            ficha(Licença="CC BY-NC 4.0", **{"Uso no projeto": "só avaliação", "Permite distribuir os pesos": "não"}),
        )
        self.assert_passa()

    def test_treino_sem_permissao_barrado(self):
        self.escrever("data/bases/exemplo.md", ficha(**{"Permite treinar": "não"}))
        self.assert_barra("que permite treinar")
        self.escrever("data/bases/exemplo.md", ficha(**{"Permite distribuir os pesos": "não"}))
        self.assert_barra("que permite distribuir os pesos")


class GanchoDeCommit(unittest.TestCase):
    """O gancho pre-commit chama o conferidor: um commit fora da política é recusado de verdade."""

    def rodar(self, *args):
        return subprocess.run(["git", *args], cwd=self.pasta, capture_output=True, text=True, encoding="utf-8", errors="replace")

    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory(prefix="lm-dados-")
        self.pasta = pathlib.Path(self._tmp.name)
        self.rodar("init", "-q", "-b", "main")
        self.rodar("config", "user.name", "Teste")
        self.rodar("config", "user.email", "teste@exemplo.invalid")
        self.rodar("config", "commit.gpgsign", "false")
        shutil.copytree(
            QUALIDADE.parent / "ganchos", self.pasta / "tools" / "ganchos", ignore=shutil.ignore_patterns("__pycache__")
        )
        (self.pasta / "tools" / "qualidade").mkdir()
        shutil.copy(QUALIDADE / "dados.py", self.pasta / "tools" / "qualidade" / "dados.py")
        self.rodar("config", "core.hooksPath", "tools/ganchos")

    def tearDown(self):
        self._tmp.cleanup()

    def commit(self, caminho, texto):
        arquivo = self.pasta / caminho
        arquivo.parent.mkdir(parents=True, exist_ok=True)
        arquivo.write_text(texto, encoding="utf-8")
        self.rodar("add", "-A")
        return self.rodar("commit", "-q", "-s", "-m", "teste")

    def test_dado_sem_marca_recusado(self):
        r = self.commit("data/ficticios/agenda.json", '{"contatos": []}\n')
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("sem a marca 'fictício'", r.stderr)

    def test_dado_ficticio_aceito(self):
        r = self.commit("data/ficticios/agenda.json", '{"aviso": "agenda fictícia", "contatos": []}\n')
        self.assertEqual(r.returncode, 0, r.stderr)


class ForaDeData(unittest.TestCase):
    def test_arquivo_fora_de_data_nao_e_conferido(self):
        self.assertEqual(dados.problemas_do_arquivo("docs/qualquer.bin", b"\0\0"), [])


if __name__ == "__main__":
    unittest.main()
