# Download Font Awesome and Google Fonts for offline use
Set-Location "C:\Users\Admin\Downloads\Fayda systems"

# Create vendor directories
$vendorDir = "vendor"
New-Item -ItemType Directory -Path "$vendorDir\fontawesome\css" -Force | Out-Null
New-Item -ItemType Directory -Path "$vendorDir\fontawesome\webfonts" -Force | Out-Null
New-Item -ItemType Directory -Path "$vendorDir\fonts" -Force | Out-Null

Write-Host "Downloading Font Awesome CSS..."
try {
    [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.SecurityProtocolType]::Tls12
    $wc = New-Object System.Net.WebClient
    $wc.DownloadFile("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css", "$vendorDir\fontawesome\css\all.min.css")
    Write-Host "  CSS downloaded OK"
} catch {
    Write-Host "  ERROR downloading CSS: $_"
}

# Download the webfont files that Font Awesome needs
$webfontFiles = @(
    "fa-solid-900.woff2",
    "fa-regular-400.woff2",
    "fa-brands-400.woff2"
)

foreach ($f in $webfontFiles) {
    Write-Host "Downloading webfont: $f ..."
    try {
        $wc.DownloadFile("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/webfonts/$f", "$vendorDir\fontawesome\webfonts\$f")
        Write-Host "  OK"
    } catch {
        Write-Host "  ERROR: $_"
    }
}

# Download Google Fonts (woff2 files)
# Outfit
Write-Host "Downloading Outfit font..."
try {
    $wc.Headers.Set("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
    $cssContent = $wc.DownloadString("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap")
    
    # Extract woff2 URLs and download them
    $urls = [regex]::Matches($cssContent, "url\(([^)]+\.woff2)\)")
    $index = 0
    foreach ($match in $urls) {
        $url = $match.Groups[1].Value
        $filename = "outfit_$index.woff2"
        $wc.DownloadFile($url, "$vendorDir\fonts\$filename")
        $cssContent = $cssContent.Replace($url, "../fonts/$filename")
        Write-Host "  Downloaded $filename"
        $index++
    }
    Set-Content -Path "$vendorDir\fonts\outfit.css" -Value $cssContent
    Write-Host "  Outfit CSS saved"
} catch {
    Write-Host "  ERROR: $_"
}

# Space Mono
Write-Host "Downloading Space Mono font..."
try {
    $cssContent = $wc.DownloadString("https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap")
    $urls = [regex]::Matches($cssContent, "url\(([^)]+\.woff2)\)")
    $index = 0
    foreach ($match in $urls) {
        $url = $match.Groups[1].Value
        $filename = "spacemono_$index.woff2"
        $wc.DownloadFile($url, "$vendorDir\fonts\$filename")
        $cssContent = $cssContent.Replace($url, "../fonts/$filename")
        Write-Host "  Downloaded $filename"
        $index++
    }
    Set-Content -Path "$vendorDir\fonts\spacemono.css" -Value $cssContent
    Write-Host "  Space Mono CSS saved"
} catch {
    Write-Host "  ERROR: $_"
}

# Noto Sans Ethiopic
Write-Host "Downloading Noto Sans Ethiopic font..."
try {
    $cssContent = $wc.DownloadString("https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;600;700&display=swap")
    $urls = [regex]::Matches($cssContent, "url\(([^)]+\.woff2)\)")
    $index = 0
    foreach ($match in $urls) {
        $url = $match.Groups[1].Value
        $filename = "notosansethiopic_$index.woff2"
        $wc.DownloadFile($url, "$vendorDir\fonts\$filename")
        $cssContent = $cssContent.Replace($url, "../fonts/$filename")
        Write-Host "  Downloaded $filename"
        $index++
    }
    Set-Content -Path "$vendorDir\fonts\notosansethiopic.css" -Value $cssContent
    Write-Host "  Noto Sans Ethiopic CSS saved"
} catch {
    Write-Host "  ERROR: $_"
}

Write-Host ""
Write-Host "=== DOWNLOAD SUMMARY ==="
Write-Host "Font Awesome CSS:" (Test-Path "$vendorDir\fontawesome\css\all.min.css")
Get-ChildItem "$vendorDir\fontawesome\webfonts" | ForEach-Object { Write-Host "  Webfont: $($_.Name) ($($_.Length) bytes)" }
Get-ChildItem "$vendorDir\fonts" | ForEach-Object { Write-Host "  Font: $($_.Name) ($($_.Length) bytes)" }
Write-Host "DONE!"
