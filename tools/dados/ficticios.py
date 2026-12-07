# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
"""Os dados fictícios do Livre Movimento (B3): confere os arquivos e carrega no emulador.

Uso (o ficticios.ps1 chama este arquivo; dá para chamar direto):
    python tools/dados/ficticios.py arquivos                 confere agenda, conversas e roteiro
    python tools/dados/ficticios.py carregar <serial>        põe a agenda no aparelho (provedor de contatos)
    python tools/dados/ficticios.py mensagens <serial>       roda o roteiro: SMS e chamadas pelo console
    python tools/dados/ficticios.py conferir <serial>        lê o aparelho e confere agenda, SMS e chamadas

<serial> é o nome do aparelho no adb, por exemplo emulator-5554. Sai com código 1 se achar problema.
Só texto inventado, marcado com o prefixo LMFIC (ADR-0024). Nada sai do computador.
"""

import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import time

RAIZ = pathlib.Path(__file__).resolve().parents[2]
PASTA = RAIZ / "data" / "ficticios"
PREFIXO = "LMFIC"
# DDD 14, celular, bloco 9 0000-0xxx: o bloco escolhido para os números fictícios.
NUMERO = re.compile(r"^\+5514900000\d{3}$")
CODIGO_CURTO = re.compile(r"^\d{5}$")
NOMES_DO_CATALOGO = {"filha": "Ana", "farmácia": "Ana", "esposa": None, "irmã": None}
NOMES_OBRIGATORIOS = ["Amanda", "João", "Pedro", "Lucas"]
# Tipos de relação do Android (ContactsContract.CommonDataKinds.Relation).
RELACAO_ANDROID = {"filha": 3, "esposa": 14, "irmã": 13, "amiga": 6}

MIME_NOME = "vnd.android.cursor.item/name"
MIME_FONE = "vnd.android.cursor.item/phone_v2"
MIME_NOTA = "vnd.android.cursor.item/note"
MIME_EMPRESA = "vnd.android.cursor.item/organization"
MIME_RELACAO = "vnd.android.cursor.item/relation"


def ler(nome, pasta=PASTA):
    return json.loads((pathlib.Path(pasta) / nome).read_text(encoding="utf-8"))


def carregar(pasta=PASTA):
    return ler("agenda.json", pasta), ler("conversas.json", pasta), ler("roteiro.json", pasta)


# --- conferência dos arquivos -------------------------------------------------------------------


def duas_anas(contatos):
    """Problemas que impedem as duas Anas de serem distintas (lista vazia = tudo certo)."""
    anas = [c for c in contatos if c["nome"] == "Ana"]
    if len(anas) != 2:
        return [f"precisa de exatamente 2 contatos 'Ana', há {len(anas)}"]
    a, b = anas
    erros = []
    for campo in ("id", "telefone", "rotulo"):
        if not a.get(campo) or not b.get(campo):
            erros.append(f"as duas Anas precisam de '{campo}'")
        elif a[campo] == b[campo]:
            erros.append(f"as duas Anas têm o mesmo '{campo}': {a[campo]}")
    if sorted([a["rotulo"], b["rotulo"]]) != ["farmácia", "filha"]:
        erros.append("as duas Anas são a filha e a da farmácia")
    return erros


