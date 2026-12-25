# Menyusun folder "siap-upload" dari undangan-nikah dan hosting. Jalankan lagi setiap ada perubahan.
$ErrorActionPreference = 'Stop'
$out = Join-Path $PSScriptRoot 'siap-upload'
$src = Join-Path $PSScriptRoot 'undangan-nikah'
New-Item -ItemType Directory -Force (Join-Path $out 'img') | Out-Null
Copy-Item (Join-Path $PSScriptRoot 'hosting\404.html') $out -Force
Copy-Item (Join-Path $PSScriptRoot 'hosting\middleware.js') $out -Force
New-Item -ItemType Directory -Force (Join-Path $out 'buattamu') | Out-Null
Copy-Item (Join-Path $PSScriptRoot 'buat-link-tamu.html') (Join-Path $out 'buattamu\index.html') -Force
Copy-Item (Join-Path $src 'index.html') $out -Force
Copy-Item (Join-Path $src 'img\*') (Join-Path $out 'img') -Force
Get-ChildItem $src -Filter *.mp3 | Copy-Item -Destination $out -Force
Write-Host "Siap. Unggah folder: $out"
