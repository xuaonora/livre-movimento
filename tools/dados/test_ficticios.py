# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Testes dos dados fictícios (B3).  Uso: python -m unittest tools/dados/test_ficticios.py -v"""

import copy
import pathlib
import re
import sys
import unittest

sys.dont_write_bytecode = True
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import ficticios as f  # noqa: E402

AGENDA, CONVERSAS, ROTEIRO = f.carregar()


def aparelho_certo():
    """O que o aparelho mostraria depois de carregar tudo certo (para testar a conferência sem emulador)."""
    contatos = []
    for n, c in enumerate(AGENDA["contatos"], start=1):
        for mime, valor in ((f.MIME_NOME, c["nome"]), (f.MIME_FONE, c["telefone"]), (f.MIME_NOTA, c["nota"])):
            contatos.append({"raw_contact_id": str(n), "mimetype": mime, "data1": valor, "sync1": c["id"]})
    por_id = {v["id"]: v for v in CONVERSAS["conversas"]}
    sms, chamadas = [], []
    for p in ROTEIRO["passos"]:
        if p["tipo"] == "sms":
            for m in por_id[p["conversa"]]["mensagens"]:
                if m["direcao"] == "entrada":
                    sms.append({"address": f.numero_do(m["de"], AGENDA, CONVERSAS), "body": m["texto"]})
        else:
            chamadas.append({"number": f.numero_do(p["de"], AGENDA, CONVERSAS), "type": "3"})
    return contatos, sms, chamadas


class Arquivos(unittest.TestCase):
    def test_arquivos_do_projeto_passam(self):
        self.assertEqual(f.conferir_arquivos(AGENDA, CONVERSAS, ROTEIRO), [])

    def test_as_duas_anas_sao_distintas(self):
        anas = [c for c in AGENDA["contatos"] if c["nome"] == "Ana"]
        self.assertEqual(len(anas), 2)
        self.assertNotEqual(anas[0]["id"], anas[1]["id"])
        self.assertNotEqual(anas[0]["telefone"], anas[1]["telefone"])
        self.assertEqual(sorted(a["rotulo"] for a in anas), ["farmácia", "filha"])

    def test_os_contatos_do_catalogo(self):
        rotulos = {c["rotulo"] for c in AGENDA["contatos"]}
        nomes = {c["nome"] for c in AGENDA["contatos"]}
        self.assertTrue({"filha", "farmácia", "esposa", "irmã"} <= rotulos)
        self.assertTrue({"Ana", "Amanda", "João", "Pedro", "Lucas"} <= nomes)

    def test_as_tres_conversas_do_catalogo(self):
        temas = {v["tema"] for v in CONVERSAS["conversas"]}
        self.assertTrue({"recado que pede resposta", "grupo da família", "notificação bancária falsa"} <= temas)

    def test_todo_texto_dos_arquivos_tem_o_prefixo(self):
        for c in AGENDA["contatos"]:
            self.assertTrue(c["id"].startswith("LMFIC-") and c["nota"].startswith("LMFIC "))
        for v in CONVERSAS["conversas"]:
            for m in v["mensagens"]:
                self.assertTrue(m["texto"].startswith("LMFIC "), m["texto"])

    def test_toda_linha_com_numero_diz_ficticio(self):
        numero = re.compile(r"\+5514\d{9}")
        for nome in ("agenda.json", "conversas.json", "roteiro.json"):
            for linha in (f.PASTA / nome).read_text(encoding="utf-8").splitlines():
                if numero.search(linha):
                    self.assertRegex(linha, r"fict[íi]ci[oa]")


class ArquivosErrados(unittest.TestCase):
    def setUp(self):
        self.a, self.c, self.r = copy.deepcopy(AGENDA), copy.deepcopy(CONVERSAS), copy.deepcopy(ROTEIRO)

    def anas(self):
        return [c for c in self.a["contatos"] if c["nome"] == "Ana"]

    def test_anas_com_o_mesmo_numero(self):
        x, y = self.anas()
        y["telefone"] = x["telefone"]
        self.assertTrue(any("mesmo 'telefone'" in e for e in f.conferir_arquivos(self.a, self.c, self.r)))

    def test_anas_com_o_mesmo_rotulo(self):
        x, y = self.anas()
        y["rotulo"] = x["rotulo"]
        self.assertTrue(any("mesmo 'rotulo'" in e for e in f.conferir_arquivos(self.a, self.c, self.r)))

    def test_uma_ana_so(self):
        self.anas()[1]["nome"] = "Ana Maria"
        self.assertTrue(any("exatamente 2" in e for e in f.conferir_arquivos(self.a, self.c, self.r)))

    def test_numero_fora_do_bloco(self):
        self.a["contatos"][3]["telefone"] = "+5511912345678"  # número fictício
        self.assertTrue(any("bloco fictício" in e for e in f.conferir_arquivos(self.a, self.c, self.r)))

    def test_mensagem_sem_prefixo(self):
        self.c["conversas"][0]["mensagens"][0]["texto"] = "Oi pai"
        self.assertTrue(any("não começa com LMFIC" in e for e in f.conferir_arquivos(self.a, self.c, self.r)))

    def test_sms_com_acento(self):
        self.c["conversas"][0]["mensagens"][0]["texto"] = "LMFIC Você vem?"
        self.assertTrue(any("acento" in e for e in f.conferir_arquivos(self.a, self.c, self.r)))

    def test_nome_com_prefixo(self):
        self.a["contatos"][4]["nome"] = "LMFIC João"
        self.assertTrue(any("não leva o prefixo" in e for e in f.conferir_arquivos(self.a, self.c, self.r)))

    def test_roteiro_com_contato_fora_da_agenda(self):
        self.r["passos"].append({"tipo": "chamada", "de": "LMFIC-C99"})
        self.assertTrue(any("não está na agenda" in e for e in f.conferir_arquivos(self.a, self.c, self.r)))

    def test_falta_o_grupo_da_familia(self):
        self.c["conversas"] = [v for v in self.c["conversas"] if v["tema"] != "grupo da família"]
        self.assertTrue(any("grupo da família" in e for e in f.conferir_arquivos(self.a, self.c, self.r)))