def conferir_arquivos(agenda, conversas, roteiro):
    erros = []
    contatos = agenda.get("contatos", [])
    ids = [c["id"] for c in contatos]
    if len(set(ids)) != len(ids):
        erros.append("há id de contato repetido")
    numeros = [c["telefone"] for c in contatos]
    if len(set(numeros)) != len(numeros):
        erros.append("há número repetido na agenda")
    for c in contatos:
        if not c["id"].startswith(PREFIXO + "-"):
            erros.append(f"o id {c['id']} não começa com {PREFIXO}-")
        if not c.get("nota", "").startswith(PREFIXO + " "):
            erros.append(f"a nota de {c['id']} não começa com {PREFIXO}")
        if "fictíci" not in c.get("nota", ""):
            erros.append(f"a nota de {c['id']} não diz 'fictício'")
        if not NUMERO.match(c["telefone"]):
            erros.append(f"o número de {c['id']} está fora do bloco fictício +55 14 9 0000-0xxx")
        if PREFIXO in c["nome"]:
            erros.append(f"o nome de {c['id']} não leva o prefixo (é o que a pessoa ouve)")
        for campo in ("nome", "rotulo", "empresa", "nota"):
            if ":" in c.get(campo, ""):
                erros.append(f"o campo '{campo}' de {c['id']} tem ':', que o Android 16 recusa no 'content insert'")
        if c.get("relacao") and c["relacao"] not in RELACAO_ANDROID:
            erros.append(f"a relação '{c['relacao']}' de {c['id']} não tem tipo no Android")
    erros += duas_anas(contatos)
    rotulos = {c["rotulo"] for c in contatos}
    for rotulo in NOMES_DO_CATALOGO:
        if rotulo not in rotulos:
            erros.append(f"falta o contato '{rotulo}' do catálogo")
    nomes = {c["nome"] for c in contatos}
    for nome in NOMES_OBRIGATORIOS:
        if nome not in nomes:
            erros.append(f"falta o contato '{nome}' do catálogo")

    remetentes = {r["id"]: r for r in conversas.get("remetentes", [])}
    for r in remetentes.values():
        if not r["id"].startswith(PREFIXO + "-") or not CODIGO_CURTO.match(r["numero"]):
            erros.append(f"o remetente {r['id']} precisa do prefixo e de um código curto de 5 dígitos")
    conhecidos = set(ids) | set(remetentes) | {"titular"}
    temas = set()
    ids_conversa = set()
    for v in conversas.get("conversas", []):
        ids_conversa.add(v["id"])
        temas.add(v["tema"])
        if not v["id"].startswith(PREFIXO + "-"):
            erros.append(f"a conversa {v['id']} não começa com {PREFIXO}-")
        if v["canal"] not in ("sms", "whatsapp"):
            erros.append(f"a conversa {v['id']} tem canal desconhecido: {v['canal']}")
        for p in v.get("participantes", []):
            if p not in ids:
                erros.append(f"a conversa {v['id']} tem participante fora da agenda: {p}")
        for m in v["mensagens"]:
            if m["de"] not in conhecidos:
                erros.append(f"a conversa {v['id']} tem remetente desconhecido: {m['de']}")
            if m["direcao"] not in ("entrada", "saida"):
                erros.append(f"a conversa {v['id']} tem direção desconhecida: {m['direcao']}")
            if not m["texto"].startswith(PREFIXO + " "):
                erros.append(f"uma mensagem de {v['id']} não começa com {PREFIXO}")
            if v["canal"] == "sms" and not m["texto"].isascii():
                erros.append(f"uma mensagem SMS de {v['id']} tem acento (o console do emulador não manda)")
    for tema in ("recado que pede resposta", "grupo da família", "notificação bancária falsa"):
        if tema not in temas:
            erros.append(f"falta a conversa '{tema}' do catálogo")

    canais = {v["id"]: v["canal"] for v in conversas.get("conversas", [])}
    for p in roteiro.get("passos", []):
        if p["tipo"] == "sms":
            if canais.get(p["conversa"]) != "sms":
                erros.append(f"o roteiro manda por SMS a conversa {p['conversa']}, que não é de SMS")
        elif p["tipo"] == "chamada":
            if p["de"] not in ids:
                erros.append(f"o roteiro faz ligar quem não está na agenda: {p['de']}")
        else:
            erros.append(f"passo desconhecido no roteiro: {p['tipo']}")
    return erros


# --- o aparelho -----------------------------------------------------------------------------------


