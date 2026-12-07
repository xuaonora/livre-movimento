# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
#
# Os emuladores de referência do Livre Movimento (B2, 0.07.0): cria, liga, para e volta ao snapshot limpo
# os 4 perfis de tools/emuladores/perfis.toml (Android 10 e 16, com 4 GB e 16 GB).
#
# Antes, neste terminal:  . <pasta das ferramentas>/ambiente.ps1   (liga o Android SDK e o ANDROID_AVD_HOME)
#
#   pwsh tools/emuladores/emuladores.ps1 listar                       os perfis: criado? ligado? snapshots
#   pwsh tools/emuladores/emuladores.ps1 criar todos                  cria do zero o que falta, com o snapshot limpo
#   pwsh tools/emuladores/emuladores.ps1 criar <perfil> -Recriar      apaga e cria de novo
#   pwsh tools/emuladores/emuladores.ps1 subir <perfil> [snapshot]    liga no snapshot (o limpo, se não disser)
#   pwsh tools/emuladores/emuladores.ps1 limpar <perfil|todos>        volta ao snapshot limpo, com UM comando
#   pwsh tools/emuladores/emuladores.ps1 salvar <perfil> <nome>       guarda o estado de agora num snapshot
#   pwsh tools/emuladores/emuladores.ps1 parar <perfil|todos>         desliga
#   pwsh tools/emuladores/emuladores.ps1 apagar <perfil|todos>        desliga e apaga o emulador
#   pwsh tools/emuladores/emuladores.ps1 provar [perfil|todos]        mede o "pronto quando" da B2 (padrão: os 4)
#
# Opções: -Janela (mostra a tela do emulador), -Espera <segundos> (para ligar; padrão 300), -Forcar (deixa
# regravar o snapshot limpo com "salvar").
# O emulador liga sempre sem gravar o estado ao desligar (-no-snapshot-save): o snapshot limpo só muda pelo
# "criar" ou pelo "salvar ... -Forcar". Os registros de cada ligação ficam em $ANDROID_AVD_HOME/registros/.
# Nunca liga dois perfis de 16 GB juntos (a máquina do projeto tem 16 GB).

[CmdletBinding()]
param(
    [Parameter(Position = 0)]
    [ValidateSet('listar', 'criar', 'subir', 'limpar', 'salvar', 'parar', 'apagar', 'provar')]
    [string]$Comando = 'listar',
    [Parameter(Position = 1)][string]$Perfil = '',
    [Parameter(Position = 2)][string]$Snapshot = '',
    [switch]$Recriar,
    [switch]$Janela,
    [switch]$Forcar,
    [int]$Espera = 300
)

$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
$env:PYTHONIOENCODING = 'utf-8'

$Raiz = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)

function Info([string]$Texto) { Write-Output "   $Texto" }
$Script:LigadosAgora = @()   # os perfis que este comando ligou: um erro desliga todos antes de sair

function Parar([string]$Texto) {
    # Direto no terminal: a mensagem aparece mesmo dentro de uma função que devolve valor.
    [Console]::Out.WriteLine("ERRO: $Texto")
    foreach ($n in $Script:LigadosAgora) {
        [Console]::Out.WriteLine("   desligando o $n, que este comando ligou")
        $null = Adb $n @('emu', 'kill') 20
    }
    exit 1
}

# --- Perfis e ferramentas ---

$python = if (Get-Command python -ErrorAction SilentlyContinue) { 'python' } else { 'python3' }
$json = & $python (Join-Path $Raiz 'tools/emuladores/perfis.py') --json
if ($LASTEXITCODE) { Write-Output $json; Parar 'o tools/emuladores/perfis.toml tem problemas (veja acima).' }
$Dados = $json | ConvertFrom-Json -AsHashtable
$Comum = $Dados.comum
$Perfis = $Dados.perfis
$Limpo = $Comum.snapshot_limpo

if (-not $env:ANDROID_AVD_HOME) {
    Parar 'falta o ANDROID_AVD_HOME (onde ficam os emuladores). Rode ". <pasta das ferramentas>/ambiente.ps1" neste terminal.'
}
$PastaAvd = $env:ANDROID_AVD_HOME
$Sdk = if ($env:ANDROID_HOME) { $env:ANDROID_HOME } else { $env:ANDROID_SDK_ROOT }
$exe = if ($IsWindows) { '.exe' } else { '' }
$bat = if ($IsWindows) { '.bat' } else { '' }
$Emulador = if ($Sdk) { Join-Path $Sdk "emulator/emulator$exe" }
$Adb = if ($Sdk) { Join-Path $Sdk "platform-tools/adb$exe" }

