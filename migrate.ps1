#Requires -RunAsAdministrator
# Разовый перенос: из старой папки Installer\ в src\ и release\. Installer\ не изменяется.
$ErrorActionPreference = 'Stop'
$Root = $PSScriptRoot
$Old  = Join-Path $Root 'Installer'
$Src  = Join-Path $Root 'src'
$Rel  = Join-Path $Root 'release'
$inst = Join-Path $Src 'installer'
$sys  = Join-Path $Src 'system'
$sa   = Join-Path $sys 'Solment All'

if ((Test-Path $Src) -or (Test-Path $Rel)) { throw 'Папки src или release уже существуют.' }
foreach ($need in 'sources\install.wim', 'sources\node_modules') {
    if (-not (Test-Path (Join-Path $Old $need))) { throw "Нет Installer\$need" }
}
New-Item -ItemType Directory $inst, $sys, "$Rel\files-app", "$Rel\node-installer", "$Rel\node-system" | Out-Null

# 1. Флешка без install.wim
robocopy $Old $inst /E /XF install.wim /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw 'Ошибка копирования' }

# sollogon не храним: его скачивает build.ps1
Remove-Item "$inst\sources\sollogon*.exe" -Force

# 2. Распаковка образа
dism.exe /Apply-Image "/ImageFile:$Old\sources\install.wim" /Index:1 "/ApplyDir:$sys"
if ($LASTEXITCODE -ne 0) { throw 'DISM не смог распаковать install.wim' }

# 3. Крупное и node_modules уходит в release\
Move-Item "$inst\sources\node_modules" "$Rel\node-installer\"
Move-Item "$sa\node_modules" "$Rel\node-system\"
Move-Item "$sa\SystemAll3\FileExplorer" "$Rel\files-app\"
Remove-Item "$inst\sources\SystemAll3\FileExplorer" -Recurse -Force   # та же копия
Get-ChildItem "$sa\SystemApps" -Recurse -Filter *.msixbundle | Move-Item -Destination "$Rel\files-app\"

# 4. .gitkeep в пустые папки
Get-ChildItem $Src -Recurse -Directory -Force |
    Where-Object { -not (Get-ChildItem -LiteralPath $_.FullName -Force) } |
    ForEach-Object { New-Item -ItemType File (Join-Path $_.FullName '.gitkeep') | Out-Null }

# 5. Архивы для релиза
foreach ($pair in @(('files-app','files-app'), ('node-installer','node-modules-installer'), ('node-system','node-modules-system'))) {
    tar.exe -a -cf "$Rel\$($pair[1]).zip" -C "$Rel\$($pair[0])" .
    if ($LASTEXITCODE -ne 0) { throw "Не удалось создать $($pair[1]).zip" }
    Remove-Item "$Rel\$($pair[0])" -Recurse -Force
}

Write-Host 'Файлы больше 100 МБ в src (должно быть пусто):'
Get-ChildItem $Src -Recurse -File -Force | Where-Object Length -gt 100MB | ForEach-Object FullName