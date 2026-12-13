# Gauntlet stage 1: character consistency (6 scenes), SVG icon set, segmentation cutouts for masks.
$root = Split-Path -Parent $PSScriptRoot
$keyFile = Join-Path $env:USERPROFILE ".claude\secrets\google-ai-studio.key"; $key = (Get-Content -Raw $keyFile).Trim()
$uri = "https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent"
$out = Join-Path $root "research\gauntlet"
function Call($parts, $imageConfig, $prefix, $thinking = "medium") {
  $req = @{ contents = @(@{ parts = $parts }); generationConfig = @{ responseModalities = @("IMAGE"); thinkingConfig = @{ thinkingLevel = $thinking }; imageConfig = $imageConfig } } | ConvertTo-Json -Depth 10 -Compress
  try { $resp = Invoke-RestMethod -Uri $uri -Method Post -ContentType "application/json; charset=utf-8" -Headers @{ "x-goog-api-key" = $key } -Body ([Text.Encoding]::UTF8.GetBytes($req)) -TimeoutSec 900 }
  catch { Write-Host "FAIL $prefix : $($_.Exception.Message)"; return }
  $i = 0
  foreach ($cand in $resp.candidates) { foreach ($p in $cand.content.parts) { if ($p.inlineData) {
    $ext = switch ($p.inlineData.mimeType) { "image/png" { "png" } "image/svg+xml" { "svg" } default { "jpg" } }
    $path = Join-Path $out "$prefix`_$i.$ext"; [IO.File]::WriteAllBytes($path, [Convert]::FromBase64String($p.inlineData.data)); Write-Host "wrote $path"; $i++ }
    elseif ($p.text) { Write-Host "text($prefix): $($p.text.Substring(0, [Math]::Min(200, $p.text.Length)))" } } }
  if ($i -eq 0) { Write-Host "no image for $prefix" }
}
$hero = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Join-Path $root ".secrets\gen\v2-hero_0.jpg")))
$ref = @{ inlineData = @{ mimeType = "image/jpeg"; data = $hero } }
$who = "The reference photo shows four Crew Company workers: a Latino man in his 30s with short dark hair, a Black woman with braids tied back, a white man with a beard and a tan cap, and a young Latina woman with a ponytail. All wear plain bright orange t-shirts and khaki work pants. Keep these exact same four people, with the same faces, hair, builds and clothing, recognizable as the same individuals."
$scenes = @(
 @("faces-barn", "Photograph the same four people inside a turkey barn, walking the aisle among white turkeys, morning light through side curtains."),
 @("faces-beets", "Photograph the same four people on a sugar beet field in October, loading beets by hand near a pile, overcast sky."),
 @("faces-hotel", "Photograph the same four people in a hotel hallway with a housekeeping cart, one pushing it, others carrying fresh linens."),
 @("faces-truck", "Photograph the same four people climbing into and leaning on a white crew-cab pickup at sunrise in a farmyard."),
 @("faces-table", "Photograph the same four people at a farmhouse kitchen table with a farmer, shaking hands over paperwork and coffee."),
 @("faces-dusk", "Photograph the same four people at dusk packing shovels and buckets into a truck bed, tired and smiling, barn silhouette behind.")
)
foreach ($s in $scenes) { Call @($ref, @{ text = "$who $($s[1]) Photorealistic, 35mm documentary style, natural light, no text." }) @{ aspectRatio = "16:9" } $s[0] }
# SVG icon set
Call @(@{ text = "Create a set of five flat line icons for a labor staffing company as one editable layered SVG, icons in a single horizontal row with equal spacing, transparent background, 2px rounded strokes, deep green #1F4D3A lines with one orange #E85D1F accent per icon, each icon inside its own <g> group with an id: (1) id=turkey-barn: a barn with a turkey; (2) id=harvest: a sugar beet with leaves and a corn tassel; (3) id=barn-cleanout: a shovel crossed with a pitchfork in front of a barn door; (4) id=hotel-cleaning: a made bed with a spray bottle; (5) id=handyman: a moving box with a wrench. No text." }) @{ aspectRatio = "16:9"; task = "SVG_LAYERING" } "svg-icons" "high"
# Segmentation cutouts for masks
Call @($ref, @{ text = "Isolate ONLY the four orange t-shirts worn by the workers onto a transparent background, at their exact original pixel positions and scale, full canvas, crisp edges, nothing else." }) @{ aspectRatio = "16:9"; background = "transparent" } "seg-shirts" "high"
Call @($ref, @{ text = "Isolate ONLY the yellow bucket onto a transparent background, at its exact original pixel position and scale, full canvas, crisp edges, nothing else." }) @{ aspectRatio = "16:9"; background = "transparent" } "seg-bucket" "high"
Write-Host "stage 1 done"
