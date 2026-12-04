# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
# Instala as ferramentas do Livre Movimento nas versões fixas de tools/ambiente/versoes.toml (B1, 0.06.0).
# Faz os passos 3 a 5 do guia (docs/guias/instalacao.md): JDK, Android SDK com o NDK, Rust e as
# ferramentas Python da verificação. Instala só o que falta; rodar de novo não estraga nada.
#
# Uso:
#   pwsh tools/ambiente/instalar.ps1 -Pasta <pasta>
#       Instala tudo dentro de <pasta> (use um caminho curto, sem espaço e sem acento, ex.: C:\lm).
#   Opções:
#     -AndroidSdk <pasta>   usa (e completa) um Android SDK que já existe, em vez de <pasta>/android-sdk
#     -Jdk <pasta>          usa um JDK que já existe (precisa ser a versão do versoes.toml)
#     -AceitarLicencas      diz que você já leu e aceita os termos do Android SDK, sem perguntar (CI)
#     -SemPython            não cria o Python do projeto (<pasta>/python, com o ruff e o reuse)
#
# No fim, grava <pasta>/ambiente.ps1, que liga as variáveis (JAVA_HOME, ANDROID_HOME, ANDROID_AVD_HOME, PATH...)
# no terminal (os emuladores de referência da B2 ficam em <pasta>/avd):
#   . <pasta>/ambiente.ps1
#   pwsh tools/verificar-ambiente.ps1
# Nada fora de <pasta> (e do -AndroidSdk, se der) é mudado: nem as variáveis do sistema, nem o PATH fixo.
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string]$Pasta,
    [string]$AndroidSdk,
    [string]$Jdk,
    [switch]$AceitarLicencas,
    [switch]$SemPython
)

$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
$ProgressPreference = 'SilentlyContinue'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
$env:PYTHONIOENCODING = 'utf-8'

$Raiz = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)

function Passo([string]$Texto) { Write-Output ''; Write-Output "== $Texto" }
function Info([string]$Texto) { Write-Output "   $Texto" }
function Parar([string]$Texto) { Write-Output ''; Write-Output "ERRO: $Texto"; exit 1 }

