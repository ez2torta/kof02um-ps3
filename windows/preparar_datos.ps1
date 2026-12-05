<#
.SYNOPSIS
  Arma la carpeta kofj/ (imagen.kofimg + Data/) para KOF02UM en PS3.

.DESCRIPTION
  Pensado para Windows. Copia la imagen.kofimg incluida y la carpeta Data de
  Steam. Después subís kofj/ por FTP al USRDIR del PKG instalado.

.EXAMPLE
  .\preparar_datos.ps1
  .\preparar_datos.ps1 "C:\Steam\...\The King of Fighters 2002 Unlimited Match\Data"
  .\preparar_datos.ps1 -Data "C:\...\Data" -Out "kofj" -SinPeliculas

.NOTES
  La imagen incluida es la build Steam 2015 x86. El exe nuevo x86/x64 no es
  compatible con este port: usá la imagen incluida, no la generes del exe nuevo.
#>
param(
    [Parameter(Position = 0)]
    [string]$Data,
    [Parameter(Position = 1)]
    [string]$Out = "kofj",
    [string]$Imagen,
    [Alias("sin-peliculas")]
    [switch]$SinPeliculas,
    [switch]$Force
)
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path

function Fail($message) {
    Write-Host ""
    Write-Host "ERROR: $message" -ForegroundColor Red
    exit 1
}

if ([string]::IsNullOrWhiteSpace($Data)) {
    Write-Host "KOF02UM PS3 - preparar kofj" -ForegroundColor Cyan
    Write-Host "Pasá la carpeta Data de tu copia de Steam."
    $Data = Read-Host "Ruta de Data (ej: C:\...\The King of Fighters 2002 Unlimited Match\Data)"
}
$Data = $Data.Trim('"').Trim()
if (-not (Test-Path -LiteralPath $Data)) {
    Fail "no existe la carpeta: $Data"
}
# Si pasaron la carpeta del juego, detectar Data/ dentro.
if ((Test-Path -LiteralPath (Join-Path $Data "Data\game"))) {
    $Data = Join-Path $Data "Data"
}
$Data = (Resolve-Path -LiteralPath $Data).Path
foreach ($sub in @("game", "ui")) {
    if (-not (Test-Path -LiteralPath (Join-Path $Data $sub))) {
        Write-Host "AVISO: no veo $sub dentro de $Data" -ForegroundColor Yellow
    }
}

if ([string]::IsNullOrWhiteSpace($Imagen)) {
    foreach ($candidate in @(
        (Join-Path $Root "imagen.kofimg"),
        (Join-Path $Root "..\imagen.kofimg"),
        (Join-Path $Root "..\assets\imagen.kofimg"),
        (Join-Path (Get-Location) "imagen.kofimg")
    )) {
        if (Test-Path -LiteralPath $candidate) { $Imagen = $candidate; break }
    }
}
if ([string]::IsNullOrWhiteSpace($Imagen) -or -not (Test-Path -LiteralPath $Imagen)) {
    Fail "falta imagen.kofimg. Descargá el helper/builder del release."
}
$Imagen = (Resolve-Path -LiteralPath $Imagen).Path

# Validar la cabecera: build Steam 2015 x86.
$bytes = [System.IO.File]::ReadAllBytes($Imagen)
if ($bytes.Length -lt 20 -or
    [System.Text.Encoding]::ASCII.GetString($bytes, 0, 8) -ne "KOFIMG01") {
    Fail "imagen.kofimg no tiene el formato KOFIMG01."
}
$base  = [BitConverter]::ToUInt32($bytes, 8)
$size  = [BitConverter]::ToUInt32($bytes, 12)
$entry = [BitConverter]::ToUInt32($bytes, 16)
if ($base -ne 0x400000 -or $size -ne 0x297f000 -or $entry -ne 0x2d3356) {
    Fail ("imagen.kofimg no es la build Steam 2015 x86 (base=0x{0:x} size=0x{1:x} entry=0x{2:x}). Usá la imagen incluida." -f $base, $size, $entry)
}

$OutPath = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($Out)
if (Test-Path -LiteralPath $OutPath) {
    if ((Test-Path -LiteralPath (Join-Path $OutPath "Data")) -and -not $Force) {
        $answer = Read-Host "Ya existe $OutPath\Data. ¿Sobrescribir? (s/N)"
        if ($answer -notmatch '^[sSyY]') { Fail "cancelado" }
    }
    New-Item -ItemType Directory -Force -Path $OutPath | Out-Null
} else {
    New-Item -ItemType Directory -Force -Path $OutPath | Out-Null
}
Copy-Item -LiteralPath $Imagen -Destination (Join-Path $OutPath "imagen.kofimg") -Force

# Compatibilidad con PKG viejos (r1/r2): el modo HDD exigia este marcador.
# En r3 no molesta y evita el "copia incompleta" si todavia usas r2.
New-Item -ItemType File -Path (Join-Path $OutPath "copiado.ok") -Force | Out-Null

$destData = Join-Path $OutPath "Data"
if (Test-Path -LiteralPath $destData) {
    Remove-Item -LiteralPath $destData -Recurse -Force
}
Write-Host "Copiando Data..." -ForegroundColor Cyan
$robo = Get-Command robocopy.exe -ErrorAction SilentlyContinue
if ($robo) {
    $roboArgs = @($Data, $destData, "/E", "/R:1", "/W:1",
                  "/NFL", "/NDL", "/NJH", "/NJS", "/NP")
    if ($SinPeliculas) { $roboArgs += @("/XD", "movie") }
    & $robo.Source @roboArgs | Out-Null
    if ($LASTEXITCODE -ge 8) { Fail "robocopy devolvió $LASTEXITCODE" }
} else {
    Copy-Item -LiteralPath $Data -Destination $destData -Recurse -Force
    if ($SinPeliculas) {
        Remove-Item -LiteralPath (Join-Path $destData "movie") -Recurse -Force -ErrorAction SilentlyContinue
    }
}

$total = (Get-ChildItem -LiteralPath $OutPath -Recurse -File |
          Measure-Object -Property Length -Sum).Sum
Write-Host ""
Write-Host "Listo: $OutPath" -ForegroundColor Green
Write-Host ("Tamaño: {0:N2} GB" -f ($total / 1GB))
Write-Host ""
Write-Host "Subilo por FTP (binario) a:" -ForegroundColor Cyan
Write-Host "  720p : /dev_hdd0/game/KOF0J0720/USRDIR/kofj/"
Write-Host "  1080p: /dev_hdd0/game/KOF0J2108/USRDIR/kofj/"
Write-Host "o copiá la carpeta como kofj/ en la raíz de un USB FAT32."
Write-Host ""
Write-Host "Si ya instalaste el PKG r2, la imagen ya está en el USRDIR;" -ForegroundColor Yellow
Write-Host "en ese caso solo hace falta subir Data/ dentro de kofj/."
Write-Host "No generes imagen.kofimg desde el exe nuevo: no es compatible."
