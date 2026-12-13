# Splits a generated photo into full-canvas layers with gemini-nano-banana-3 layer decomposition.
# Usage: powershell -ExecutionPolicy Bypass -File tools/split-layers.ps1 -Image .secrets/gen/v2-hero_0.jpg -Prompt "..." -OutPrefix .secrets/gen/L-hero
param([Parameter(Mandatory=$true)][string]$Image, [Parameter(Mandatory=$true)][string]$Prompt, [Parameter(Mandatory=$true)][string]$OutPrefix)
$root = Split-Path -Parent $PSScriptRoot
$keyFile = Join-Path $env:USERPROFILE ".claude\secrets\google-ai-studio.key"; if (-not (Test-Path $keyFile)) { $keyFile = Join-Path $root ".secrets\google-ai-studio.key" }; $key = (Get-Content -Raw $keyFile).Trim()
$mime = if ($Image -match '\.png$') { "image/png" } else { "image/jpeg" }
$b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($Image))
$req = @{ contents = @(@{ parts = @(@{ inlineData = @{ mimeType = $mime; data = $b64 } }, @{ text = $Prompt }) });
          generationConfig = @{ responseModalities = @("IMAGE"); thinkingConfig = @{ thinkingLevel = "high" }; imageConfig = @{ aspectRatio = "16:9"; imageSize = "2K" } } } | ConvertTo-Json -Depth 8 -Compress
$uri = "https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent"
$resp = Invoke-RestMethod -Uri $uri -Method Post -ContentType "application/json; charset=utf-8" -Headers @{ "x-goog-api-key" = $key } -Body ([Text.Encoding]::UTF8.GetBytes($req)) -TimeoutSec 900
$i = 0
foreach ($cand in $resp.candidates) { foreach ($p in $cand.content.parts) { if ($p.inlineData) {
  $ext = if ($p.inlineData.mimeType -eq "image/png") { "png" } else { "jpg" }
  $path = "${OutPrefix}_$i.$ext"; [IO.File]::WriteAllBytes($path, [Convert]::FromBase64String($p.inlineData.data))
  Write-Host "wrote $path ($([math]::Round((Get-Item $path).Length/1KB)) KB)"; $i++ } } }
Write-Host "layers: $i"
