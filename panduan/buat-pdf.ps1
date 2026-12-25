# Mengubah panduan.html menjadi PDF dengan Google Chrome. Perlu internet untuk memuat huruf.
$ErrorActionPreference = 'Stop'
$pdf = Join-Path $PSScriptRoot 'Panduan Undangan Budi & Ani.pdf'
$html = ([Uri](Join-Path $PSScriptRoot 'panduan.html')).AbsoluteUri
$chrome = "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
$profil = Join-Path $env:TEMP ('panduan-' + [guid]::NewGuid())
if (Test-Path $pdf) { Remove-Item $pdf -Confirm:$false }
Start-Process $chrome -Wait -WindowStyle Hidden -ArgumentList '--headless=new', "--user-data-dir=`"$profil`"", '--no-first-run', '--no-pdf-header-footer', '--generate-pdf-document-outline', '--virtual-time-budget=15000', "--print-to-pdf=`"$pdf`"", "`"$html`""
Remove-Item $profil -Recurse -Force -Confirm:$false -ErrorAction SilentlyContinue
if (-not (Test-Path $pdf)) { throw 'PDF gagal dibuat.' }
Write-Host "Jadi: $pdf"
