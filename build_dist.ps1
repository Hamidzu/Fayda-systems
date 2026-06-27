# Build distribution script for Print OS
Set-Location "C:\Users\Admin\Downloads\Fayda systems"

$appDir = "test-extract\resources\app"
if (Test-Path $appDir) { Remove-Item $appDir -Recurse -Force }
New-Item -ItemType Directory -Path $appDir -Force | Out-Null

# Copy application files
Copy-Item "main.js" -Destination $appDir
Copy-Item "index.html" -Destination $appDir
Copy-Item "app.js" -Destination $appDir
Copy-Item "db.js" -Destination $appDir
Copy-Item "styles.css" -Destination $appDir
Copy-Item "package.json" -Destination $appDir

Write-Host "Files copied to resources\app:"
Get-ChildItem $appDir | Format-Table Name, Length -AutoSize

# Rename electron.exe to PrintOS.exe
$exeSrc = "test-extract\electron.exe"
$exeDst = "test-extract\PrintOS.exe"
if (Test-Path $exeDst) { Remove-Item $exeDst -Force }
Copy-Item $exeSrc -Destination $exeDst

Write-Host "PrintOS.exe created: $(Test-Path $exeDst)"
Write-Host "Assembly complete!"
