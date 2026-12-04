# SPDX-FileCopyrightText: 2026 Buritelo
# SPDX-License-Identifier: GPL-3.0-only
# Verificação completa do Livre Movimento (A3): o "CI" local. Roda tudo o que um PR precisa passar.
#
# Uso:
#   pwsh tools/verificar.ps1                       verificação completa
#   pwsh tools/verificar.ps1 -Emulador             também os testes instrumentados do app num emulador ligado
#   pwsh tools/verificar.ps1 -Relatorio <arquivo>  grava o resumo e a saída de cada parte num arquivo
#   pwsh tools/verificar.ps1 -Partes python,ruff   só algumas partes (o CI usa um job por grupo de partes)
#   pwsh tools/verificar.ps1 -Base origin/main     de onde conferir a assinatura DCO (padrão: main)
#   Partes: organizacao, decisoes, licencas, barreira, dados, versoes, dco, formatacao, workflows, ruff, python, app, emulador, rust
#   (a variável de ambiente LM_RELATORIO faz o mesmo que -Relatorio; útil no gancho de merge)
#
# O gancho pre-merge-commit roda este script com -Gancho: se algo falhar, o merge é recusado.
# Cada parte termina como "passou", "falhou" ou "pulado" (com o motivo). Pulado não é falha: é uma parte
# que ainda não tem o que conferir (o app nasce na C1, o runtime em Rust depois). Se o projeto existir
# e a ferramenta faltar na máquina, é falha. Sai com código 1 se alguma parte falhar.
[CmdletBinding()]
param(
    [switch]$Emulador,
    [string]$Relatorio = $env:LM_RELATORIO,
    [string[]]$Partes,
    [string]$Base = 'main',
    [switch]$Gancho
)

$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
$env:PYTHONIOENCODING = 'utf-8'
$env:PYTHONDONTWRITEBYTECODE = '1'

$Raiz = Split-Path -Parent $PSScriptRoot
$Ruff = @('-m', 'ruff', '--config', 'tools/qualidade/ruff.toml')
$PastasIgnoradas = @('.git', 'originais', 'build', 'target', 'node_modules', '.gradle', '__pycache__')

function Sem-VariaveisDoGit([scriptblock]$Bloco) {
    # Dentro de um gancho, o git deixa variáveis (GIT_INDEX_FILE, GIT_DIR...) que apontam para ESTE
    # repositório, e no merge as GITHEAD_<sha> dos commits que entram. Os testes criam repositórios
    # descartáveis e não podem herdar nenhuma delas (achado na A3: o gancho de merge barrava a si mesmo).
    $guardadas = @{}
    Get-ChildItem env: | Where-Object { $_.Name -like 'GIT_*' -or $_.Name -like 'GITHEAD_*' } | ForEach-Object {
        $guardadas[$_.Name] = $_.Value
        Remove-Item "env:$($_.Name)"
    }
    try { & $Bloco } finally {
        foreach ($nome in $guardadas.Keys) { Set-Item "env:$nome" $guardadas[$nome] }
    }
}

function Rodar([string]$Programa, [string[]]$Argumentos) {
    if (-not (Get-Command $Programa -ErrorAction SilentlyContinue)) {
        return @{ Codigo = 127; Saida = "Programa não encontrado nesta máquina: $Programa" }
    }
    $saida = & $Programa @Argumentos 2>&1 | ForEach-Object { "$_" }
    return @{ Codigo = $LASTEXITCODE; Saida = ($saida -join "`n") }
}

