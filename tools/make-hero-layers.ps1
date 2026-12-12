# Resizes the generated hero layers (.secrets/gen/hero_*) for the web into assets/.
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
function Resize($src, $dst, $w, $jpeg) {
  $img = [System.Drawing.Image]::FromFile($src)
  $h = [int]($img.Height * $w / $img.Width)
  $bmp = New-Object System.Drawing.Bitmap $w, $h, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp); $g.InterpolationMode = 'HighQualityBicubic'; $g.CompositingMode = 'SourceCopy'
  $g.Clear([System.Drawing.Color]::Transparent); $g.DrawImage($img, 0, 0, $w, $h); $g.Dispose()
  if ($jpeg) {
    $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
    $ep = New-Object System.Drawing.Imaging.EncoderParameters 1
    $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality, [long]82)
    $bmp.Save($dst, $codec, $ep)
  } else { $bmp.Save($dst, [System.Drawing.Imaging.ImageFormat]::Png) }
  $bmp.Dispose(); $img.Dispose()
  "{0}: {1} KB" -f (Split-Path -Leaf $dst), [math]::Round((Get-Item $dst).Length / 1KB)
}
Resize (Join-Path $root ".secrets\gen\hero_0.jpg") (Join-Path $root "assets\hero-bg.jpg") 1920 $true
Resize (Join-Path $root ".secrets\gen\hero_1.png") (Join-Path $root "assets\hero-crew.png") 1920 $false
Resize (Join-Path $root ".secrets\gen\hero_2.png") (Join-Path $root "assets\hero-corn.png") 1920 $false
