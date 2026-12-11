$sourceDir = "C:\Users\Mihir\.gemini\antigravity\scratch\jay-furniture"
$tempDir = "C:\Users\Mihir\.gemini\antigravity\scratch\jay-furniture-export"
$zipPathC = "C:\Users\Mihir\.gemini\antigravity\scratch\jay-furniture.zip"
$zipPathD = "D:\jay-furniture.zip"
$zipPathRoot = "C:\Users\Mihir\.gemini\antigravity\scratch\jay-furniture\jay-furniture.zip"

if (Test-Path $tempDir) {
    Remove-Item -Recurse -Force $tempDir
}
if (Test-Path $zipPathC) {
    Remove-Item -Force $zipPathC
}
if (Test-Path $zipPathD) {
    Remove-Item -Force $zipPathD
}

New-Item -ItemType Directory -Path $tempDir | Out-Null

# Copy source tree excluding node_modules and dist
$files = Get-ChildItem -Path $sourceDir -Recurse | Where-Object { 
    $_.FullName -notmatch '\\node_modules(\\|$)' -and 
    $_.FullName -notmatch '\\dist(\\|$)' -and
    $_.FullName -notmatch '\\\.git(\\|$)' -and
    $_.FullName -notmatch '\\jay-furniture\.zip$'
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

# Compress into D:\ drive and C:\ drive
Compress-Archive -Path "$tempDir\*" -DestinationPath $zipPathD -Force
Copy-Item -Path $zipPathD -Destination $zipPathC -Force
Copy-Item -Path $zipPathD -Destination $zipPathRoot -Force

Remove-Item -Recurse -Force $tempDir

Write-Output "ZIP_CREATED_IN_D_DRIVE: $zipPathD"
Write-Output "ZIP_CREATED_IN_C_SCRATCH: $zipPathC"
