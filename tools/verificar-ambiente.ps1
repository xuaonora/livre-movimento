# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
# Confere se esta máquina tem as ferramentas do Livre Movimento nas versões fixas (B1, 0.06.0).
# As versões vêm de tools/ambiente/versoes.toml. Não instala nada: diz o que falta e como corrigir.
# Para instalar o que falta, veja o guia docs/guias/instalacao.md (ou rode tools/ambiente/instalar.ps1).
#
# Uso:
#   pwsh tools/verificar-ambiente.ps1                    confere tudo
#   pwsh tools/verificar-ambiente.ps1 -Partes java,rust  só algumas partes
#   pwsh tools/verificar-ambiente.ps1 -SemAceleracao     não confere a aceleração do emulador
#                                                         (máquinas sem virtualização, como o macOS do CI)
#   Partes: sistema, basicas, python, java, android, emulador, rust, memoria
#
# Cada item sai como [ok], [aviso] (funciona, mas preste atenção) ou [falta] (precisa corrigir).
# Sai com código 1 se faltar alguma coisa.
[CmdletBinding()]
param(
    [string[]]$Partes,
    [switch]$SemAceleracao
)

$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
$env:PYTHONIOENCODING = 'utf-8'
$env:PYTHONDONTWRITEBYTECODE = '1'

$Raiz = Split-Path -Parent $PSScriptRoot
$Guia = 'docs/guias/instalacao.md'
$Resultados = [System.Collections.Generic.List[object]]::new()

function Anotar([string]$Estado, [string]$Item, [string]$Detalhe, [string]$Corrigir = '') {
    $Resultados.Add([pscustomobject]@{ Estado = $Estado; Item = $Item; Detalhe = $Detalhe; Corrigir = $Corrigir })
}

