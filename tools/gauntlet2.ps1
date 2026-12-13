# Gauntlet stage 2: brand mockups, depth maps, grounded landmark, 8K upscale.
$root = Split-Path -Parent $PSScriptRoot
$keyFile = Join-Path $env:USERPROFILE ".claude\secrets\google-ai-studio.key"; $key = (Get-Content -Raw $keyFile).Trim()
$uri = "https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent"
$out = Join-Path $root "research\gauntlet"
function Call($parts, $imageConfig, $prefix, $thinking = "medium", $tools = $null) {
  $gc = @{ responseModalities = @("IMAGE"); thinkingConfig = @{ thinkingLevel = $thinking }; imageConfig = $imageConfig }
  $body = @{ contents = @(@{ parts = $parts }); generationConfig = $gc }
  if ($tools) { $body.tools = $tools }
  $req = $body | ConvertTo-Json -Depth 10 -Compress
  try { $resp = Invoke-RestMethod -Uri $uri -Method Post -ContentType "application/json; charset=utf-8" -Headers @{ "x-goog-api-key" = $key } -Body ([Text.Encoding]::UTF8.GetBytes($req)) -TimeoutSec 900 }
  catch { $msg = $_.Exception.Message; try { $sr = New-Object IO.StreamReader($_.Exception.Response.GetResponseStream()); $msg += " :: " + $sr.ReadToEnd().Substring(0, 300) } catch {}; Write-Host "FAIL $prefix : $msg"; return }
  $i = 0
  foreach ($cand in $resp.candidates) { foreach ($p in $cand.content.parts) { if ($p.inlineData) {
    $ext = switch ($p.inlineData.mimeType) { "image/png" { "png" } "image/svg+xml" { "svg" } default { "jpg" } }
    $path = Join-Path $out "$prefix`_$i.$ext"; [IO.File]::WriteAllBytes($path, [Convert]::FromBase64String($p.inlineData.data)); Write-Host "wrote $path"; $i++ }
    elseif ($p.text) { Write-Host "text($prefix): $($p.text.Substring(0, [Math]::Min(200, $p.text.Length)))" } } }
  if ($i -eq 0) { Write-Host "no image for $prefix" }
}
$b64 = { param($p) [Convert]::ToBase64String([IO.File]::ReadAllBytes($p)) }
$logo = @{ inlineData = @{ mimeType = "image/png"; data = (& $b64 (Join-Path $root "assets\logo.png")) } }
# Brand mockups
Call @($logo, @{ text = "Reference: the official Crew Company logo above; reproduce it exactly wherever it appears. Photograph a brand mockup scene on a Minnesota farmyard at golden hour: a white crew-cab pickup with the logo as a large vinyl wrap on the door and a magnetic sign on the tailgate; a worker in a bright orange polo with the logo embroidered small on the left chest; a corrugated yard sign staked in the grass with the logo and the words CREW COMPANY and (320) 262-3510; a business card held toward the camera reading Crew Company, LLC, (320) 262-3510, crewcojobs.com. Photorealistic, correct perspective on curved surfaces, legible text." }) @{ aspectRatio = "16:9"; imageSize = "2K" } "mockups" "high"
# Depth maps for the five site photos
foreach ($n in @("hero","turkey","beets","hotel","barn")) {
  $img = @{ inlineData = @{ mimeType = "image/jpeg"; data = (& $b64 (Join-Path $root ".secrets\gen\v2-$n`_0.jpg")) } }
  Call @($img, @{ text = "Produce a dense, pixel-aligned monocular metric depth map of this photo as a grayscale image at the exact same framing: near objects bright white, far objects black, smooth gradients, no outlines, no text." }) @{ aspectRatio = "16:9" } "depth-$n" "medium"
}
# Grounded landmark
Call @(@{ text = "Using Google Search to get the real landmark right, photograph four Crew Company workers in plain bright orange t-shirts and khaki pants standing in front of the actual Willmar, Minnesota water tower, as it really looks, on a sunny day. Photorealistic, 35mm." }) @{ aspectRatio = "16:9" } "grounded-willmar" "high" @(@{ googleSearch = @{} })
# 8K upscale of flyer B
$fly = @{ inlineData = @{ mimeType = "image/jpeg"; data = (& $b64 (Join-Path $root "research\flyers\flyer-B.jpg")) } }
Call @($fly, @{ text = "Upscale this flyer to 8K, preserving composition, colors and every letter exactly." }) @{ aspectRatio = "3:4"; imageSize = "8K"; task = "UPSCALE" } "flyerB-8k" "minimal"
Write-Host "stage 2 done"
