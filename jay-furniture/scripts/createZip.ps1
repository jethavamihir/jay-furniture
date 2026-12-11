$sourceDir = "C:\Users\Mihir\.gemini\antigravity\scratch\jay-furniture"
$tempDir = "C:\Users\Mihir\.gemini\antigravity\scratch\jay-furniture-export"
$zipPath = "C:\Users\Mihir\.gemini\antigravity\scratch\jay-furniture.zip"

if (Test-Path $tempDir) {
    Remove-Item -Recurse -Force $tempDir
}
if (Test-Path $zipPath) {
    Remove-Item -Force $zipPath
}

New-Item -ItemType Directory -Path $tempDir | Out-Null

# Copy source tree excluding node_modules and dist
$files = Get-ChildItem -Path $sourceDir -Recurse | Where-Object { 
    $_.FullName -notmatch '\\node_modules(\\|$)' -and 
    $_.FullName -notmatch '\\dist(\\|$)' -and
    $_.FullName -notmatch '\\\.git(\\|$)'
}

foreach ($item in $files) {
    $relativePath = $item.FullName.Substring($sourceDir.Length + 1)
    $targetPath = Join-Path $tempDir $relativePath
    if ($item.PSIsContainer) {
        if (-not (Test-Path $targetPath)) {
            New-Item -ItemType Directory -Path $targetPath | Out-Null
        }
    } else {
        $parentDir = Split-Path $targetPath
        if (-not (Test-Path $parentDir)) {
            New-Item -ItemType Directory -Path $parentDir | Out-Null
        }
        Copy-Item -Path $item.FullName -Destination $targetPath -Force
    }
}

Compress-Archive -Path "$tempDir\*" -DestinationPath $zipPath -Force
Remove-Item -Recurse -Force $tempDir

Write-Output "ZIP_CREATED_SUCCESSFULLY: $zipPath"