function Ler-Propriedade([string]$Arquivo, [string]$Chave) {
    # Lê "Chave=valor" (source.properties do Android) ou 'CHAVE="valor"' (release do JDK).
    if (-not (Test-Path -LiteralPath $Arquivo)) { return $null }
    foreach ($linha in Get-Content -LiteralPath $Arquivo -Encoding utf8) {
        if ($linha -match "^\s*$([regex]::Escape($Chave))\s*=\s*`"?([^`"]*)`"?\s*$") { return $Matches[1].Trim() }
    }
    return $null
}

function Rodar([string]$Programa, [string[]]$Argumentos) {
    try {
        $saida = & $Programa @Argumentos 2>&1 | ForEach-Object { "$_" }
        return @{ Codigo = $LASTEXITCODE; Saida = ($saida -join "`n") }
    } catch {
        return @{ Codigo = 127; Saida = "$_" }
    }
}

function Sistema-Atual {
    $arq = [System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture.ToString().ToLower()
    $arq = @{ x64 = 'x64'; arm64 = 'arm64' }[$arq]
    $so = if ($IsWindows) { 'windows' } elseif ($IsMacOS) { 'macos' } elseif ($IsLinux) { 'linux' } else { 'desconhecido' }
    return "$so-$arq"
}

# --- As partes ---

function Parte-Sistema($V) {
    $s = Sistema-Atual
    $atendidos = @($V.jdk.arquivos.PSObject.Properties.Name)
    if ($atendidos -contains $s) { Anotar 'ok' 'Sistema' $s }
    else { Anotar 'falta' 'Sistema' "$s não é atendido" "Use um destes: $($atendidos -join ', ')." }
}

function Parte-Basicas($V) {
    $git = Get-Command git -ErrorAction SilentlyContinue
    if ($git) { Anotar 'ok' 'git' ((Rodar 'git' @('--version')).Saida) }
    else { Anotar 'falta' 'git' 'não encontrado' "Instale o git (passo 1 do guia, $Guia)." }

    $pwsh = $PSVersionTable.PSVersion
    if ($pwsh.Major -ge 7) { Anotar 'ok' 'PowerShell' "$pwsh" }
    else { Anotar 'falta' 'PowerShell' "$pwsh" 'Rode com o PowerShell 7 (pwsh), não com o Windows PowerShell 5.' }
}

function Parte-Python($V) {
    $quer = $V.python.versao
    $r = Rodar 'python' @('-c', 'import sys; print("%d.%d.%d" % sys.version_info[:3])')
    if ($r.Codigo -ne 0) { Anotar 'falta' 'Python' 'não encontrado' "Instale o Python $quer (passo 1 do guia)."; return }
    $tem = $r.Saida.Trim()
    if ($tem -eq $quer -or $tem.StartsWith("$quer.")) { Anotar 'ok' 'Python' $tem }
    else { Anotar 'falta' 'Python' "$tem (o projeto usa $quer)" "Instale o Python $quer e deixe-o primeiro no caminho (PATH)." }

    foreach ($p in $V.python.pacotes.PSObject.Properties) {
        $r = Rodar 'python' @('-m', $p.Name, '--version')
        $tem = [regex]::Match($r.Saida, '\d+\.\d+\.\d+').Value
        if ($r.Codigo -eq 0 -and $tem -eq $p.Value) { Anotar 'ok' "Python: $($p.Name)" $tem }
        else {
            $achado = if ($tem) { "$tem (o projeto usa $($p.Value))" } else { 'não instalado' }
            Anotar 'falta' "Python: $($p.Name)" $achado "python -m pip install `"$($p.Name)==$($p.Value)`""
        }
    }
}

function Parte-Java($V) {
    $quer = $V.jdk.versao
    if (-not $env:JAVA_HOME) {
        Anotar 'falta' 'JDK (JAVA_HOME)' 'JAVA_HOME não está definido' "Aponte o JAVA_HOME para o JDK $quer (passo 3 do guia)."
        return
    }
    $tem = Ler-Propriedade (Join-Path $env:JAVA_HOME 'release') 'SEMANTIC_VERSION'
    if (-not $tem) { $tem = Ler-Propriedade (Join-Path $env:JAVA_HOME 'release') 'JAVA_VERSION' }
    if (-not $tem) {
        Anotar 'falta' 'JDK (JAVA_HOME)' "não há um JDK em $env:JAVA_HOME" "Aponte o JAVA_HOME para o JDK $quer (passo 3 do guia)."
        return
    }
    $implementador = Ler-Propriedade (Join-Path $env:JAVA_HOME 'release') 'IMPLEMENTOR'
    if ($tem -ne $quer) {
        Anotar 'falta' 'JDK (JAVA_HOME)' "$tem em $env:JAVA_HOME (o projeto usa $quer)" "Instale o JDK $quer e aponte o JAVA_HOME para ele (passo 3 do guia)."
        return
    }
    Anotar 'ok' 'JDK (JAVA_HOME)' "$tem ($implementador)"

    # O gradlew usa o JAVA_HOME; o "java" do caminho só importa para quem roda java à mão.
    $java = Get-Command java -ErrorAction SilentlyContinue
    $nosso = [System.IO.Path]::GetFullPath((Join-Path $env:JAVA_HOME 'bin'))
    if (-not $java) {
        Anotar 'aviso' 'java do caminho (PATH)' 'não há java no caminho' "Ponha $nosso no começo do PATH (o guia mostra como)."
    } elseif (-not ([System.IO.Path]::GetDirectoryName($java.Source)).StartsWith($nosso, [StringComparison]::OrdinalIgnoreCase)) {
        Anotar 'aviso' 'java do caminho (PATH)' "o primeiro java do caminho é outro: $($java.Source)" "O Gradle usa o JAVA_HOME e funciona; para o java à mão ser o mesmo, ponha $nosso no começo do PATH."
    } else {
        Anotar 'ok' 'java do caminho (PATH)' $java.Source
    }
}

function Pasta-Sdk {
    foreach ($v in @($env:ANDROID_HOME, $env:ANDROID_SDK_ROOT)) { if ($v) { return $v } }
    return $null
}

function Comando-Sdkmanager([string]$Pacote) {
    # No PowerShell do Windows, o sdkmanager.bat corta o nome no ";" se ele não for entre aspas duplas.
    $id = if ($IsWindows) { "'`"$Pacote`"'" } else { "`"$Pacote`"" }
    return "rode de novo o tools/ambiente/instalar.ps1, ou: sdkmanager $id"
}

function Pasta-CmdlineTools([string]$Sdk, [string]$Versao) {
    # O sdkmanager põe a versão fixa em cmdline-tools/<versão>; a primeira instalação, à mão, fica em latest.
    foreach ($pasta in @($Versao, 'latest')) {
        $arquivo = Join-Path $Sdk "cmdline-tools/$pasta/source.properties"
        if ((Ler-Propriedade $arquivo 'Pkg.Revision') -eq $Versao) { return $arquivo }
    }
    return (Join-Path $Sdk 'cmdline-tools/latest/source.properties')
}

function Parte-Android($V) {
    $sdk = Pasta-Sdk
    if (-not $sdk -or -not (Test-Path -LiteralPath $sdk)) {
        Anotar 'falta' 'Android SDK (ANDROID_HOME)' 'ANDROID_HOME não está definido ou a pasta não existe' 'Instale o Android SDK e defina o ANDROID_HOME (passo 4 do guia).'
        return
    }
    Anotar 'ok' 'Android SDK (ANDROID_HOME)' $sdk
    $a = $V.android
    $pacotes = @(
        @('cmdline-tools', (Pasta-CmdlineTools $sdk $a.cmdline_tools), $a.cmdline_tools, "cmdline-tools;$($a.cmdline_tools)"),
        @('platform-tools', (Join-Path $sdk 'platform-tools/source.properties'), $a.platform_tools, 'platform-tools'),
        @("plataforma $($a.plataforma)", (Join-Path $sdk "platforms/$($a.plataforma)/source.properties"), $null, "platforms;$($a.plataforma)"),
        @('build-tools', (Join-Path $sdk "build-tools/$($a.build_tools)/source.properties"), $a.build_tools, "build-tools;$($a.build_tools)"),
        @('NDK', (Join-Path $sdk "ndk/$($a.ndk)/source.properties"), $a.ndk, "ndk;$($a.ndk)")
    )
    foreach ($p in $pacotes) {
        $nome, $arquivo, $quer, $id = $p
        $tem = Ler-Propriedade $arquivo 'Pkg.Revision'
        if (-not $tem) {
            Anotar 'falta' "Android: $nome" 'não instalado' (Comando-Sdkmanager $id)
        } elseif ($quer -and $tem -ne $quer -and -not $tem.StartsWith("$quer.") -and -not $quer.StartsWith("$tem.")) {
            Anotar 'falta' "Android: $nome" "$tem (o projeto usa $quer)" (Comando-Sdkmanager $id)
        } else {
            Anotar 'ok' "Android: $nome" $tem
        }
    }
}

function Parte-Emulador($V) {
    $sdk = Pasta-Sdk
    $exe = if ($IsWindows) { 'emulator.exe' } else { 'emulator' }
    $emulador = if ($sdk) { Join-Path $sdk "emulator/$exe" } else { $null }
    if (-not $emulador -or -not (Test-Path -LiteralPath $emulador)) {
        Anotar 'falta' 'Emulador' 'não instalado' (Comando-Sdkmanager 'emulator')
        return
    }
    Anotar 'ok' 'Emulador' (Ler-Propriedade (Join-Path $sdk 'emulator/source.properties') 'Pkg.Revision')
    if ($SemAceleracao) { Anotar 'aviso' 'Aceleração do emulador' 'não conferida (-SemAceleracao)'; return }
    $r = Rodar $emulador @('-accel-check')
    $linha = ($r.Saida -split "`n" | Where-Object { $_ -match 'usable|is installed|is not|KVM|Hypervisor|HAXM|AEHD|WHPX|requires|ERROR' } | Select-Object -First 1)
    if ($r.Codigo -eq 0 -and "$linha" -match 'AEHD') {
        # O AEHD travou o computador do projeto na B2 e o Google está aposentando o driver.
        Anotar 'aviso' 'Aceleração do emulador' "$("$linha".Trim()): troque pelo WHPX (passo 6 do guia)"
    } elseif ($r.Codigo -eq 0) { Anotar 'ok' 'Aceleração do emulador' "$linha".Trim() }
    else {
        Anotar 'falta' 'Aceleração do emulador' "não funciona: $("$linha".Trim())" 'Ligue a virtualização na BIOS e instale a aceleração do seu sistema (passo 6 do guia).'
    }
}

function Parte-Rust($V) {
    $quer = $V.rust.versao
    if (-not (Get-Command rustup -ErrorAction SilentlyContinue)) {
        Anotar 'falta' 'Rust (rustup)' 'rustup não encontrado' 'Instale o rustup e o Rust do projeto (passo 5 do guia).'
        return
    }
    $r = Rodar 'rustup' @('run', $quer, 'rustc', '-vV')
    if ($r.Codigo -ne 0) {
        Anotar 'falta' "Rust $quer" 'não instalado' "rustup toolchain install $quer --profile minimal"
        return
    }
    $host_ = [regex]::Match($r.Saida, 'host:\s*(\S+)').Groups[1].Value
    $versao = [regex]::Match($r.Saida, 'release:\s*(\S+)').Groups[1].Value
    if ($IsWindows -and $host_ -ne $V.rust.host_windows) {
        Anotar 'falta' "Rust $quer" "host $host_ (o projeto usa $($V.rust.host_windows))" "rustup toolchain install $quer-$($V.rust.host_windows) --profile minimal e rustup default $quer-$($V.rust.host_windows)"
        return
    }
    Anotar 'ok' "Rust $quer" "$versao ($host_)"

    $alvos = @((Rodar 'rustup' @('target', 'list', '--installed', '--toolchain', $quer)).Saida -split "`n" | ForEach-Object { $_.Trim() })
    foreach ($alvo in $V.rust.alvos) {
        if ($alvos -contains $alvo) { Anotar 'ok' "Rust: alvo $alvo" 'instalado' }
        else { Anotar 'falta' "Rust: alvo $alvo" 'não instalado' "rustup target add $alvo --toolchain $quer" }
    }
    $comps = @((Rodar 'rustup' @('component', 'list', '--installed', '--toolchain', $quer)).Saida -split "`n" | ForEach-Object { ($_.Trim() -split '-')[0] })
    foreach ($c in $V.rust.componentes) {
        if ($comps -contains $c) { Anotar 'ok' "Rust: $c" 'instalado' }
        else { Anotar 'falta' "Rust: $c" 'não instalado' "rustup component add $c --toolchain $quer" }
    }
}

function Parte-Memoria($V) {
    $min = [int]$V.android.memoria_minima_gb
    $bytes = 0
    try {
        if ($IsWindows) { $bytes = (Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory }
        elseif ($IsMacOS) { $bytes = [int64](& sysctl -n hw.memsize) }
        else { $bytes = [int64](((Get-Content /proc/meminfo | Select-String '^MemTotal:\s+(\d+)').Matches[0].Groups[1].Value)) * 1024 }
    } catch { $bytes = 0 }
    $gb = [math]::Round($bytes / 1GB, 1)
    if ($bytes -eq 0) { Anotar 'aviso' 'Memória' 'não consegui medir' }
    elseif ($gb -ge $min - 0.5) { Anotar 'ok' 'Memória' "$gb GB" }
    else { Anotar 'aviso' 'Memória' "$gb GB (o projeto pede $min GB)" 'Compila, mas o emulador de 4 GB vai ficar lento ou não abrir.' }
}

$Todas = [ordered]@{
    sistema  = { param($V) Parte-Sistema $V }
    basicas  = { param($V) Parte-Basicas $V }
    python   = { param($V) Parte-Python $V }
    java     = { param($V) Parte-Java $V }
    android  = { param($V) Parte-Android $V }
    emulador = { param($V) Parte-Emulador $V }
    rust     = { param($V) Parte-Rust $V }
    memoria  = { param($V) Parte-Memoria $V }
}
if ($Partes) {
    $Partes = @($Partes | ForEach-Object { $_ -split ',' } | ForEach-Object { $_.Trim() } | Where-Object { $_ })
    $desconhecidas = @($Partes | Where-Object { -not $Todas.Contains($_) })
    if ($desconhecidas) {
        Write-Output "Parte desconhecida: $($desconhecidas -join ', '). Use: $($Todas.Keys -join ', ')."
        exit 2
    }
}

# --- Rodar ---

Write-Output "Ambiente do Livre Movimento · $((Get-Date).ToString('yyyy-MM-dd HH:mm:ss')) · $(Sistema-Atual)"
Write-Output ''

$json = Rodar 'python' @((Join-Path $Raiz 'tools/ambiente/versoes.py'), '--json')
if ($json.Codigo -ne 0) {
    Write-Output '[falta]  Python: preciso do Python para ler tools/ambiente/versoes.toml.'
    Write-Output "         Como corrigir: instale o Python (passo 1 do guia, $Guia)."
    Write-Output ''
    Write-Output 'Resultado: FALTA o Python. Instale e rode de novo.'
    exit 1
}
$V = $json.Saida | ConvertFrom-Json

foreach ($chave in $Todas.Keys) {
    if (-not $Partes -or $Partes -contains $chave) {
        try { & $Todas[$chave] $V } catch { Anotar 'falta' $chave "erro no script: $_" }
    }
}

foreach ($r in $Resultados) {
    $marca = @{ ok = '[ok]    '; aviso = '[aviso] '; falta = '[falta] ' }[$r.Estado]
    Write-Output "$marca $($r.Item): $($r.Detalhe)"
    if ($r.Corrigir -and $r.Estado -ne 'ok') { Write-Output "          Como corrigir: $($r.Corrigir)" }
}
Write-Output ''
$faltas = @($Resultados | Where-Object Estado -eq 'falta')
$avisos = @($Resultados | Where-Object Estado -eq 'aviso')
if ($faltas) {
    Write-Output "Resultado: FALTA corrigir $($faltas.Count) item(ns). Veja o 'Como corrigir' de cada um e o guia ($Guia)."
    exit 1
}
$extra = if ($avisos) { " ($($avisos.Count) aviso(s))" } else { '' }
Write-Output "Resultado: ambiente certo$extra. Versões de tools/ambiente/versoes.toml."
exit 0
