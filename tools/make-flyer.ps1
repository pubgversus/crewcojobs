# Generates print flyer concepts with gemini-nano-banana-3 using the real logo and a crew photo as references.
# Usage: powershell -ExecutionPolicy Bypass -File tools/make-flyer.ps1 -Name A -Size 2K -Prompt "..."
param([Parameter(Mandatory=$true)][string]$Name, [string]$Size = "2K", [Parameter(Mandatory=$true)][string]$Prompt)
$root = Split-Path -Parent $PSScriptRoot
$keyFile = Join-Path $env:USERPROFILE ".claude\secrets\google-ai-studio.key"; if (-not (Test-Path $keyFile)) { $keyFile = Join-Path $root ".secrets\google-ai-studio.key" }
$key = (Get-Content -Raw $keyFile).Trim()
$logo = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Join-Path $root "assets\logo.png")))
$photo = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Join-Path $root ".secrets\gen\v2-hero_0.jpg")))
$req = @{ contents = @(@{ parts = @(
    @{ inlineData = @{ mimeType = "image/png"; data = $logo } },
    @{ text = "Reference 1 (above): the company's official logo. Reproduce it exactly, do not redraw or restyle it." },
    @{ inlineData = @{ mimeType = "image/jpeg"; data = $photo } },
    @{ text = "Reference 2 (above): the company's crew, for look and uniform (plain bright orange t-shirts, mixed crew)." },
    @{ text = $Prompt }) });
  generationConfig = @{ responseModalities = @("IMAGE"); thinkingConfig = @{ thinkingLevel = "high" }; imageConfig = @{ aspectRatio = "3:4"; imageSize = $Size } } } | ConvertTo-Json -Depth 8 -Compress
$uri = "https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent"
$resp = Invoke-RestMethod -Uri $uri -Method Post -ContentType "application/json; charset=utf-8" -Headers @{ "x-goog-api-key" = $key } -Body ([Text.Encoding]::UTF8.GetBytes($req)) -TimeoutSec 900
$i = 0
foreach ($cand in $resp.candidates) { foreach ($p in $cand.content.parts) { if ($p.inlineData) {
  $ext = if ($p.inlineData.mimeType -eq "image/png") { "png" } else { "jpg" }
  $path = Join-Path $root "research\flyers\flyer-$Name.$ext"; [IO.File]::WriteAllBytes($path, [Convert]::FromBase64String($p.inlineData.data))
  Write-Host "wrote $path ($([math]::Round((Get-Item $path).Length/1KB)) KB)"; $i++ } elseif ($p.text) { Write-Host "text: $($p.text)" } } }
Write-Host "images: $i"
