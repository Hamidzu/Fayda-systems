# Download all font files referenced in CSS for offline use
Set-Location "C:\Users\Admin\Downloads\Fayda systems"

[System.Net.ServicePointManager]::SecurityProtocol = [System.Net.SecurityProtocolType]::Tls12
$wc = New-Object System.Net.WebClient

$vendorDir = "vendor\fonts"

# Process each CSS file - find font URLs and download them
$cssFiles = @("outfit.css", "spacemono.css", "notosansethiopic.css")

foreach ($cssFile in $cssFiles) {
    $cssPath = Join-Path $vendorDir $cssFile
    if (-not (Test-Path $cssPath)) {
        Write-Host "SKIP: $cssFile not found"
        continue
    }
    
    Write-Host "Processing $cssFile ..."
    $content = Get-Content $cssPath -Raw
    
    # Find all url(...) references
    $matches = [regex]::Matches($content, "url\((https://[^)]+)\)")
    $index = 0
    $baseName = $cssFile -replace '\.css$', ''
    
    foreach ($m in $matches) {
        $url = $m.Groups[1].Value
        $ext = if ($url -match '\.woff2') { "woff2" } elseif ($url -match '\.ttf') { "ttf" } else { "font" }
        $filename = "${baseName}_${index}.${ext}"
        
        Write-Host "  Downloading $filename from $url ..."
        try {
            $wc.DownloadFile($url, (Join-Path $vendorDir $filename))
            # Replace URL in CSS with local path
            $content = $content.Replace($url, $filename)
            Write-Host "    OK"
        } catch {
            Write-Host "    ERROR: $_"
        }
        $index++
    }
    
    # Save updated CSS
    Set-Content -Path $cssPath -Value $content
    Write-Host "  Updated $cssFile with local paths"
}

# Also fix Font Awesome CSS to use relative paths to webfonts
$faCss = "vendor\fontawesome\css\all.min.css"
if (Test-Path $faCss) {
    Write-Host ""
    Write-Host "Fixing Font Awesome CSS paths..."
    $faContent = Get-Content $faCss -Raw
    # Font Awesome uses ../webfonts/ relative path which should be correct
    # since CSS is in css/ and fonts are in webfonts/
    if ($faContent -match "../webfonts/") {
        Write-Host "  Font Awesome paths already correct (../webfonts/)"
    } else {
        Write-Host "  WARNING: Font Awesome paths may need manual adjustment"
    }
}

Write-Host ""
Write-Host "=== FINAL FILE LIST ==="
Get-ChildItem $vendorDir | ForEach-Object { Write-Host "  $($_.Name) - $($_.Length) bytes" }
Write-Host ""
Get-ChildItem "vendor\fontawesome\webfonts" | ForEach-Object { Write-Host "  webfonts/$($_.Name) - $($_.Length) bytes" }
Write-Host "DONE!"