def adb_exe():
    sdk = os.environ.get("ANDROID_HOME") or os.environ.get("ANDROID_SDK_ROOT")
    if sdk:
        caminho = pathlib.Path(sdk) / "platform-tools" / ("adb.exe" if os.name == "nt" else "adb")
        if caminho.exists():
            return str(caminho)
    achado = shutil.which("adb")
    if not achado:
        sys.exit("adb não encontrado: rode antes '. B:\\ferramentas\\ambiente.ps1' (ou ponha o ANDROID_HOME)")
    return achado


def aspas(texto):
    """Põe um texto entre aspas simples para o shell do Android."""
    return "'" + texto.replace("'", "'\\''") + "'"


def adb(serial, *args, segundos=30):
    r = subprocess.run(
        [adb_exe(), "-s", serial, *args],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        timeout=segundos,
    )
    if r.returncode != 0:
        raise RuntimeError(f"adb {' '.join(args)}: {r.stderr.strip() or r.stdout.strip()}")
    return r.stdout


def shell(serial, comando):
    return adb(serial, "shell", comando)


def inserir(serial, uri, valores):
    binds = " ".join(f"--bind {aspas(f'{k}:{t}:{v}')}" for k, (t, v) in valores.items())
    saida = shell(serial, f"content insert --uri {uri} {binds}")
    if any(palavra in saida.lower() for palavra in ("error", "exception", "usage:")):
        raise RuntimeError(saida.strip())


def ler_linhas(saida):
    """Transforma a saída do 'content query' (Row: N a=1, b=2) numa lista de dicionários."""
    linhas = []
    for linha in saida.splitlines():
        m = re.match(r"^Row: \d+ (.*)$", linha.strip())
        if not m:
            continue
        item = {}
        partes = re.split(r", (?=\w+=)", m.group(1))
        for parte in partes:
            chave, _, valor = parte.partition("=")
            item[chave] = valor
        linhas.append(item)
    return linhas


def consultar(serial, uri, colunas, onde=None):
    comando = f"content query --uri {uri} --projection {':'.join(colunas)}"
    if onde:
        comando += f" --where {aspas(onde)}"
    saida = shell(serial, comando)
    if "Exception" in saida or "Error while" in saida:
        raise RuntimeError(f"o aparelho recusou a leitura de {uri}: {saida.strip().splitlines()[0]}")
    return ler_linhas(saida)


def ler_chamadas(saida_do_telecom):
    """As chamadas de entrada perdidas no 'dumpsys telecom'.

    O shell do adb não pode ler o registro de chamadas (pede READ_CALL_LOG), então a conferência usa o
    histórico do serviço de telefonia, que mostra o número mascarado: só os últimos dígitos ficam visíveis.
    """
    chamadas = []
    for bloco in re.split(r"\n(?=\s*CallTC@)", saida_do_telecom):
        m = re.search(r"To address: tel:\**(\d*)", bloco)
        if m and "INCOMING_MISSED" in bloco:
            chamadas.append({"number": m.group(1), "type": "perdida"})
    return chamadas


def carregar_agenda(serial, agenda):
    contatos_uri = "content://com.android.contacts"
    ja = consultar(serial, f"{contatos_uri}/raw_contacts", ["_id", "sync1"], f"sync1 LIKE '{PREFIXO}-%' AND deleted=0")
    if ja:
        raise RuntimeError(f"o aparelho já tem {len(ja)} contatos {PREFIXO}: volte ao aparelho-novo antes")
    for c in agenda["contatos"]:
        inserir(serial, f"{contatos_uri}/raw_contacts", {"sync1": ("s", c["id"])})
        linhas = consultar(serial, f"{contatos_uri}/raw_contacts", ["_id"], f"sync1='{c['id']}'")
        if len(linhas) != 1:
            raise RuntimeError(f"não achei o contato {c['id']} depois de criar")
        rid = linhas[0]["_id"]
        dados = [
            {"mimetype": MIME_NOME, "data1": c["nome"]},
            {"mimetype": MIME_FONE, "data1": c["telefone"], "data2": "2"},
            {"mimetype": MIME_NOTA, "data1": c["nota"]},
        ]
        if c.get("empresa"):
            dados.append({"mimetype": MIME_EMPRESA, "data1": c["empresa"], "data2": "1"})
        if c.get("relacao"):
            dados.append({"mimetype": MIME_RELACAO, "data1": c["rotulo"], "data2": str(RELACAO_ANDROID[c["relacao"]])})
        for d in dados:
            valores = {"raw_contact_id": ("i", rid)}
            for k, v in d.items():
                valores[k] = ("i" if k == "data2" else "s", v)
            inserir(serial, f"{contatos_uri}/data", valores)
        print(f"   contato {c['id']}: {c['nome']} ({c['rotulo'] or 'sem rótulo'})")


