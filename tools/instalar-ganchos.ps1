# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
# Liga os ganchos do Livre Movimento (tools/ganchos/) no git desta máquina.
# Uso: pwsh tools/instalar-ganchos.ps1   (rode uma vez em cada cópia do repositório)
$ErrorActionPreference = 'Stop'
$raiz = git rev-parse --show-toplevel
git -C $raiz config core.hooksPath tools/ganchos
Write-Output "Ganchos ligados: o git agora usa tools/ganchos/ (barreira de commit e push barrado)."
