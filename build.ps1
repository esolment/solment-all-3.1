#Requires -RunAsAdministrator
# Сборка флешки Installer\ из src\, файлов GitHub Release и Sysinternals Autologon.
param([switch]$Force)   # -Force: удалить существующую папку Installer\ и собрать заново

# ===== Ссылки на файлы релиза: менять здесь =====
$Release = 'https://github.com/esolment/solment-all-3.1/releases/download/assets-v1'
$FilesAppUrl      = "$Release/files-app.zip"
$NodeInstallerUrl = "$Release/node-modules-installer.zip"
$NodeSystemUrl    = "$Release/node-modules-system.zip"
$AutologonUrl     = 'https://download.sysinternals.com/files/AutoLogon.zip'
# ================================================

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$Root  = $PSScriptRoot
$Out   = Join-Path $Root 'Installer'
$Stage = Join-Path $Root 'build\system'
$Cache = Join-Path $Root '.cache'

function Copy-Tree($From, $To) {
    robocopy $From $To /E /NFL /NDL /NJH /NJS /NP | Out-Null
    if ($LASTEXITCODE -ge 8) { throw "Copy failed: $From -> $To" }
}

# Скачивает архив и распаковывает его. Кэш разделён по тегу релиза.
function Get-Asset($Url) {
    $parts = $Url.Split('/')
    $dir = Join-Path $Cache $parts[-2]
    $zip = Join-Path $dir $parts[-1]
    New-Item -ItemType Directory -Force $dir | Out-Null
    if (-not (Test-Path -LiteralPath $zip)) {
        Write-Host "Downloading $Url"
        Invoke-WebRequest -Uri $Url -OutFile "$zip.part" -UseBasicParsing
        Move-Item -LiteralPath "$zip.part" $zip
    }
    $unpacked = "$zip.unpacked"
    if (Test-Path -LiteralPath $unpacked) { Remove-Item -LiteralPath $unpacked -Recurse -Force }
    New-Item -ItemType Directory $unpacked | Out-Null
    tar.exe -xf $zip -C $unpacked
    if ($LASTEXITCODE -ne 0) { throw "Failed to extract $zip" }
    return $unpacked
}

if ((Test-Path $Out) -and -not $Force) {
    throw "The Installer folder already exists. Run with -Force to rebuild it."
}

# Сначала скачиваем: при ошибке старая сборка останется на месте
$filesApp      = Get-Asset $FilesAppUrl
$nodeInstaller = Get-Asset $NodeInstallerUrl
$nodeSystem    = Get-Asset $NodeSystemUrl
$autologon     = Get-Asset $AutologonUrl

# Вместо фиксированного хеша проверяем подпись: она переживает обновления Autologon
$sig = Get-AuthenticodeSignature -LiteralPath (Join-Path $autologon 'Autologon64.exe')
if ($sig.Status -ne 'Valid' -or $sig.SignerCertificate.Subject -notmatch 'O=Microsoft Corporation') {
    throw 'Autologon64.exe does not have a valid Microsoft signature'
}

foreach ($p in $Out, $Stage) {
    if (Test-Path $p) { Remove-Item $p -Recurse -Force }
}

Write-Host 'Copying sources'
Copy-Tree (Join-Path $Root 'src\installer') $Out
Copy-Tree (Join-Path $Root 'src\system') $Stage

# .gitkeep нужны только репозиторию (в src\ остаются)
Get-ChildItem $Out, $Stage -Recurse -Force -File -Filter '.gitkeep' | Remove-Item -Force

Write-Host 'Adding release files'
$sa = Join-Path $Stage 'Solment All'
foreach ($target in (Join-Path $Out 'sources'), $sa) {
    Copy-Tree (Join-Path $filesApp 'FileExplorer') (Join-Path $target 'SystemAll3\FileExplorer')
}
$msixDir = Join-Path $sa 'SystemApps\Installers\Files.App_appinstall.3.4.x\Files.Package_3.4.x_x64_arm64_Stable'
New-Item -ItemType Directory -Force $msixDir | Out-Null
Copy-Item (Join-Path $filesApp '*.msixbundle') $msixDir
Copy-Tree (Join-Path $nodeInstaller 'node_modules') (Join-Path $Out 'sources\node_modules')
Copy-Tree (Join-Path $nodeSystem 'node_modules') (Join-Path $sa 'node_modules')

# В конце имени символ U+202E: так файл ждёт main.js
$sollogon = "sollogon$([char]0x202E)ein.exe"
Copy-Item -LiteralPath (Join-Path $autologon 'Autologon64.exe') -Destination (Join-Path $Out "sources\$sollogon")

Write-Host 'Building install.wim'
$wim = Join-Path $Out 'sources\install.wim'
dism.exe /Capture-Image "/ImageFile:$wim" "/CaptureDir:$Stage" /Name:1 /Compress:none
if ($LASTEXITCODE -ne 0) { throw 'DISM failed to build install.wim' }

Remove-Item (Join-Path $Root 'build') -Recurse -Force
Write-Host "Done: $Out"