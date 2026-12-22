# Genera los dos PDF del CV a partir de plantilla.html, con el Edge instalado en Windows.
# El perfil temporal va en modo InPrivate para no tocar la cuenta de Edge de la PC.
$ErrorActionPreference = 'Stop'

$edge = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw 'No se encontró Microsoft Edge.' }

$plantilla = ([Uri](Join-Path $PSScriptRoot 'plantilla.html')).AbsoluteUri
$perfil = Join-Path ([IO.Path]::GetTempPath()) "cv-edge-$([Guid]::NewGuid())"

try {
  foreach ($idioma in 'es', 'en') {
    $pdf = Join-Path $PSScriptRoot "arturo-mandujano-cv-$idioma.pdf"
    $argumentos = @(
      '--headless=new', '--inprivate', '--disable-sync', '--no-first-run', '--no-pdf-header-footer',
      "--user-data-dir=`"$perfil`"", "--print-to-pdf=`"$pdf`"", "`"${plantilla}?lang=$idioma`""
    )
    $antes = Get-Date
    Start-Process -FilePath $edge -ArgumentList $argumentos -Wait -WindowStyle Hidden
    if (-not (Test-Path $pdf) -or (Get-Item $pdf).LastWriteTime -lt $antes) { throw "No se generó $pdf" }
    Get-Item $pdf | Select-Object Name, Length
  }
}
finally {
  if (Test-Path $perfil) { Remove-Item -Recurse -Force $perfil -ErrorAction SilentlyContinue }
}
