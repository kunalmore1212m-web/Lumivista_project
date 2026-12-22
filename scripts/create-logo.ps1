Add-Type -AssemblyName System.Drawing
$logoPath = Join-Path (Get-Location) 'src\assets\logo.png'
Write-Output $logoPath
