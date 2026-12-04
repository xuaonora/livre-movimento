# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
# Compila a prova de compilação da B1 (tools/ambiente/prova): a biblioteca Rust para o celular (arm64-v8a)
# e para o emulador (x86_64) com o NDK, e depois o app Android, que leva a biblioteca dentro do .apk.
# É o último passo do guia (docs/guias/instalacao.md): se ele termina com "Prova compilada", a máquina
# compila Kotlin e Rust para Android com as versões fixas. A C1 troca a prova pelo app de verdade.
#
# Uso (depois de ligar as ferramentas com ". <pasta>/ambiente.ps1"):
#   pwsh tools/ambiente/compilar-prova.ps1
[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
$env:PYTHONIOENCODING = 'utf-8'

$Raiz = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$Prova = Join-Path $PSScriptRoot 'prova'

function Parar([string]$Texto) { Write-Output ''; Write-Output "ERRO: $Texto"; exit 1 }
function Passo([string]$Texto) { Write-Output ''; Write-Output "== $Texto" }

$V = ((& python (Join-Path $Raiz 'tools/ambiente/versoes.py') --json) -join "`n") | ConvertFrom-Json
if (-not $env:JAVA_HOME) { Parar 'JAVA_HOME não está definido. Rode antes ". <pasta>/ambiente.ps1" (passo 7 do guia).' }
$Sdk = if ($env:ANDROID_HOME) { $env:ANDROID_HOME } else { $env:ANDROID_SDK_ROOT }
if (-not $Sdk) { Parar 'ANDROID_HOME não está definido. Rode antes ". <pasta>/ambiente.ps1" (passo 7 do guia).' }
$Ndk = Join-Path $Sdk "ndk/$($V.android.ndk)"
if (-not (Test-Path -LiteralPath $Ndk)) { Parar "não achei o NDK $($V.android.ndk) em $Ndk. Rode pwsh tools/verificar-ambiente.ps1." }
if (-not (Get-Command cargo -ErrorAction SilentlyContinue)) { Parar 'não achei o cargo (Rust). Rode pwsh tools/verificar-ambiente.ps1.' }

# --- Rust ---

$hostNdk = if ($IsWindows) { 'windows-x86_64' } elseif ($IsMacOS) { 'darwin-x86_64' } else { 'linux-x86_64' }
$binNdk = Join-Path $Ndk "toolchains/llvm/prebuilt/$hostNdk/bin"
$abis = @{ 'aarch64-linux-android' = 'arm64-v8a'; 'x86_64-linux-android' = 'x86_64' }
$api = $V.android.api_minima
$alvoRust = Join-Path $Prova 'rust/target'
$jniLibs = Join-Path $Prova 'app/build/rust-jniLibs'

Push-Location $Prova
try {
    Passo "Rust $($V.rust.versao): formatação, lint e testes no computador"
    & cargo fmt --manifest-path rust/Cargo.toml --check
    if ($LASTEXITCODE) { Parar 'o código Rust não está formatado (cargo fmt).' }
    & cargo clippy --quiet --manifest-path rust/Cargo.toml --target-dir $alvoRust -- -D warnings
    if ($LASTEXITCODE) { Parar 'o clippy achou problemas no código Rust.' }
    & cargo test --quiet --manifest-path rust/Cargo.toml --target-dir $alvoRust
    if ($LASTEXITCODE) { Parar 'os testes do Rust falharam.' }

    foreach ($alvo in $V.rust.alvos) {
        $abi = $abis[$alvo]
        Passo "Rust: biblioteca para $abi ($alvo, API $api)"
        $clang = Join-Path $binNdk ("$alvo$api-clang" + $(if ($IsWindows) { '.cmd' } else { '' }))
        if (-not (Test-Path -LiteralPath $clang)) { Parar "não achei o compilador do NDK: $clang" }
        Set-Item "env:CARGO_TARGET_$($alvo.ToUpper().Replace('-', '_'))_LINKER" $clang
        & cargo build --quiet --release --manifest-path rust/Cargo.toml --target $alvo --target-dir $alvoRust
        if ($LASTEXITCODE) { Parar "o Rust não compilou para $alvo." }
        $so = Join-Path $alvoRust "$alvo/release/libprova.so"
        New-Item -ItemType Directory -Force -Path (Join-Path $jniLibs $abi) | Out-Null
        Copy-Item -LiteralPath $so -Destination (Join-Path $jniLibs "$abi/libprova.so") -Force
        Write-Output "   $so ($([math]::Round((Get-Item $so).Length / 1KB)) KB)"
    }

    # --- App ---

    Passo "App: Gradle $($V.gradle.versao), plugin do Android $($V.gradle.plugin_android), Kotlin $($V.gradle.kotlin)"
    $gradlew = Join-Path $Prova $(if ($IsWindows) { 'gradlew.bat' } else { 'gradlew' })
    & $gradlew --no-daemon --console=plain assembleDebug
    if ($LASTEXITCODE) { Parar 'o Gradle não compilou o app (veja a mensagem acima).' }
} finally {
    Pop-Location
}

# --- Conferir o .apk ---

$apk = Join-Path $Prova 'app/build/outputs/apk/debug/app-debug.apk'
if (-not (Test-Path -LiteralPath $apk)) { Parar "o Gradle terminou, mas não achei o $apk." }
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead($apk)
try { $dentro = @($zip.Entries | ForEach-Object FullName) } finally { $zip.Dispose() }
foreach ($abi in $abis.Values) {
    if ($dentro -notcontains "lib/$abi/libprova.so") { Parar "o .apk não tem a biblioteca Rust para $abi." }
}
$mb = [math]::Round((Get-Item $apk).Length / 1MB, 1)
Write-Output ''
Write-Output "Prova compilada: $apk ($mb MB), com a biblioteca Rust para $(@($abis.Values | Sort-Object) -join ' e ')."