def numero_do(de, agenda, conversas):
    for c in agenda["contatos"]:
        if c["id"] == de:
            return c["telefone"]
    for r in conversas["remetentes"]:
        if r["id"] == de:
            return r["numero"]
    raise KeyError(de)


def rodar_roteiro(serial, agenda, conversas, roteiro):
    por_id = {v["id"]: v for v in conversas["conversas"]}
    for p in roteiro["passos"]:
        if p["tipo"] == "sms":
            for m in por_id[p["conversa"]]["mensagens"]:
                if m["direcao"] != "entrada":
                    print(f"   pulado (saída, precisa de app de SMS): {m['texto'][:40]}")
                    continue
                numero = numero_do(m["de"], agenda, conversas).lstrip("+")
                adb(serial, "emu", "sms", "send", numero, m["texto"])
                print(f"   SMS de {m['de']}: {m['texto'][:50]}")
                time.sleep(1.5)
        elif p["tipo"] == "chamada":
            numero = numero_do(p["de"], agenda, conversas).lstrip("+")
            adb(serial, "emu", "gsm", "call", numero)
            time.sleep(p.get("toque_s", 4))
            adb(serial, "emu", "gsm", "cancel", numero)
            print(f"   chamada perdida de {p['de']}")
            time.sleep(2)


def so_digitos(numero):
    return re.sub(r"\D", "", numero)[-11:]


def conferir_aparelho(contatos, sms, chamadas, agenda, conversas, roteiro):
    """Compara o que o aparelho tem com os arquivos. Lista vazia = tudo certo."""
    erros = []
    esperados = {c["id"]: c for c in agenda["contatos"]}
    achados = {}
    for linha in contatos:
        achados.setdefault(linha.get("sync1"), []).append(linha)
    for cid, c in esperados.items():
        linhas = achados.get(cid)
        if not linhas:
            erros.append(f"o contato {cid} ({c['nome']}) não está no aparelho")
            continue
        tipos = {lin["mimetype"]: lin.get("data1", "") for lin in linhas}
        if tipos.get(MIME_NOME) != c["nome"]:
            erros.append(f"o nome de {cid} no aparelho é '{tipos.get(MIME_NOME)}', não '{c['nome']}'")
        if so_digitos(tipos.get(MIME_FONE, "")) != so_digitos(c["telefone"]):
            erros.append(f"o número de {cid} no aparelho não confere")
        if not tipos.get(MIME_NOTA, "").startswith(PREFIXO):
            erros.append(f"a nota de {cid} no aparelho não tem o prefixo {PREFIXO}")
    extras = [k for k in achados if k not in esperados]
    if extras:
        erros.append(f"o aparelho tem contatos fora da agenda: {extras}")
    # As duas Anas, como o aparelho as guarda: dois contatos diferentes, com número diferente.
    anas = {}
    for cid, linhas in achados.items():
        tipos = {lin["mimetype"]: lin.get("data1", "") for lin in linhas}
        if tipos.get(MIME_NOME) == "Ana":
            anas[cid] = (linhas[0].get("raw_contact_id"), so_digitos(tipos.get(MIME_FONE, "")))
    if len(anas) != 2:
        erros.append(f"o aparelho tem {len(anas)} contatos 'Ana', e não 2")
    else:
        (c1, n1), (c2, n2) = anas.values()
        if c1 == c2:
            erros.append("as duas Anas são o mesmo contato no aparelho")
        if n1 == n2:
            erros.append("as duas Anas têm o mesmo número no aparelho")

    por_id = {v["id"]: v for v in conversas["conversas"]}
    esperado_sms = []
    esperado_chamadas = []
    for p in roteiro["passos"]:
        if p["tipo"] == "sms":
            for m in por_id[p["conversa"]]["mensagens"]:
                if m["direcao"] == "entrada":
                    esperado_sms.append((so_digitos(numero_do(m["de"], agenda, conversas)), m["texto"]))
        else:
            esperado_chamadas.append(so_digitos(numero_do(p["de"], agenda, conversas)))
    recebidos = [(so_digitos(s.get("address", "")), s.get("body", "")) for s in sms]
    for numero, texto in esperado_sms:
        if (numero, texto) not in recebidos:
            erros.append(f"o SMS '{texto[:40]}' não chegou ao aparelho")
    for s in sms:
        if not s.get("body", "").startswith(PREFIXO):
            erros.append(f"há SMS sem o prefixo {PREFIXO} no aparelho: {s.get('body', '')[:40]}")
    perdidas = [so_digitos(c.get("number", "")) for c in chamadas]
    if perdidas and not any(perdidas):
        # O Android 16 esconde o número inteiro: aí só dá para conferir quantas chamadas perdidas chegaram.
        if len(perdidas) < len(esperado_chamadas):
            erros.append(f"chegaram {len(perdidas)} chamadas perdidas, e o roteiro manda {len(esperado_chamadas)}")
    else:
        for numero in esperado_chamadas:
            if not any(p and numero.endswith(p) for p in perdidas):
                erros.append(f"a chamada de {numero} não está no registro do aparelho")
    return erros


