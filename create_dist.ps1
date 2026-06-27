# Create final distribution
Set-Location "C:\Users\Admin\Downloads\Fayda systems"

$distDir = "C:\Users\Admin\Downloads\PrintOS-v1.0"
$zipFile = "C:\Users\Admin\Downloads\PrintOS-v1.0.zip"

# Clean previous builds
if (Test-Path $distDir) { Remove-Item $distDir -Recurse -Force }
if (Test-Path $zipFile) { Remove-Item $zipFile -Force }

# Copy the entire test-extract as the distribution
Write-Host "Copying distribution files..."
Copy-Item "test-extract" -Destination $distDir -Recurse

# Remove the original electron.exe (we have PrintOS.exe)
$oldExe = Join-Path $distDir "electron.exe"
if (Test-Path $oldExe) { Remove-Item $oldExe -Force }

# Remove the default_app.asar (not needed since we have resources/app)
$defaultAsar = Join-Path $distDir "resources\default_app.asar"
if (Test-Path $defaultAsar) { Remove-Item $defaultAsar -Force }

Write-Host "Distribution folder contents:"
Get-ChildItem $distDir | Format-Table Name, Length -AutoSize

Write-Host ""
Write-Host "App folder contents:"
Get-ChildItem (Join-Path $distDir "resources\app") | Format-Table Name, Length -AutoSize

# Create ZIP
Write-Host "Creating ZIP archive..."
Compress-Archive -Path "$distDir\*" -DestinationPath $zipFile -Force
$zipSize = (Get-Item $zipFile).Length / 1MB
Write-Host "ZIP created: $zipFile (${zipSize:N1} MB)"
Write-Host "DONE!"
