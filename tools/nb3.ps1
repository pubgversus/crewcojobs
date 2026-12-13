# Nano Banana 3 helper. Sends a request JSON to gemini-nano-banana-3:generateContent and writes every
# returned image as <outPrefix>_<n>.<ext>. Key lives in .secrets/google-ai-studio.key (never committed).
# Usage: powershell -ExecutionPolicy Bypass -File tools/nb3.ps1 -Request req.json -OutPrefix out/scene
param([Parameter(Mandatory=$true)][string]$Request, [Parameter(Mandatory=$true)][string]$OutPrefix)
$root = Split-Path -Parent $PSScriptRoot
$keyFile = Join-Path $env:USERPROFILE ".claude\secrets\google-ai-studio.key"; if (-not (Test-Path $keyFile)) { $keyFile = Join-Path $root ".secrets\google-ai-studio.key" }; $key = (Get-Content -Raw $keyFile).Trim()
$body = Get-Content -Raw $Request
$uri = "https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent"
$resp = Invoke-RestMethod -Uri $uri -Method Post -ContentType "application/json; charset=utf-8" -Headers @{ "x-goog-api-key" = $key } -Body ([Text.Encoding]::UTF8.GetBytes($body)) -TimeoutSec 600
$i = 0
foreach ($cand in $resp.candidates) { foreach ($p in $cand.content.parts) {
  if ($p.inlineData) {
    $ext = switch ($p.inlineData.mimeType) { "image/png" { "png" } "image/svg+xml" { "svg" } "image/webp" { "webp" } default { "jpg" } }
    $path = "${OutPrefix}_$i.$ext"
    [IO.File]::WriteAllBytes($path, [Convert]::FromBase64String($p.inlineData.data))
    Write-Host "wrote $path ($([math]::Round((Get-Item $path).Length/1KB)) KB)"; $i++
  } elseif ($p.text) { Write-Host "text: $($p.text)" }
} }
if ($i -eq 0) { Write-Host ($resp | ConvertTo-Json -Depth 6) }
Write-Host "images: $i"