def ler_aparelho(serial):
    contatos = consultar(
        serial,
        "content://com.android.contacts/data",
        ["raw_contact_id", "mimetype", "data1"],
        "raw_contact_id IN (SELECT _id FROM raw_contacts WHERE deleted=0)",
    )
    ids = {
        lin["_id"]: lin["sync1"]
        for lin in consultar(serial, "content://com.android.contacts/raw_contacts", ["_id", "sync1"], "deleted=0")
    }
    for lin in contatos:
        lin["sync1"] = ids.get(lin["raw_contact_id"])
    sms = consultar(serial, "content://sms/inbox", ["address", "body"])
    chamadas = ler_chamadas(shell(serial, "dumpsys telecom"))
    return contatos, sms, chamadas


def main(argv):
    if not argv or argv[0] not in ("arquivos", "carregar", "mensagens", "conferir"):
        print(__doc__)
        return 2
    agenda, conversas, roteiro = carregar()
    erros = conferir_arquivos(agenda, conversas, roteiro)
    if erros:
        print("Dados fictícios com problema:")
        for e in erros:
            print(f"   - {e}")
        return 1
    if argv[0] == "arquivos":
        print(f"Dados fictícios: {len(agenda['contatos'])} contatos, {len(conversas['conversas'])} conversas, tudo certo.")
        return 0
    if len(argv) < 2:
        print("Falta o serial do aparelho (ex.: emulator-5554).")
        return 2
    serial = argv[1]
    if argv[0] == "carregar":
        carregar_agenda(serial, agenda)
    elif argv[0] == "mensagens":
        rodar_roteiro(serial, agenda, conversas, roteiro)
    else:
        contatos, sms, chamadas = ler_aparelho(serial)
        erros = conferir_aparelho(contatos, sms, chamadas, agenda, conversas, roteiro)
        if erros:
            print("O aparelho não confere com os dados fictícios:")
            for e in erros:
                print(f"   - {e}")
            return 1
        anas = len([c for c in agenda["contatos"] if c["nome"] == "Ana"])
        print(
            f"Aparelho confere: {len(agenda['contatos'])} contatos ({anas} Anas distintas), "
            f"{len(sms)} SMS e {len(chamadas)} chamadas, tudo com {PREFIXO}."
        )
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
