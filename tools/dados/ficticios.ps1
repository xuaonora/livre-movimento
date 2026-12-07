# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
#
# Os dados fictícios do Livre Movimento (B3, 0.08.0) no emulador: a agenda (as duas Anas e os outros), os SMS
# e as chamadas de entrada. Os dados ficam em data/ficticios/; a lógica, em tools/dados/ficticios.py.
#
# Antes, neste terminal:  . <pasta das ferramentas>/ambiente.ps1   (liga o Android SDK e o ANDROID_AVD_HOME)
#
#   pwsh tools/dados/ficticios.ps1 tudo <perfil>        O COMANDO ÚNICO: volta ao aparelho-novo, carrega a agenda,
#                                                       manda os SMS e as chamadas, confere e salva 'agenda-carregada'
#   pwsh tools/dados/ficticios.ps1 arquivos             só confere os arquivos de data/ficticios/
#   pwsh tools/dados/ficticios.ps1 carregar <perfil>    só a agenda (o aparelho precisa estar sem ela)
#   pwsh tools/dados/ficticios.ps1 mensagens <perfil>   só o roteiro de SMS e chamadas
#   pwsh tools/dados/ficticios.ps1 conferir <perfil>    lê o aparelho e confere tudo (as duas Anas distintas)
#
# <perfil> é um dos perfis de tools/emuladores/perfis.toml (ex.: lm-android10-4gb). Liga um emulador por vez.

[CmdletBinding()]
param(
    [Parameter(Position = 0)]
    [ValidateSet('tudo', 'arquivos', 'carregar', 'mensagens', 'conferir')]
    [string]$Comando = 'arquivos',
    [Parameter(Position = 1)][string]$Perfil = ''
)

$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
$env:PYTHONIOENCODING = 'utf-8'
$env:PYTHONUNBUFFERED = '1'

$Raiz = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$Py = Join-Path $PSScriptRoot 'ficticios.py'
$Emu = Join-Path $Raiz 'tools/emuladores/emuladores.ps1'
$Snapshot = 'agenda-carregada'

function Parar([string]$Texto) { Write-Output "ERRO: $Texto"; exit 1 }

function Rodar-Py([string[]]$Argumentos) {
    & python $Py @Argumentos
    if ($LASTEXITCODE -ne 0) { Parar "python ficticios.py $($Argumentos -join ' ') falhou." }
}

function Serial([string]$Nome) {
    if (-not $Nome) { Parar 'diga o perfil (ex.: lm-android10-4gb).' }
    $toml = Join-Path $Raiz 'tools/emuladores/perfis.toml'
    $porta = & python -c "import sys,tomllib; print(tomllib.load(open(sys.argv[1],'rb'))['perfis'][sys.argv[2]]['porta'])" $toml $Nome 2>$null
    if ($LASTEXITCODE -ne 0 -or -not $porta) { Parar "perfil desconhecido: $Nome (veja tools/emuladores/perfis.toml)" }
    return "emulator-$($porta.Trim())"
}

function Emuladores([string[]]$Argumentos) {
    & pwsh -NoProfile -File $Emu @Argumentos
    if ($LASTEXITCODE -ne 0) { Parar "emuladores.ps1 $($Argumentos -join ' ') falhou." }
}

switch ($Comando) {
    'arquivos' { Rodar-Py @('arquivos') }
    'carregar' { Rodar-Py @('carregar', (Serial $Perfil)) }
    'mensagens' { Rodar-Py @('mensagens', (Serial $Perfil)) }
    'conferir' { Rodar-Py @('conferir', (Serial $Perfil)) }
    'tudo' {
        $s = Serial $Perfil
        $t0 = Get-Date
        Write-Output "1/5 Conferindo os arquivos"
        Rodar-Py @('arquivos')
        Write-Output "2/5 Voltando $Perfil ao aparelho novo"
        Emuladores @('limpar', $Perfil)
        Write-Output "3/5 Carregando a agenda"
        Rodar-Py @('carregar', $s)
        Write-Output "4/5 Mandando os SMS e as chamadas"
        Rodar-Py @('mensagens', $s)
        Write-Output "5/5 Conferindo o aparelho e salvando o snapshot '$Snapshot'"
        Rodar-Py @('conferir', $s)
        Emuladores @('salvar', $Perfil, $Snapshot)
        Write-Output "Pronto: $Perfil com a agenda e as conversas fictícias em $([int]((Get-Date) - $t0).TotalSeconds) s (snapshot '$Snapshot')."
    }
}
