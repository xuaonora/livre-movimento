# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Testes do conferidor de decisões (A4).  Uso: python -m unittest tools/qualidade/test_decisoes.py -v

Cada teste monta uma pasta descartável com um catálogo, um andamento e docs/decisoes/ mínimos.
"""

import json
import pathlib
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import decisoes  # noqa: E402

TODAS = [f"Q-{n:02d}" for n in range(1, 38)]


def pergunta(q, subfases="—", situacao="decidida", adr="—"):
    return (
        f"# {q} · Uma pergunta?\n\n| Campo | Valor |\n| --- | --- |\n| Rótulo | decisão-do-autor |\n"
        f"| Situação | {situacao} |\n| Data | 2026-11-30 |\n| Dono | João, o autor |\n| Subfases | {subfases} |\n"
        f"| ADR | {adr} |\n\n## Pergunta\n\nUma pergunta?\n\n## Resposta do dono\n\nUma resposta.\n"
    )


def adr(numero, perguntas, situacao="proposto", aprovacao="—"):
    return (
        f"# ADR-{numero} · Uma decisão\n\n| Campo | Valor |\n| --- | --- |\n| Situação | {situacao} |\n"
        f"| Data | 2026-12-03 |\n| Dono | João, o autor |\n| Perguntas | {perguntas} |\n| Aprovação | {aprovacao} |\n\n"
        "## Contexto\n\nX.\n\n## Decisão\n\nY.\n\n## Consequências\n\nZ.\n"
    )


class Base(unittest.TestCase):
    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.raiz = pathlib.Path(self._tmp.name)
        (self.raiz / "acompanhamento").mkdir()
        (self.raiz / "docs" / "decisoes" / "perguntas").mkdir(parents=True)
        self.subfases = [{"id": "A4", "perguntas": []}, {"id": "C4", "perguntas": ["Q-02"]}, {"id": "J4", "perguntas": ["Q-02"]}]
        self.abertas = [{"id": "Q-15", "texto": "x", "trava": []}]
        self.escrever_js()
        self.situacao = {}
        for q in TODAS:
            self.escrever_q(q)
        self.escrever_indice()

    def tearDown(self):
        self._tmp.cleanup()

    def escrever_js(self):
        cat = {"subfases": self.subfases}
        anda = {"decisoes_abertas": self.abertas}
        (self.raiz / "acompanhamento" / "catalogo.js").write_text(
            "// x\nwindow.CATALOGO = " + json.dumps(cat) + ";\n", encoding="utf-8"
        )
        (self.raiz / "acompanhamento" / "andamento.js").write_text(
            "// window.ANDAMENTO =\nwindow.ANDAMENTO = " + json.dumps(anda) + ";\n", encoding="utf-8"
        )

    def escrever_q(self, q, **kw):
        if q == "Q-02":
            kw.setdefault("subfases", "C4, J4")
        if q == "Q-15":
            kw.setdefault("situacao", "em aberto")
        self.situacao[q] = kw.get("situacao", "decidida")
        (self.raiz / "docs" / "decisoes" / "perguntas" / f"{q}.md").write_text(pergunta(q, **kw), encoding="utf-8")

    def escrever_adr(self, nome, texto):
        (self.raiz / "docs" / "decisoes" / nome).write_text(texto, encoding="utf-8")

    def escrever_indice(self, adrs=()):
        linhas = ["# docs/decisoes", "", "## ADRs", "", "| ADR | Decisão | Situação |", "| --- | --- | --- |"]
        linhas += [f"| [{n[:8]}]({n}) | x | {s} |" for n, s in adrs]
        linhas += ["", "## Perguntas", "", "| Pergunta | Assunto | Situação |", "| --- | --- | --- |"]
        linhas += [f"| [{q}](perguntas/{q}.md) | x | {s} |" for q, s in sorted(self.situacao.items())]
        (self.raiz / "docs" / "decisoes" / "LEIA-ME.md").write_text("\n".join(linhas) + "\n", encoding="utf-8")

    def achados(self):
        return decisoes.conferir(self.raiz)[0]

    def assertAchado(self, trecho):
        achados = self.achados()
        self.assertTrue(any(trecho in a for a in achados), f"esperava '{trecho}' em {achados}")


class Perguntas(Base):
    def test_tudo_certo_passa(self):
        achados, resumo = decisoes.conferir(self.raiz)
        self.assertEqual(achados, [])
        self.assertIn("37 perguntas com registro (36 decididas, 1 em aberto)", resumo)

    def test_falta_registro(self):
        (self.raiz / "docs" / "decisoes" / "perguntas" / "Q-07.md").unlink()
        self.assertAchado("falta o registro da pergunta Q-07")

    def test_pergunta_citada_no_catalogo_alem_da_37(self):
        self.subfases.append({"id": "E1", "perguntas": ["Q-38"]})
        self.escrever_js()
        self.assertAchado("falta o registro da pergunta Q-38")

    def test_subfase_faltando(self):
        self.escrever_q("Q-02", subfases="C4")
        self.assertAchado("faltam J4")

    def test_subfase_sobrando(self):
        self.escrever_q("Q-03", subfases="C6")
        self.assertAchado("sobram C6")

    def test_rotulo_errado(self):
        p = self.raiz / "docs" / "decisoes" / "perguntas" / "Q-05.md"
        p.write_text(p.read_text(encoding="utf-8").replace("decisão-do-autor", "outro"), encoding="utf-8")
        self.assertAchado("o rótulo precisa ser")

    def test_sem_resposta(self):
        p = self.raiz / "docs" / "decisoes" / "perguntas" / "Q-05.md"
        p.write_text(p.read_text(encoding="utf-8").replace("Uma resposta.\n", ""), encoding="utf-8")
        self.assertAchado("falta a seção '## Resposta do dono'")

    def test_em_aberto_fora_do_andamento(self):
        self.abertas = []
        self.escrever_js()
        self.assertAchado("não está nas decisões abertas")

    def test_decidida_ainda_no_andamento(self):
        self.abertas.append({"id": "Q-01", "texto": "x", "trava": []})
        self.escrever_js()
        self.assertAchado("ainda está nas decisões abertas")

    def test_indice_sem_pergunta(self):
        del self.situacao["Q-09"]
        self.escrever_indice()
        self.situacao["Q-09"] = "decidida"
        self.assertAchado("não lista Q-09")


class Adrs(Base):
    def com_adr(self, situacao="proposto", aprovacao="—", ligar=True):
        self.escrever_adr("ADR-0001-ia-do-zero.md", adr("0001", "[Q-18](perguntas/Q-18.md)", situacao, aprovacao))
        if ligar:
            self.escrever_q("Q-18", adr="[ADR-0001](../ADR-0001-ia-do-zero.md)")
        self.escrever_indice([("ADR-0001-ia-do-zero.md", situacao)])

    def test_adr_proposto_passa(self):
        self.com_adr()
        self.assertEqual(self.achados(), [])

    def test_adr_aceito_com_aprovacao_passa(self):
        self.com_adr("aceito", "2026-12-03, diário da 0.04.0")
        achados, resumo = decisoes.conferir(self.raiz)
        self.assertEqual(achados, [])
        self.assertIn("1 ADR(s) (1 aceito(s))", resumo)

    def test_aceito_sem_aprovacao(self):
        self.com_adr("aceito", "—")
        self.assertAchado("precisa da aprovação do dono com data")

    def test_proposto_com_aprovacao(self):
        self.com_adr("proposto", "2026-12-03")
        self.assertAchado("um ADR proposto ainda não tem aprovação")

    def test_pergunta_nao_aponta_de_volta(self):
        self.com_adr(ligar=False)
        self.assertAchado("não aponta para ADR-0001")

    def test_pergunta_aponta_para_adr_que_nao_existe(self):
        self.escrever_q("Q-20", adr="ADR-0009")
        self.assertAchado("aponta para ADR-0009, que não existe")

    def test_numero_com_intervalo_passa(self):
        self.com_adr()
        self.escrever_adr("ADR-0006-x.md", adr("0006", "—"))
        self.escrever_indice([("ADR-0001-ia-do-zero.md", "proposto"), ("ADR-0006-x.md", "proposto")])
        self.assertEqual(self.achados(), [])

    def test_numero_repetido(self):
        self.com_adr()
        self.escrever_adr("ADR-0001-outro.md", adr("0001", "—"))
        self.assertAchado("se repete")

    def test_situacao_invalida(self):
        self.com_adr("talvez")
        self.assertAchado("situação 'talvez'")

    def test_sem_secao(self):
        self.com_adr()
        p = self.raiz / "docs" / "decisoes" / "ADR-0001-ia-do-zero.md"
        p.write_text(p.read_text(encoding="utf-8").replace("Z.\n", ""), encoding="utf-8")
        self.assertAchado("falta a seção '## Consequências'")

    def test_indice_com_situacao_errada(self):
        self.com_adr("aceito", "2026-12-03")
        self.escrever_indice([("ADR-0001-ia-do-zero.md", "proposto")])
        self.assertAchado("com a situação errada")

    def test_nome_fora_do_padrao(self):
        self.escrever_adr("ADR-0001-IA.md", adr("0001", "—"))
        self.assertAchado("nome fora do padrão")


class Projeto(unittest.TestCase):
    def test_registro_do_projeto_passa(self):
        achados, _ = decisoes.conferir()
        self.assertEqual(achados, [])


if __name__ == "__main__":
    unittest.main()