function Sistema-Atual {
    $arq = @{ x64 = 'x64'; arm64 = 'arm64' }[[System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture.ToString().ToLower()]
    $so = if ($IsWindows) { 'windows' } elseif ($IsMacOS) { 'macos' } else { 'linux' }
    return "$so-$arq"
}

function Ler-Propriedade([string]$Arquivo, [string]$Chave) {
    if (-not (Test-Path -LiteralPath $Arquivo)) { return $null }
    foreach ($linha in Get-Content -LiteralPath $Arquivo -Encoding utf8) {
        if ($linha -match "^\s*$([regex]::Escape($Chave))\s*=\s*`"?([^`"]*)`"?\s*$") { return $Matches[1].Trim() }
    }
    return $null
}

function Baixar([string]$Url, [string]$Destino, [string]$Algoritmo, [string]$Soma) {
    # Baixa (se ainda não baixou) e confere a soma. Recusa o arquivo se a soma não bater.
    if (-not (Test-Path -LiteralPath $Destino)) {
        Info "baixando $Url"
        $parcial = "$Destino.parcial"
        Invoke-WebRequest -Uri $Url -OutFile $parcial -UseBasicParsing
        Move-Item -LiteralPath $parcial -Destination $Destino -Force
    }
    $tem = (Get-FileHash -LiteralPath $Destino -Algorithm $Algoritmo).Hash.ToLower()
    if ($tem -ne $Soma.ToLower()) {
        Remove-Item -LiteralPath $Destino -Force
        Parar "a soma $Algoritmo de $(Split-Path -Leaf $Destino) não bate (esperava $Soma, veio $tem). O arquivo foi apagado; rode de novo."
    }
    Info "$(Split-Path -Leaf $Destino): soma $Algoritmo conferida"
}

function Extrair([string]$Arquivo, [string]$Destino) {
    New-Item -ItemType Directory -Force -Path $Destino | Out-Null
    if ($Arquivo.EndsWith('.zip')) {
        if ($IsWindows) { Expand-Archive -LiteralPath $Arquivo -DestinationPath $Destino -Force }
        else { & unzip -q -o $Arquivo -d $Destino; if ($LASTEXITCODE) { Parar "não consegui abrir $Arquivo (falta o unzip?)" } }
    } else {
        & tar -xzf $Arquivo -C $Destino
        if ($LASTEXITCODE) { Parar "não consegui abrir $Arquivo" }
    }
}

# --- Começo ---

Write-Output "Instalador do Livre Movimento · $((Get-Date).ToString('yyyy-MM-dd HH:mm:ss')) · $(Sistema-Atual)"
# O Python da máquina: no Linux e no macOS ele costuma se chamar python3 (às vezes só python3.12).
$PythonBase = $null
foreach ($candidato in @('python3.12', 'python3', 'python')) {
    if (Get-Command $candidato -ErrorAction SilentlyContinue) {
        $ver = & $candidato -c 'import sys; print("%d.%d" % sys.version_info[:2])' 2>$null
        if (-not $LASTEXITCODE -and "$ver".Trim() -eq '3.12') { $PythonBase = $candidato; break }
    }
}
if (-not $PythonBase) { Parar 'preciso do Python 3.12 (python3.12, python3 ou python no caminho): veja o passo 1 do guia.' }
$json = & $PythonBase (Join-Path $Raiz 'tools/ambiente/versoes.py') --json 2>&1
if ($LASTEXITCODE) { Parar "não consegui ler tools/ambiente/versoes.toml: $json" }
$V = ($json -join "`n") | ConvertFrom-Json
$Sistema = Sistema-Atual
if (-not $V.jdk.arquivos.$Sistema) { Parar "o sistema $Sistema não é atendido (veja tools/ambiente/versoes.toml)." }

$Pasta = [System.IO.Path]::GetFullPath($Pasta)
if ($Pasta -match '\s' -or $Pasta -match '[^\x00-\x7F]') {
    Parar "use uma pasta sem espaço e sem acento (as ferramentas do Android falham com eles): $Pasta"
}
$Downloads = Join-Path $Pasta 'downloads'
New-Item -ItemType Directory -Force -Path $Downloads | Out-Null
Info "pasta das ferramentas: $Pasta"

# --- JDK ---

Passo "JDK $($V.jdk.versao) ($($V.jdk.distribuicao))"
$querJdk = $V.jdk.versao
$JavaHome = $null
foreach ($candidato in @($Jdk, (Join-Path $Pasta "jdk-$querJdk"), $env:JAVA_HOME)) {
    if (-not $candidato) { continue }
    foreach ($home_ in @($candidato, (Join-Path $candidato 'Contents/Home'))) {
        if ((Ler-Propriedade (Join-Path $home_ 'release') 'SEMANTIC_VERSION') -eq $querJdk) { $JavaHome = $home_; break }
    }
    if ($JavaHome) { break }
}
if ($Jdk -and -not $JavaHome) { Parar "-Jdk $Jdk não é o JDK $querJdk." }
if ($JavaHome) {
    Info "já instalado: $JavaHome"
} else {
    $item = $V.jdk.arquivos.$Sistema
    $arquivo = Join-Path $Downloads ([System.Uri]::UnescapeDataString((Split-Path -Leaf $item.url)))
    Baixar $item.url $arquivo 'SHA256' $item.sha256
    $tmp = Join-Path $Pasta "jdk-$querJdk.extraindo"
    if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }
    Extrair $arquivo $tmp
    $dentro = @(Get-ChildItem -LiteralPath $tmp -Directory)[0].FullName
    Move-Item -LiteralPath $dentro -Destination (Join-Path $Pasta "jdk-$querJdk")
    Remove-Item -Recurse -Force $tmp
    $JavaHome = Join-Path $Pasta "jdk-$querJdk"
    if ($IsMacOS) { $JavaHome = Join-Path $JavaHome 'Contents/Home' }
    Info "instalado: $JavaHome"
}
$env:JAVA_HOME = $JavaHome
$env:PATH = (Join-Path $JavaHome 'bin') + [System.IO.Path]::PathSeparator + $env:PATH

# --- Android SDK e NDK ---

$a = $V.android
Passo "Android SDK ($($a.plataforma), build-tools $($a.build_tools), NDK $($a.ndk))"
$Sdk = if ($AndroidSdk) { [System.IO.Path]::GetFullPath($AndroidSdk) } else { Join-Path $Pasta 'android-sdk' }
New-Item -ItemType Directory -Force -Path $Sdk | Out-Null
$ext = if ($IsWindows) { '.bat' } else { '' }

$Sdkmanager = $null
foreach ($p in @($a.cmdline_tools, 'latest')) {
    if ((Ler-Propriedade (Join-Path $Sdk "cmdline-tools/$p/source.properties") 'Pkg.Revision') -eq $a.cmdline_tools) {
        $Sdkmanager = Join-Path $Sdk "cmdline-tools/$p/bin/sdkmanager$ext"; break
    }
}
if (-not $Sdkmanager) {
    $existente = Join-Path $Sdk "cmdline-tools/latest/bin/sdkmanager$ext"
    if (Test-Path -LiteralPath $existente) {
        Info "cmdline-tools de outra versão; instalando o $($a.cmdline_tools) ao lado"
        $Sdkmanager = $existente
        $instalarCmdline = $true
        $SdkmanagerFixo = Join-Path $Sdk "cmdline-tools/$($a.cmdline_tools)/bin/sdkmanager$ext"
    } else {
        $item = $a.cmdline_tools_arquivos.$Sistema
        $arquivo = Join-Path $Downloads (Split-Path -Leaf $item.url)
        Baixar $item.url $arquivo 'SHA1' $item.sha1
        $tmp = Join-Path $Sdk 'cmdline-tools.extraindo'
        if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }
        Extrair $arquivo $tmp
        New-Item -ItemType Directory -Force -Path (Join-Path $Sdk 'cmdline-tools') | Out-Null
        Move-Item -LiteralPath (Join-Path $tmp 'cmdline-tools') -Destination (Join-Path $Sdk 'cmdline-tools/latest')
        Remove-Item -Recurse -Force $tmp
        $Sdkmanager = Join-Path $Sdk "cmdline-tools/latest/bin/sdkmanager$ext"
        if (-not $IsWindows) { & chmod +x $Sdkmanager }
        Info "cmdline-tools $($a.cmdline_tools) em $Sdk/cmdline-tools/latest"
    }
}

$licencas = Join-Path $Sdk 'licenses/android-sdk-license'
if (-not (Test-Path -LiteralPath $licencas)) {
    # Desde o cmdline-tools 24.0 (o "Android CLI"), o sdkmanager aceita as licenças sozinho na primeira
    # instalação e não pergunta mais (achado na máquina limpa da B1). Por isso a pergunta é feita aqui, antes.
    Info 'O Android SDK é do Google e vem com os termos de uso dele: https://developer.android.com/studio/terms'
    if ($AceitarLicencas) {
        Info 'termos aceitos pelo -AceitarLicencas'
    } else {
        $resposta = Read-Host '   Você leu e aceita os termos do Android SDK? (s/n)'
        if ("$resposta".Trim().ToLower() -notin @('s', 'sim', 'y', 'yes')) {
            Parar 'sem aceitar os termos do Google, o Android SDK não pode ser instalado.'
        }
    }
}

$pacotes = @("platforms;$($a.plataforma)", "build-tools;$($a.build_tools)", 'platform-tools', 'emulator', "ndk;$($a.ndk)")
if ($instalarCmdline) { $pacotes += "cmdline-tools;$($a.cmdline_tools)" }
Info "sdkmanager $($pacotes -join ' ')"
# A lista vai num arquivo: o sdkmanager.bat do Windows corta o nome no ";" quando vem pelo PowerShell.
$lista = Join-Path $Downloads 'pacotes-android.txt'
Set-Content -LiteralPath $lista -Value $pacotes -Encoding ascii
& $Sdkmanager "--sdk_root=$Sdk" "--package_file=$lista"
if ($LASTEXITCODE) { Parar 'o sdkmanager falhou (veja a mensagem acima).' }
if ($instalarCmdline -and (Test-Path -LiteralPath $SdkmanagerFixo)) { $Sdkmanager = $SdkmanagerFixo }
$pt = Ler-Propriedade (Join-Path $Sdk 'platform-tools/source.properties') 'Pkg.Revision'
if ($pt -ne $a.platform_tools) {
    Info "aviso: o Google só entrega o platform-tools mais novo ($pt); o versoes.toml fixa o $($a.platform_tools)."
}

# --- Python ---

# Um Python só do projeto (venv) em <pasta>/python, com o ruff e o reuse: não mexe no Python da máquina
# (no Ubuntu, o pip nem deixa instalar nele) e dá o comando "python" nos três sistemas.
$Venv = Join-Path $Pasta 'python'
$VenvBin = Join-Path $Venv $(if ($IsWindows) { 'Scripts' } else { 'bin' })
if (-not $SemPython) {
    Passo "Python $($V.python.versao) do projeto, com as ferramentas da verificação"
    $pythonVenv = Join-Path $VenvBin $(if ($IsWindows) { 'python.exe' } else { 'python' })
    if (-not (Test-Path -LiteralPath $pythonVenv)) {
        Info "criando $Venv"
        & $PythonBase -m venv $Venv
        if ($LASTEXITCODE) { Parar 'não consegui criar o Python do projeto (no Linux, instale o python3.12-venv: passo 1 do guia).' }
    }
    $specs = @($V.python.pacotes.PSObject.Properties | ForEach-Object {
            if ($_.Name -eq 'reuse') { "reuse[charset-normalizer]==$($_.Value)" } else { "$($_.Name)==$($_.Value)" }
        })
    Info "pip install $($specs -join ' ')"
    & $pythonVenv -m pip install --disable-pip-version-check --quiet @specs
    if ($LASTEXITCODE) { Parar 'o pip falhou (veja a mensagem acima).' }
}

# --- Rust ---

$r = $V.rust
Passo "Rust $($r.versao) e os alvos Android"
$env:RUSTUP_HOME = Join-Path $Pasta 'rust/rustup'
$env:CARGO_HOME = Join-Path $Pasta 'rust/cargo'
$cargoBin = Join-Path $env:CARGO_HOME 'bin'
$env:PATH = $cargoBin + [System.IO.Path]::PathSeparator + $env:PATH
$rustup = Join-Path $cargoBin ("rustup" + $(if ($IsWindows) { '.exe' } else { '' }))
$hostRust = if ($IsWindows) { $r.host_windows } else { $null }
if (-not (Test-Path -LiteralPath $rustup)) {
    $triplo = switch ($Sistema) {
        'windows-x64' { 'x86_64-pc-windows-gnu' }
        'linux-x64' { 'x86_64-unknown-linux-gnu' }
        'linux-arm64' { 'aarch64-unknown-linux-gnu' }
        'macos-x64' { 'x86_64-apple-darwin' }
        'macos-arm64' { 'aarch64-apple-darwin' }
    }
    $nome = "rustup-init" + $(if ($IsWindows) { '.exe' } else { '' })
    $url = "https://static.rust-lang.org/rustup/dist/$triplo/$nome"
    $conteudo = (Invoke-WebRequest -Uri "$url.sha256" -UseBasicParsing).Content
    if ($conteudo -is [byte[]]) { $conteudo = [System.Text.Encoding]::ASCII.GetString($conteudo) }
    $soma = ($conteudo.Trim() -split '\s+')[0]
    # O rustup-init decide o que fazer pelo nome do arquivo: ele fica com o nome original, numa pasta do triplo.
    New-Item -ItemType Directory -Force -Path (Join-Path $Downloads $triplo) | Out-Null
    $init = Join-Path (Join-Path $Downloads $triplo) $nome
    Baixar $url $init 'SHA256' $soma
    if (-not $IsWindows) { & chmod +x $init }
    $argsInit = @('-y', '--no-modify-path', '--profile', 'minimal', '--default-toolchain', $r.versao)
    if ($hostRust) { $argsInit += @('--default-host', $hostRust) }
    & $init @argsInit
    if ($LASTEXITCODE) { Parar 'o rustup-init falhou (veja a mensagem acima).' }
}
& $rustup toolchain install $r.versao --profile minimal
& $rustup target add --toolchain $r.versao @($r.alvos)
& $rustup component add --toolchain $r.versao @($r.componentes)
if ($LASTEXITCODE) { Parar 'o rustup falhou (veja a mensagem acima).' }

# --- ambiente.ps1 ---

Passo 'Variáveis do terminal'
$GradleHome = Join-Path $Pasta 'gradle'
$caminhos = @(
    $(if (-not $SemPython) { $VenvBin }),
    (Join-Path $JavaHome 'bin'),
    $cargoBin,
    (Join-Path $Sdk 'platform-tools'),
    (Join-Path $Sdk 'emulator'),
    (Split-Path -Parent $Sdkmanager)
) | Where-Object { $_ }
$linhas = @(
    '# Gerado por tools/ambiente/instalar.ps1 (Livre Movimento). Liga as ferramentas neste terminal:',
    "#   . $(Join-Path $Pasta 'ambiente.ps1')",
    "`$env:JAVA_HOME = '$JavaHome'",
    "`$env:ANDROID_HOME = '$Sdk'",
    "`$env:GRADLE_USER_HOME = '$GradleHome'",
    "`$env:ANDROID_AVD_HOME = '$(Join-Path $Pasta 'avd')'",
    "`$env:RUSTUP_HOME = '$($env:RUSTUP_HOME)'",
    "`$env:CARGO_HOME = '$($env:CARGO_HOME)'",
    "`$env:PATH = '$($caminhos -join [System.IO.Path]::PathSeparator)' + [System.IO.Path]::PathSeparator + `$env:PATH"
)
$arquivoAmbiente = Join-Path $Pasta 'ambiente.ps1'
Set-Content -LiteralPath $arquivoAmbiente -Value $linhas -Encoding utf8
Info "gravado: $arquivoAmbiente"

Write-Output ''
Write-Output 'Pronto. Agora, neste terminal (e em cada terminal novo):'
Write-Output "   . $arquivoAmbiente"
Write-Output '   pwsh tools/verificar-ambiente.ps1'
