# Resizes split layers .secrets/gen/L-<name>_{0,1,2}.* into assets/<name>-bg.jpg, <name>-mid.png, <name>-fg.png (1920 wide).
param([Parameter(Mandatory=$true)][string]$Name, [int]$Width = 1920)
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
function Resize($src, $dst, $w, $jpeg) {
  $img = [System.Drawing.Image]::FromFile($src); $h = [int]($img.Height * $w / $img.Width)
  $bmp = New-Object System.Drawing.Bitmap $w, $h, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp); $g.InterpolationMode = 'HighQualityBicubic'; $g.CompositingMode = 'SourceCopy'
  $g.Clear([System.Drawing.Color]::Transparent); $g.DrawImage($img, 0, 0, $w, $h); $g.Dispose()
  if ($jpeg) { $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
    $ep = New-Object System.Drawing.Imaging.EncoderParameters 1; $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality, [long]82); $bmp.Save($dst, $codec, $ep) }
  else { $bmp.Save($dst, [System.Drawing.Imaging.ImageFormat]::Png) }
  $bmp.Dispose(); $img.Dispose(); "{0}: {1} KB" -f (Split-Path -Leaf $dst), [math]::Round((Get-Item $dst).Length / 1KB)
}
$g0 = Get-ChildItem (Join-Path $root ".secrets\gen") -Filter "L-${Name}_0.*" | Select-Object -First 1
$g1 = Get-ChildItem (Join-Path $root ".secrets\gen") -Filter "L-${Name}_1.*" | Select-Object -First 1
$g2 = Get-ChildItem (Join-Path $root ".secrets\gen") -Filter "L-${Name}_2.*" | Select-Object -First 1
Resize $g0.FullName (Join-Path $root "assets\$Name-bg.jpg") $Width $true
Resize $g1.FullName (Join-Path $root "assets\$Name-mid.png") $Width $false
if ($g2) { Resize $g2.FullName (Join-Path $root "assets\$Name-fg.png") $Width $false }