function Achar-Arquivos([string]$Padrao) {
    Get-ChildItem -Path $Raiz -Recurse -File -Filter $Padrao -ErrorAction SilentlyContinue |
        Where-Object {
            $relativo = [System.IO.Path]::GetRelativePath($Raiz, $_.FullName)
            -not ($relativo.Split([System.IO.Path]::DirectorySeparatorChar) | Where-Object { $PastasIgnoradas -contains $_ })
        } |
        ForEach-Object { [System.IO.Path]::GetRelativePath($Raiz, $_.FullName).Replace('\', '/') } |
        Sort-Object
}

# --- As partes da verificação. Cada uma devolve @{ Estado; Detalhe; Saida }. ---

function Parte-Comandos([object[]]$Comandos) {
    # Roda os comandos em ordem; para no primeiro que falhar.
    $saidas = @()
    foreach ($c in $Comandos) {
        $r = Rodar $c[0] $c[1]
        $saidas += "`$ $($c[0]) $($c[1] -join ' ')`n$($r.Saida)"
        if ($r.Codigo -ne 0) {
            return @{ Estado = 'falhou'; Detalhe = "$($c[0]) saiu com o código $($r.Codigo)"; Saida = ($saidas -join "`n`n") }
        }
    }
    return @{ Estado = 'passou'; Detalhe = ''; Saida = ($saidas -join "`n`n") }
}

function Parte-Dco {
    $topos = Get-ChildItem env: | Where-Object { $_.Name -like 'GITHEAD_*' }
    if ($Gancho -or $topos) {
        return Parte-Comandos @(, @('python', @('tools/ganchos/dco.py', 'pre-merge-commit')))
    }
    $ramo = (git rev-parse --abbrev-ref HEAD).Trim()
    if ($ramo -eq $Base) {
        return @{ Estado = 'pulado'; Detalhe = "no $Base não há branch para conferir (cada commit já foi conferido ao entrar)"; Saida = '' }
    }
    return Parte-Comandos @(, @('python', @('tools/ganchos/dco.py', 'faixa', "$Base..HEAD")))
}

function Parte-TestesPython {
    $testes = @(Achar-Arquivos 'test_*.py')
    if (-not $testes) { return @{ Estado = 'pulado'; Detalhe = 'nenhum teste Python'; Saida = '' } }
    $r = Sem-VariaveisDoGit { Parte-Comandos @(, @('python', (@('-m', 'unittest') + $testes))) }
    $total = [regex]::Match($r.Saida, 'Ran (\d+) test').Groups[1].Value
    if ($total) { $r.Detalhe = (($r.Detalhe, "$total testes em $($testes.Count) arquivos") | Where-Object { $_ }) -join '; ' }
    return $r
}

function Parte-App {
    $gradlew = if ($IsWindows) { 'gradlew.bat' } else { 'gradlew' }
    if (-not (Test-Path (Join-Path $Raiz $gradlew))) {
        return @{ Estado = 'pulado'; Detalhe = 'ainda não há projeto Gradle do app (nasce na C1)'; Saida = '' }
    }
    $programa = Join-Path $Raiz $gradlew
    # "check" junta o lint do Android, a formatação do Kotlin que a C1 ligar e os testes de unidade.
    $comandos = @(, @($programa, @('--no-daemon', 'check')))
    return Sem-VariaveisDoGit { Parte-Comandos $comandos }
}

function Parte-Emulador {
    $gradlew = if ($IsWindows) { 'gradlew.bat' } else { 'gradlew' }
    if (-not $Emulador) { return @{ Estado = 'pulado'; Detalhe = 'só com -Emulador (precisa de um emulador ligado)'; Saida = '' } }
    if (-not (Test-Path (Join-Path $Raiz $gradlew))) {
        return @{ Estado = 'pulado'; Detalhe = 'ainda não há projeto Gradle do app (nasce na C1)'; Saida = '' }
    }
    return Sem-VariaveisDoGit { Parte-Comandos @(, @((Join-Path $Raiz $gradlew), @('--no-daemon', 'connectedCheck'))) }
}

function Parte-Rust {
    $manifestos = @(Achar-Arquivos 'Cargo.toml' | Where-Object { $_ -eq 'Cargo.toml' -or $_ -eq 'runtime/Cargo.toml' })
    if (-not $manifestos) { return @{ Estado = 'pulado'; Detalhe = 'ainda não há projeto Rust (o runtime nasce depois da B1)'; Saida = '' } }
    $m = $manifestos[0]
    $comandos = @(
        @('cargo', @('fmt', '--all', '--manifest-path', $m, '--check')),
        @('cargo', @('clippy', '--manifest-path', $m, '--all-targets', '--', '-D', 'warnings')),
        @('cargo', @('test', '--manifest-path', $m))
    )
    return Sem-VariaveisDoGit { Parte-Comandos $comandos }
}

$Todas = [ordered]@{
    organizacao = @('Organização e acompanhamento', { Parte-Comandos @(, @('python', @('acompanhamento/conferir.py'))) })
    decisoes    = @('Registro de decisões (perguntas e ADRs)', { Parte-Comandos @(, @('python', @('tools/qualidade/decisoes.py'))) })
    licencas    = @('Licenças (REUSE)', { Parte-Comandos @(, @('python', @('-m', 'reuse', 'lint'))) })
    barreira    = @('Barreira (áudio, contatos, chaves, pesos e bases)', { Parte-Comandos @(, @('python', @('tools/ganchos/barreira.py', 'tudo'))) })
    dados       = @('Política de dados (pasta data/)', { Parte-Comandos @(, @('python', @('tools/qualidade/dados.py'))) })
    versoes     = @('Versões fixas das ferramentas', { Parte-Comandos @(, @('python', @('tools/ambiente/versoes.py'))) })
    dco         = @('Assinatura de origem (DCO)', { Parte-Dco })
    formatacao  = @('Formatação dos textos', { Parte-Comandos @(, @('python', @('tools/qualidade/formatacao.py'))) })
    workflows   = @('Workflows do GitHub (versões fixas)', { Parte-Comandos @(, @('python', @('tools/qualidade/workflows.py'))) })
    ruff        = @('Python: lint e formatação (ruff)', { Parte-Comandos @(@('python', ($Ruff + @('check', '.'))), @('python', ($Ruff + @('format', '--check', '.')))) })
    python      = @('Python: testes', { Parte-TestesPython })
    app         = @('App: lint, formatação e testes (Gradle)', { Parte-App })
    emulador    = @('App: testes no emulador', { Parte-Emulador })
    rust        = @('Runtime: formatação, lint e testes (Rust)', { Parte-Rust })
}
if ($Partes) {
    $Partes = @($Partes | ForEach-Object { $_ -split ',' } | ForEach-Object { $_.Trim() } | Where-Object { $_ })
    $desconhecidas = @($Partes | Where-Object { -not $Todas.Contains($_) })
    if ($desconhecidas) {
        Write-Output "Parte desconhecida: $($desconhecidas -join ', '). Use: $($Todas.Keys -join ', ')."
        exit 2
    }
}
$Escolhidas = [ordered]@{}
foreach ($chave in $Todas.Keys) {
    if (-not $Partes -or $Partes -contains $chave) { $Escolhidas[$Todas[$chave][0]] = $Todas[$chave][1] }
}

# --- Rodar ---

Push-Location $Raiz
try {
    $inicio = Get-Date
    $ramo = (git rev-parse --abbrev-ref HEAD).Trim()
    $commit = (git rev-parse --short HEAD).Trim()
    $entrando = (Get-ChildItem env: | Where-Object { $_.Name -like 'GITHEAD_*' } | ForEach-Object { "$($_.Value) ($($_.Name.Substring(8,7)))" }) -join ', '
    $cabecalho = "Verificação do Livre Movimento · $($inicio.ToString('yyyy-MM-dd HH:mm:ss')) · branch $ramo ($commit)"
    if ($entrando) { $cabecalho += " · merge de $entrando" }
    Write-Output $cabecalho
    Write-Output ''

    $resultados = @()
    foreach ($nome in $Escolhidas.Keys) {
        $t0 = Get-Date
        try { $r = & $Escolhidas[$nome] } catch { $r = @{ Estado = 'falhou'; Detalhe = "erro no script: $_"; Saida = "$_" } }
        $seg = [math]::Round(((Get-Date) - $t0).TotalSeconds, 1)
        $marca = @{ passou = '[ok]   '; falhou = '[FALHOU]'; pulado = '[pulado]' }[$r.Estado]
        $linha = "$marca $nome ($seg s)"
        if ($r.Detalhe) { $linha += ": $($r.Detalhe)" }
        Write-Output $linha
        if ($r.Estado -eq 'falhou') { Write-Output (($r.Saida -split "`n" | ForEach-Object { "         $_" }) -join "`n") }
        $resultados += [pscustomobject]@{ Nome = $nome; Estado = $r.Estado; Detalhe = $r.Detalhe; Segundos = $seg; Saida = $r.Saida }
    }

    $falhas = @($resultados | Where-Object Estado -eq 'falhou')
    $total = [math]::Round(((Get-Date) - $inicio).TotalSeconds, 1)
    $passou = @($resultados | Where-Object Estado -eq 'passou').Count
    $pulado = @($resultados | Where-Object Estado -eq 'pulado').Count
    $resumo = if ($falhas) {
        "Resultado: FALHOU em $($falhas.Count) parte(s): $(($falhas.Nome) -join '; '). ($passou passaram, $pulado puladas, $total s)"
    } else {
        "Resultado: tudo certo. $passou partes passaram, $pulado puladas ($total s)."
    }
    Write-Output ''
    Write-Output $resumo

    if ($Relatorio) {
        $texto = @($cabecalho, '', '| Parte | Resultado | Tempo | Detalhe |', '| --- | --- | --- | --- |')
        $texto += $resultados | ForEach-Object { "| $($_.Nome) | $($_.Estado) | $($_.Segundos) s | $($_.Detalhe) |" }
        $texto += @('', $resumo, '', '## Saída de cada parte', '')
        $texto += $resultados | Where-Object Saida | ForEach-Object { "### $($_.Nome)`n`n``````text`n$($_.Saida.TrimEnd())`n```````n" }
        $destino = if ([System.IO.Path]::IsPathRooted($Relatorio)) { $Relatorio } else { Join-Path $Raiz $Relatorio }
        New-Item -ItemType Directory -Force (Split-Path -Parent $destino) | Out-Null
        [System.IO.File]::WriteAllText($destino, (($texto -join "`n").TrimEnd() + "`n"), [System.Text.UTF8Encoding]::new($false))
        Write-Output "Relatório gravado em $Relatorio"
    }
    if ($falhas) { exit 1 }
    exit 0
} finally {
    Pop-Location
}
