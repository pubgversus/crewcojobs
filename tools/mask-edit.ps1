# Hard-mask edit: only white mask pixels may change. Usage: mask-edit.ps1 -Base photo.jpg -Mask mask.png -Prompt "..." -Out out.png
param([Parameter(Mandatory=$true)][string]$Base, [Parameter(Mandatory=$true)][string]$Mask, [Parameter(Mandatory=$true)][string]$Prompt, [Parameter(Mandatory=$true)][string]$Out, [string]$Size = "2K")
$key = (Get-Content -Raw (Join-Path $env:USERPROFILE ".claude\secrets\google-ai-studio.key")).Trim()
$b64 = { param($p) [Convert]::ToBase64String([IO.File]::ReadAllBytes($p)) }
$bm = if ($Base -match '\.png$') { "image/png" } else { "image/jpeg" }
$req = @{ contents = @(@{ parts = @(
  @{ inlineData = @{ mimeType = $bm; data = (& $b64 $Base) }; imageMetadata = @{ referenceType = "BASE_IMAGE" } },
  @{ inlineData = @{ mimeType = "image/png"; data = (& $b64 $Mask) }; imageMetadata = @{ referenceType = "MASK" } },
  @{ text = $Prompt }) });
  generationConfig = @{ responseModalities = @("IMAGE"); thinkingConfig = @{ thinkingLevel = "high" }; imageConfig = @{ aspectRatio = "16:9"; imageSize = $Size } } } | ConvertTo-Json -Depth 10 -Compress
$uri = "https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent"
try { $resp = Invoke-RestMethod -Uri $uri -Method Post -ContentType "application/json; charset=utf-8" -Headers @{ "x-goog-api-key" = $key } -Body ([Text.Encoding]::UTF8.GetBytes($req)) -TimeoutSec 900 }
catch { $msg = $_.Exception.Message; try { $sr = New-Object IO.StreamReader($_.Exception.Response.GetResponseStream()); $msg += " :: " + $sr.ReadToEnd().Substring(0, 400) } catch {}; Write-Host "FAIL: $msg"; exit 1 }
$p = $resp.candidates[0].content.parts | Where-Object { $_.inlineData } | Select-Object -First 1
if ($p) { [IO.File]::WriteAllBytes($Out, [Convert]::FromBase64String($p.inlineData.data)); "wrote $Out" } else { "no image"; $resp | ConvertTo-Json -Depth 5 }