function Precisa-Do-Sdk {
    if (-not $Sdk) { Parar 'falta o ANDROID_HOME. Rode ". <pasta das ferramentas>/ambiente.ps1" neste terminal.' }
    foreach ($f in $Emulador, $Adb) {
        if (-not (Test-Path -LiteralPath $f)) { Parar "não achei $f. Siga o guia de instalação (docs/guias/instalacao.md)." }
    }
}

function Ferramenta-Cmdline([string]$Nome) {
    $versao = (& $python (Join-Path $Raiz 'tools/ambiente/versoes.py') --json | ConvertFrom-Json).android.cmdline_tools
    $f = Join-Path $Sdk "cmdline-tools/$versao/bin/$Nome$bat"
    if (-not (Test-Path -LiteralPath $f)) { Parar "não achei $f (cmdline-tools $versao). Siga o guia de instalação." }
    return $f
}

function Rodar-Cmdline([string]$Nome, [string]$Argumentos, [string]$Entrada = '') {
    # O sdkmanager e o avdmanager do Windows (.bat) cortam o nome do pacote no ";" quando chamados pelo
    # PowerShell (achado da B1); pelo cmd o nome chega inteiro.
    $f = Ferramenta-Cmdline $Nome
    if ($IsWindows) {
        $linha = if ($Entrada) { "echo $Entrada| `"$f`" $Argumentos" } else { "`"$f`" $Argumentos" }
        $saida = & cmd /c "$linha 2>&1"
    } else {
        $saida = if ($Entrada) { $Entrada | & sh -c "`"$f`" $Argumentos 2>&1" } else { & sh -c "`"$f`" $Argumentos 2>&1" }
    }
    return [pscustomobject]@{ Codigo = $LASTEXITCODE; Saida = ($saida -join "`n") }
}

function Escolher([string]$Nome, [switch]$AceitaTodos) {
    if ($AceitaTodos -and ($Nome -eq 'todos' -or -not $Nome)) { return @($Perfis.Keys | Sort-Object) }
    if (-not $Nome) { Parar "diga o perfil: $(($Perfis.Keys | Sort-Object) -join ', ')$(if ($AceitaTodos) { ' ou todos' })" }
    if (-not $Perfis.ContainsKey($Nome)) {
        Parar "perfil '$Nome' não existe. Perfis: $(($Perfis.Keys | Sort-Object) -join ', ')"
    }
    return @($Nome)
}

function Serial([string]$Nome) { return "emulator-$($Perfis[$Nome].porta)" }
function Pasta-Do-Perfil([string]$Nome) { return Join-Path $PastaAvd "$Nome.avd" }
function Criado([string]$Nome) { return Test-Path -LiteralPath (Join-Path $PastaAvd "$Nome.ini") }

function Snapshots([string]$Nome) {
    $p = Join-Path (Pasta-Do-Perfil $Nome) 'snapshots'
    if (-not (Test-Path -LiteralPath $p)) { return @() }
    return @(Get-ChildItem -LiteralPath $p -Directory | Where-Object { $_.Name -ne 'default_boot' } | ForEach-Object Name | Sort-Object)
}

# --- adb com tempo-limite (um adb preso não pode travar o script) ---

function Adb([string]$Nome, [string[]]$Argumentos, [int]$Segundos = 20) {
    if (-not $Adb -or -not (Test-Path -LiteralPath $Adb)) { return $null }
    $tmp = [System.IO.Path]::GetTempFileName()
    $err = [System.IO.Path]::GetTempFileName()
    try {
        $lista = if ($Nome) { @('-s', (Serial $Nome)) + $Argumentos } else { $Argumentos }
        $p = Start-Process -FilePath $Adb -ArgumentList $lista -RedirectStandardOutput $tmp -RedirectStandardError $err -PassThru -NoNewWindow
        if (-not $p.WaitForExit($Segundos * 1000)) { try { $p.Kill() } catch { $null = $_ }; return $null }
        return ((Get-Content -LiteralPath $tmp -Raw) + '').Trim()
    } finally {
        Remove-Item -LiteralPath $tmp, $err -ErrorAction SilentlyContinue
    }
}

function Ligado([string]$Nome) {
    $lista = Adb '' @('devices') 10
    if (-not $lista) { return $false }
    return [bool]($lista -split "`n" | Where-Object { $_ -match "^$([regex]::Escape((Serial $Nome)))\s+device\s*$" })
}

function Processo-Do-Perfil([string]$Nome) {
    # O processo do emulador deste perfil (para saber se ainda está desligando).
    $marca = "-avd $Nome "
    if ($IsWindows) {
        return @(Get-CimInstance Win32_Process -Filter "Name like 'qemu-system%' or Name = 'emulator.exe'" |
                Where-Object { "$($_.CommandLine) ".Contains($marca) })
    }
    return @(& ps -eo pid=,args= | Where-Object { "$_ ".Contains($marca) })
}

function Esperar-Pronto([string]$Nome, [int]$Segundos, $Processo = $null) {
    # Pronto = o Android terminou de ligar e o serviço de ajustes responde (sem ele, "settings" falha).
    $t0 = Get-Date
    while (((Get-Date) - $t0).TotalSeconds -lt $Segundos) {
        Start-Sleep -Seconds 3
        # O emulator.exe só dá a partida: quem roda o Android é o qemu. Fechou mesmo se nenhum dos dois ficou.
        if ($Processo -and $Processo.HasExited -and -not (Processo-Do-Perfil $Nome)) { return -2 }
        $b = Adb $Nome @('shell', 'getprop sys.boot_completed') 10
        if ($b -eq '1') {
            $s = Adb $Nome @('shell', 'service check settings') 10
            if ($s -and $s -notmatch 'not found') { return [int]((Get-Date) - $t0).TotalSeconds }
        }
    }
    return -1
}

function Esperar-Desligar([string]$Nome, [int]$Segundos = 90) {
    $t0 = Get-Date
    while (((Get-Date) - $t0).TotalSeconds -lt $Segundos) {
        if (-not (Processo-Do-Perfil $Nome)) { return $true }
        Start-Sleep -Seconds 2
    }
    return $false
}

function Falta-Memoria([string]$Nome) {
    # No Windows, o emulador reserva toda a memória do perfil de uma vez na memória virtual (RAM + arquivo de
    # paginação). Se não couber, ele fecha calado logo ao ligar (achado da B2): melhor avisar antes.
    if (-not $IsWindows) { return $null }
    $so = Get-CimInstance Win32_OperatingSystem
    # O perfil precisa de um computador com a memória dele e mais 4 GB para o Windows e os programas. Num
    # computador de 16 GB, o Android 16 de 16 GB esgotou a RAM ao ligar (achado da B2): não se arrisca.
    $total = [math]::Round($so.TotalVisibleMemorySize / 1MB, 1)
    $minimo = [math]::Ceiling($Perfis[$Nome].memoria_mb / 1024 + 4)
    if ($total -lt $minimo) {
        return "o $Nome precisa de um computador com pelo menos $minimo GB de RAM, e este tem $total GB (com menos, o computador pode travar)"
    }
    $precisa = [math]::Ceiling($Perfis[$Nome].memoria_mb / 1024 + 1.5)
    $livre = [math]::Round($so.FreeVirtualMemory / 1MB, 1)
    if ($livre -ge $precisa) { return $null }
    return "o $Nome precisa de uns $precisa GB livres na memória virtual do Windows (RAM + arquivo de paginação), e há $livre GB"
}

function Falta-RAM-Para-Snapshot([string]$Nome) {
    # Voltar a um snapshot carrega a memória inteira do perfil na RAM do computador de uma vez. Se ela não
    # couber, o computador fica sem RAM e pode travar de vez (achado da B2: com 16 GB, a RAM livre caiu a
    # 0,1 GB). Conta a RAM livre mais a que o próprio emulador do perfil já ocupa, se estiver ligado.
    if (-not $IsWindows) { return $null }
    $precisa = [math]::Ceiling($Perfis[$Nome].memoria_mb / 1024 + 1)
    $livre = (Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory / 1MB
    foreach ($p in Processo-Do-Perfil $Nome) {
        $livre += ((Get-Process -Id $p.ProcessId -ErrorAction SilentlyContinue).WorkingSet64 / 1GB)
    }
    $livre = [math]::Round($livre, 1)
    if ($livre -ge $precisa) { return $null }
    return "voltar o $Nome a um snapshot precisa de uns $precisa GB de RAM livres no computador, e há $livre GB (com menos, o computador pode travar)"
}

function Conferir-RAM-Para-Snapshot([string]$Nome) {
    $falta = Falta-RAM-Para-Snapshot $Nome
    if ($falta) { Parar "$falta. Feche programas, ou use um perfil com menos memória (veja docs/guias/limites-do-emulador.md)." }
}

function Conferir-Memoria-Livre([string]$Nome) {
    $falta = Falta-Memoria $Nome
    if ($falta) { Parar "$falta. Feche programas ou aumente o arquivo de paginação (veja docs/guias/limites-do-emulador.md)." }
    # A máquina do projeto tem 16 GB: dois perfis de 16 GB juntos não cabem.
    if ($Perfis[$Nome].memoria_mb -lt 16384) { return }
    foreach ($outro in $Perfis.Keys) {
        if ($outro -ne $Nome -and $Perfis[$outro].memoria_mb -ge 16384 -and (Ligado $outro)) {
            Parar "o perfil $outro (16 GB) está ligado. Desligue antes: pwsh tools/emuladores/emuladores.ps1 parar $outro"
        }
    }
}

function Ligar([string]$Nome, [string[]]$Extra) {
    # Sempre com janela: o Android 10 trava sem janela nesta versão do emulador (achado da B2). Sem -Janela,
    # a janela existe, mas fica escondida (-qt-hide-window).
    Conferir-Memoria-Livre $Nome
    $null = Adb '' @('start-server') 30
    $registros = Join-Path $PastaAvd 'registros'
    New-Item -ItemType Directory -Force -Path $registros | Out-Null
    $janela = if ($Janela) { @() } else { @('-qt-hide-window') }
    # Sem estatísticas de uso e sem relatório de falha para o Google: nada sai do computador (ADR-0002).
    $lista = @('-avd', $Nome, '-port', "$($Perfis[$Nome].porta)", '-no-audio', '-no-boot-anim', '-no-snapshot-save',
        '-no-metrics', '-crash-report-mode', 'never') + $janela +
        @($Perfis[$Nome].opcoes) + $Extra
    $proc = Start-Process -FilePath $Emulador -ArgumentList $lista -PassThru -NoNewWindow `
        -RedirectStandardOutput (Join-Path $registros "$Nome.log") -RedirectStandardError (Join-Path $registros "$Nome.erro.log")
    $Script:LigadosAgora += $Nome
    $s = Esperar-Pronto $Nome $Espera $proc
    if ($s -eq -2) { Parar "o emulador do $Nome fechou sozinho ao ligar. Veja $(Join-Path $registros "$Nome.log")" }
    if ($s -lt 0) {
        Parar "o $Nome não terminou de ligar em $Espera s. Veja $(Join-Path $registros "$Nome.log")"
    }
    return $s
}

function Desligar([string]$Nome) {
    if (Ligado $Nome) { $null = Adb $Nome @('emu', 'kill') 20 }
    $Script:LigadosAgora = @($Script:LigadosAgora | Where-Object { $_ -ne $Nome })
    if (-not (Esperar-Desligar $Nome)) { Parar "o $Nome não desligou em 90 s." }
}

# --- Comandos ---

function Cmd-Listar {
    Write-Output "Emuladores de referência (em $PastaAvd)"
    Write-Output ''
    Write-Output ('{0,-19} {1,-8} {2,-8} {3,-7} {4,-7} {5}' -f 'Perfil', 'Android', 'Memória', 'Criado', 'Ligado', 'Snapshots')
    foreach ($n in $Perfis.Keys | Sort-Object) {
        $p = $Perfis[$n]
        $android = @{ 29 = '10'; 36 = '16' }[[int]$p.api]
        if (-not $android) { $android = "API $($p.api)" }
        $criado = if (Criado $n) { 'sim' } else { 'não' }
        $ligado = if ((Criado $n) -and (Ligado $n)) { (Serial $n) } else { 'não' }
        $snaps = (Snapshots $n) -join ', '
        Write-Output ('{0,-19} {1,-8} {2,-8} {3,-7} {4,-7} {5}' -f $n, $android, "$([int]($p.memoria_mb / 1024)) GB", $criado, $ligado, $snaps)
    }
}

function Garantir-Imagem([string]$Nome) {
    $p = $Perfis[$Nome]
    $partes = $p.pacote -split ';'
    $props = Join-Path $Sdk (Join-Path 'system-images' (Join-Path $partes[1] (Join-Path $partes[2] (Join-Path $partes[3] 'source.properties'))))
    if (-not (Test-Path -LiteralPath $props)) {
        Info "instalando a imagem $($p.pacote) (do site do Google; uns 1 a 2 GB)"
        $r = Rodar-Cmdline 'sdkmanager' "`"$($p.pacote)`""
        if ($r.Codigo -or -not (Test-Path -LiteralPath $props)) { Write-Output $r.Saida; Parar "não consegui instalar $($p.pacote)." }
    }
    $rev = (Get-Content -LiteralPath $props | Where-Object { $_ -match '^Pkg.Revision=' }) -replace '^Pkg.Revision=', ''
    if ([int]($rev -split '\.')[0] -ne [int]$p.revisao) {
        Write-Output "   [aviso] a imagem instalada de $($p.pacote) é a revisão $rev; o versoes.toml diz $($p.revisao). O Google só entrega a mais nova: suba o número no versoes.toml numa subfase."
    }
}

function Lingua-Em-Uso([string]$Nome, [int]$Segundos = 60) {
    # "pt-BR" aparece como "-pt-rBR-" na configuração que o Android está usando. O -change-locale do emulador
    # só vale alguns segundos depois de o Android ligar, e o "am get-config" pode demorar a responder: tenta
    # por até $Segundos segundos.
    $l, $r = $Comum.lingua -split '-'
    $t0 = Get-Date
    while ($true) {
        if ((Adb $Nome @('shell', 'am get-config') 20) -match "-$l-r$r-") { return $true }
        if (((Get-Date) - $t0).TotalSeconds -ge $Segundos) { return $false }
        Start-Sleep -Seconds 5
    }
}

function Ajustar-Lingua-E-Fuso([string]$Nome) {
    # O -change-locale do emulador só funciona nas imagens sem a Play Store (precisa de root). Nas outras,
    # a língua vai nos ajustes do sistema e vale depois de reiniciar (achado da B2).
    if (-not (Lingua-Em-Uso $Nome)) {
        Info "pondo o aparelho em $($Comum.lingua) (reinicia uma vez)"
        $null = Adb $Nome @('shell', "settings put system system_locales $($Comum.lingua)")
        $null = Adb $Nome @('reboot') 30
        Start-Sleep -Seconds 10
        if ((Esperar-Pronto $Nome $Espera) -lt 0) { Parar "o $Nome não religou depois de trocar a língua." }
        if (-not (Lingua-Em-Uso $Nome)) { Parar "o $Nome não ficou em $($Comum.lingua)." }
    }
    $fuso = Adb $Nome @('shell', 'getprop persist.sys.timezone')
    if ($fuso -ne $Comum.fuso) { Parar "o fuso do $Nome é '$fuso', e não $($Comum.fuso)." }
    Info "em $($Comum.lingua), no fuso $($Comum.fuso)"
}

function Cmd-Criar {
    Precisa-Do-Sdk
    $pulados = @()
    foreach ($n in Escolher $Perfil -AceitaTodos) {
        Write-Output "== $n"
        if ((Criado $n) -and -not $Recriar) {
            if ((Snapshots $n) -contains $Limpo) { Info "já existe, com o snapshot '$Limpo' (para refazer: -Recriar)"; continue }
            Info "existe, mas sem o snapshot '$Limpo': vou recriar"
        }
        $falta = Falta-Memoria $n
        if ($falta) {
            # Não para os outros perfis: pula este e diz no fim.
            Info "pulado: $falta"
            $pulados += $n
            continue
        }
        $t0 = Get-Date
        if (Criado $n) {
            Desligar $n
            $null = Rodar-Cmdline 'avdmanager' "delete avd -n $n"
        }
        Garantir-Imagem $n
        $r = Rodar-Cmdline 'avdmanager' "create avd -n $n -k `"$($Perfis[$n].pacote)`" --force" 'no'
        if ($r.Codigo -or -not (Criado $n)) { Write-Output $r.Saida; Parar "o avdmanager não criou o $n." }
        & $python (Join-Path $Raiz 'tools/emuladores/perfis.py') aplicar $n (Join-Path (Pasta-Do-Perfil $n) 'config.ini')
        if ($LASTEXITCODE) { Parar "não consegui gravar o config.ini do $n." }
        Info 'ligando pela primeira vez (do zero, sem snapshot)'
        $s = Ligar $n @('-no-snapshot-load', '-change-locale', $Comum.lingua, '-timezone', $Comum.fuso)
        Info "ligou em $s s"
        Ajustar-Lingua-E-Fuso $n
        Info 'esperando o aparelho assentar'
        Start-Sleep -Seconds 20
        $null = Adb $n @('emu', 'avd', 'snapshot', 'save', $Limpo) 180
        if ((Snapshots $n) -notcontains $Limpo) { Parar "não consegui salvar o snapshot '$Limpo' do $n." }
        Desligar $n
        Info "pronto em $([int]((Get-Date) - $t0).TotalSeconds) s, com o snapshot '$Limpo'"
    }
    if ($pulados) {
        Write-Output ''
        Write-Output "Faltou memória para: $($pulados -join ', ') (o motivo de cada um está acima; veja docs/guias/limites-do-emulador.md)."
        exit 1
    }
}

function Cmd-Subir {
    $n = @(Escolher $Perfil)[0]
    Precisa-Do-Sdk
    $snap = if ($Snapshot) { $Snapshot } else { $Limpo }
    if (-not (Criado $n)) { Parar "o $n ainda não foi criado: pwsh tools/emuladores/emuladores.ps1 criar $n" }
    if ((Snapshots $n) -notcontains $snap) { Parar "o $n não tem o snapshot '$snap'. Tem: $((Snapshots $n) -join ', ')" }
    if (Ligado $n) { Info "$n já está ligado ($(Serial $n))"; return }
    Conferir-RAM-Para-Snapshot $n
    $s = Ligar $n @('-snapshot', $snap)
    Info "$n ligado em $s s, no snapshot '$snap' ($(Serial $n))"
}

function Cmd-Limpar {
    Precisa-Do-Sdk
    foreach ($n in Escolher $Perfil -AceitaTodos) {
        if (-not (Criado $n) -or (Snapshots $n) -notcontains $Limpo) {
            Parar "o $n não tem o snapshot '$Limpo': pwsh tools/emuladores/emuladores.ps1 criar $n"
        }
        Conferir-RAM-Para-Snapshot $n
        $t0 = Get-Date
        if (Ligado $n) {
            $r = Adb $n @('emu', 'avd', 'snapshot', 'load', $Limpo) 180
            if ($r -notmatch 'OK') { Parar "o $n não voltou ao snapshot '$Limpo': $r" }
            if ((Esperar-Pronto $n 120) -lt 0) { Parar "o $n não respondeu depois de voltar ao snapshot." }
        } else {
            $null = Ligar $n @('-snapshot', $Limpo)
        }
        Info "$n de volta ao '$Limpo' em $([int]((Get-Date) - $t0).TotalSeconds) s ($(Serial $n))"
    }
}

function Cmd-Salvar {
    $n = @(Escolher $Perfil)[0]
    if ($Snapshot -notmatch '^[a-z0-9]+(-[a-z0-9]+)*$') {
        Parar "diga o nome do snapshot, só com letras minúsculas, números e hífens (ex.: $($Comum.snapshots_reservados[0]))"
    }
    if ($Snapshot -eq $Limpo -and -not $Forcar) {
        Parar "'$Limpo' é o snapshot limpo: só se regrava com -Forcar (ou com: criar $n -Recriar)."
    }
    Precisa-Do-Sdk
    if (-not (Ligado $n)) { Parar "o $n não está ligado: pwsh tools/emuladores/emuladores.ps1 subir $n" }
    $r = Adb $n @('emu', 'avd', 'snapshot', 'save', $Snapshot) 180
    if ((Snapshots $n) -notcontains $Snapshot) { Parar "não consegui salvar '$Snapshot': $r" }
    Info "$n salvo no snapshot '$Snapshot'"
}

function Cmd-Parar {
    Precisa-Do-Sdk
    foreach ($n in Escolher $Perfil -AceitaTodos) {
        if ((Ligado $n) -or (Processo-Do-Perfil $n)) { Desligar $n; Info "$n desligado" }
    }
}

function Cmd-Apagar {
    Precisa-Do-Sdk
    foreach ($n in Escolher $Perfil -AceitaTodos) {
        if (-not (Criado $n)) { continue }
        Desligar $n
        $r = Rodar-Cmdline 'avdmanager' "delete avd -n $n"
        if (Criado $n) { Write-Output $r.Saida; Parar "não consegui apagar o $n." }
        Info "$n apagado"
    }
}

function Cmd-Provar {
    # O "pronto quando" da B2: liga cada perfil no snapshot limpo, confere a versão e a memória, suja o
    # aparelho (um arquivo e um ajuste), volta ao limpo com o "limpar" e confere que a sujeira sumiu.
    Precisa-Do-Sdk
    $linhas = @('| Perfil | Android (API) | Memória vista | Língua e fuso | Subiu em | Voltou ao limpo em | Arquivo sumiu | Ajuste voltou | Resultado |',
        '| --- | --- | --- | --- | --- | --- | --- | --- | --- |')
    $falhas = 0
    foreach ($n in Escolher $Perfil -AceitaTodos) {
        Write-Output "== $n"
        $motivo = if ((Snapshots $n) -notcontains $Limpo) { "não tem o snapshot '$Limpo' (rode 'criar $n')" } else { Falta-Memoria $n }
        if (-not $motivo) { $motivo = Falta-RAM-Para-Snapshot $n }
        if ($motivo) {
            Info "não deu para provar: $motivo"
            $linhas += "| $n | — | — | — | — | — | — | — | não provado: $motivo |"
            $falhas++
            continue
        }
        Desligar $n
        $t0 = Get-Date
        $null = Ligar $n @('-snapshot', $Limpo)
        $subiu = [int]((Get-Date) - $t0).TotalSeconds
        $api = Adb $n @('shell', 'getprop ro.build.version.sdk')
        $kb = [int64]((Adb $n @('shell', 'grep MemTotal /proc/meminfo')) -replace '[^0-9]', '')
        $gb = [math]::Round($kb / 1MB, 1)
        $local = (Lingua-Em-Uso $n 30) -and ((Adb $n @('shell', 'getprop persist.sys.timezone')) -eq $Comum.fuso)
        $antes = Adb $n @('shell', 'settings get system screen_off_timeout')
        $null = Adb $n @('shell', 'echo sujo > /sdcard/lm-sujo.txt; settings put system screen_off_timeout 12345')
        $sujo = (Adb $n @('shell', 'ls /sdcard/lm-sujo.txt 2>/dev/null; settings get system screen_off_timeout'))
        $t1 = Get-Date
        $r = Adb $n @('emu', 'avd', 'snapshot', 'load', $Limpo) 180
        $pronto = if ($r -match 'OK') { Esperar-Pronto $n 120 } else { -1 }
        $voltou = [int]((Get-Date) - $t1).TotalSeconds
        $arquivo = (Adb $n @('shell', 'ls /sdcard/lm-sujo.txt 2>/dev/null')) -eq ''
        $ajuste = (Adb $n @('shell', 'settings get system screen_off_timeout')) -eq $antes
        $esperada = [int]$Perfis[$n].api
        $ok = ($pronto -ge 0) -and $local -and ($sujo -match 'lm-sujo' -and $sujo -match '12345') -and $arquivo -and $ajuste -and ([int]$api -eq $esperada) -and
            ([math]::Abs($gb - $Perfis[$n].memoria_mb / 1024) -lt 0.5)
        if (-not $ok) { $falhas++ }
        $sim = @{ $true = 'sim'; $false = 'não' }
        $linhas += "| $n | $api | $gb GB | $($sim[$local]) | $subiu s | $voltou s | $($sim[$arquivo]) | $($sim[$ajuste]) | $(if ($ok) { 'passou' } else { 'falhou' }) |"
        Desligar $n
    }
    Write-Output ''
    $linhas | ForEach-Object { Write-Output $_ }
    Write-Output ''
    if ($falhas) { Write-Output "Resultado: $falhas perfil(s) não passaram."; exit 1 }
    Write-Output "Resultado: os perfis provados ($((Escolher $Perfil -AceitaTodos) -join ', ')) sobem do snapshot limpo e voltam a ele com um comando."
}

switch ($Comando) {
    'listar' { Cmd-Listar }
    'criar' { Cmd-Criar }
    'subir' { Cmd-Subir }
    'limpar' { Cmd-Limpar }
    'salvar' { Cmd-Salvar }
    'parar' { Cmd-Parar }
    'apagar' { Cmd-Apagar }
    'provar' { Cmd-Provar }
}
exit 0
