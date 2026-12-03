# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
# Liga os ganchos do Livre Movimento (tools/ganchos/) no git desta máquina.
# Uso: pwsh tools/instalar-ganchos.ps1   (rode uma vez em cada cópia do repositório)
# Roda o git de dentro da pasta do repositório (sem passar o caminho como texto): assim funciona também
# quando o caminho tem acento, como C:\Users\João.
$ErrorActionPreference = 'Stop'
Push-Location (Split-Path -Parent $PSScriptRoot)
try {
    git config core.hooksPath tools/ganchos
    if ($LASTEXITCODE -ne 0) { throw "O git não conseguiu ligar os ganchos (código $LASTEXITCODE)." }
    $ligado = git config core.hooksPath
    if ($ligado -ne 'tools/ganchos') { throw "Os ganchos não ficaram ligados (core.hooksPath = '$ligado')." }
    Write-Output "Ganchos ligados: o git agora usa tools/ganchos/ (barreira de commit, assinatura DCO e push barrado)."
} finally {
    Pop-Location
}
