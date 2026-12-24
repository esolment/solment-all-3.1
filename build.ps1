#Requires -RunAsAdministrator
# Сборка флешки Installer\ из src\, файлов GitHub Release и Sysinternals Autologon.
param([switch]$Force)   # -Force: удалить существующую папку Installer\ и собрать заново

# ===== Ссылки на файлы релиза: менять здесь =====
$Release = 'https://github.com/esolment/solment-all-3.1/releases/download/assets-v1'
$FilesAppUrl      = "$Release/files-app.zip"
$NodeInstallerUrl = "$Release/node-modules-installer.zip"
$NodeSystemUrl    = "$Release/node-modules-system.zip"
$AutologonUrl     = 'https://download.sysinternals.com/files/AutoLogon.zip'
$AutologonSha256  = '9a477624ea6488acfbd2cefcc392fac082383a3a8db1c6d867af1b410f4731b7'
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
    if ($LASTEXITCODE -ge 8) { throw "Ошибка копирования: $From -> $To" }
}

# Скачивает архив и распаковывает его. Кэш разделён по тегу релиза.
function Get-Asset($Url, $Sha256) {
    $parts = $Url.Split('/')
    $dir = Join-Path $Cache $parts[-2]
    $zip = Join-Path $dir $parts[-1]
    New-Item -ItemType Directory -Force $dir | Out-Null
    if (-not (Test-Path -LiteralPath $zip)) {
        Write-Host "Скачивание $Url"
        Invoke-WebRequest -Uri $Url -OutFile "$zip.part" -UseBasicParsing
        Move-Item -LiteralPath "$zip.part" $zip
    }
    if ($Sha256 -and (Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash -ne $Sha256) {
        throw "Контрольная сумма не совпала: $zip"
    }
    $unpacked = "$zip.unpacked"
    if (Test-Path -LiteralPath $unpacked) { Remove-Item -LiteralPath $unpacked -Recurse -Force }
    New-Item -ItemType Directory $unpacked | Out-Null
    tar.exe -xf $zip -C $unpacked
    if ($LASTEXITCODE -ne 0) { throw "Не удалось распаковать $zip" }
    return $unpacked
}

if ((Test-Path $Out) -and -not $Force) {
    throw "Папка Installer уже существует. Запустите с -Force, чтобы пересобрать её."
}

# Сначала скачиваем: при ошибке старая сборка останется на месте
$filesApp      = Get-Asset $FilesAppUrl
$nodeInstaller = Get-Asset $NodeInstallerUrl
$nodeSystem    = Get-Asset $NodeSystemUrl
$autologon     = Get-Asset $AutologonUrl $AutologonSha256

foreach ($p in $Out, $Stage) {
    if (Test-Path $p) { Remove-Item $p -Recurse -Force }
}

Write-Host 'Копирование исходников'
Copy-Tree (Join-Path $Root 'src\installer') $Out
Copy-Tree (Join-Path $Root 'src\system') $Stage

# .gitkeep нужны только репозиторию (в src\ остаются)
Get-ChildItem $Out, $Stage -Recurse -Force -File -Filter '.gitkeep' | Remove-Item -Force

Write-Host 'Добавление файлов из релиза'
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

Write-Host 'Сборка install.wim'
$wim = Join-Path $Out 'sources\install.wim'
dism.exe /Capture-Image "/ImageFile:$wim" "/CaptureDir:$Stage" /Name:1 /Compress:none
if ($LASTEXITCODE -ne 0) { throw 'DISM не смог собрать install.wim' }

Remove-Item (Join-Path $Root 'build') -Recurse -Force
Write-Host "Готово: $Out"