class Aparelho(unittest.TestCase):
    def test_aparelho_certo_passa(self):
        self.assertEqual(f.conferir_aparelho(*aparelho_certo(), AGENDA, CONVERSAS, ROTEIRO), [])

    def test_anas_fundidas_num_contato_so(self):
        contatos, sms, chamadas = aparelho_certo()
        anas = [c["id"] for c in AGENDA["contatos"] if c["nome"] == "Ana"]
        for lin in contatos:
            if lin["sync1"] == anas[1]:
                lin["raw_contact_id"] = next(x["raw_contact_id"] for x in contatos if x["sync1"] == anas[0])
        erros = f.conferir_aparelho(contatos, sms, chamadas, AGENDA, CONVERSAS, ROTEIRO)
        self.assertIn("as duas Anas são o mesmo contato no aparelho", erros)

    def test_contato_que_faltou(self):
        contatos, sms, chamadas = aparelho_certo()
        contatos = [c for c in contatos if c["sync1"] != "LMFIC-C05"]
        erros = f.conferir_aparelho(contatos, sms, chamadas, AGENDA, CONVERSAS, ROTEIRO)
        self.assertTrue(any("LMFIC-C05" in e for e in erros))

    def test_sms_que_nao_chegou(self):
        contatos, sms, chamadas = aparelho_certo()
        erros = f.conferir_aparelho(contatos, sms[1:], chamadas, AGENDA, CONVERSAS, ROTEIRO)
        self.assertTrue(any("não chegou" in e for e in erros))

    def test_sms_de_fora_sem_prefixo(self):
        contatos, sms, chamadas = aparelho_certo()
        sms.append({"address": "5514900000101", "body": "oi"})  # número fictício
        erros = f.conferir_aparelho(contatos, sms, chamadas, AGENDA, CONVERSAS, ROTEIRO)
        self.assertTrue(any("sem o prefixo" in e for e in erros))

    def test_chamada_que_faltou(self):
        contatos, sms, chamadas = aparelho_certo()
        erros = f.conferir_aparelho(contatos, sms, [], AGENDA, CONVERSAS, ROTEIRO)
        self.assertTrue(any("chamada" in e for e in erros))

    def test_leitura_da_saida_do_content_query(self):
        saida = "Row: 0 raw_contact_id=1, mimetype=vnd.android.cursor.item/name, data1=Ana\nRow: 1 address=29999, body=LMFIC a, b"
        linhas = f.ler_linhas(saida)
        self.assertEqual(linhas[0]["data1"], "Ana")
        self.assertEqual(linhas[1]["body"], "LMFIC a, b")

    def test_chamadas_perdidas_do_telecom(self):
        saida = "\n".join(
            [
                "Historical Events:",
                "  CallTC@1 [7 de dez](MT - incoming)",
                "  \tTo address: tel:***********01 Presentation: Allowed",
                "    13:50:12 - SET_DISCONNECTED (Reason: (INCOMING_MISSED))",
                "  CallTC@2 [7 de dez](MO - outgoing)",
                "  \tTo address: tel:***********07 Presentation: Allowed",
            ]
        )
        self.assertEqual(f.ler_chamadas(saida), [{"number": "01", "type": "perdida"}])

    def test_chamadas_com_o_numero_todo_escondido(self):
        saida = "\n".join(
            [
                "  CallTC@1 [7 de dez. de 2026](MT - incoming)",
                "    \tTo address: tel:************* Verstat: not Presentation: Allowed",
                "      14:45:25 - SET_DISCONNECTED (Reason: (INCOMING_MISSED))",
            ]
        )
        chamadas = f.ler_chamadas(saida)
        self.assertEqual(chamadas, [{"number": "", "type": "perdida"}])
        contatos, sms, _ = aparelho_certo()
        erros = f.conferir_aparelho(contatos, sms, chamadas, AGENDA, CONVERSAS, ROTEIRO)
        self.assertTrue(any("chegaram 1 chamadas" in e for e in erros))
        erros = f.conferir_aparelho(contatos, sms, chamadas * 2, AGENDA, CONVERSAS, ROTEIRO)
        self.assertEqual(erros, [])

    def test_dois_pontos_na_nota(self):
        a = copy.deepcopy(AGENDA)
        a["contatos"][0]["nota"] = "LMFIC contato fictício: Ana"
        self.assertTrue(any("':'" in e for e in f.conferir_arquivos(a, CONVERSAS, ROTEIRO)))

    def test_aspas_para_o_shell(self):
        self.assertEqual(f.aspas("d'Ana"), "'d'\\''Ana'")


if __name__ == "__main__":
    unittest.main()
