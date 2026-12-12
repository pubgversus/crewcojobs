# Builds site icons from assets/logo.png: white letters + orange outline on a dark rounded square.
# Usage: powershell -ExecutionPolicy Bypass -File tools/make-favicon.ps1
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$src = New-Object System.Drawing.Bitmap (Join-Path $root "assets\logo.png")
# 1. recolor: charcoal -> white (keep orange, keep alpha)
$rect = New-Object System.Drawing.Rectangle 0, 0, $src.Width, $src.Height
$data = $src.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadWrite, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$len = $data.Stride * $src.Height; $bytes = [byte[]]::new($len)
[System.Runtime.InteropServices.Marshal]::Copy($data.Scan0, $bytes, 0, $len)
for ($i = 0; $i -lt $len; $i += 4) {
  if ($bytes[$i+3] -eq 0) { continue }
  $b = $bytes[$i]; $g = $bytes[$i+1]; $r = $bytes[$i+2]
  $max = [Math]::Max($r, [Math]::Max($g, $b)); $min = [Math]::Min($r, [Math]::Min($g, $b))
  $sat = if ($max -eq 0) { 0 } else { ($max - $min) / $max }
  if ($sat -lt 0.28) { $bytes[$i] = 255; $bytes[$i+1] = 255; $bytes[$i+2] = 255 }
}
[System.Runtime.InteropServices.Marshal]::Copy($bytes, 0, $data.Scan0, $len)
$src.UnlockBits($data)
# 2. compose onto dark rounded squares at several sizes
function Make-Icon($size, $name) {
  $bmp = New-Object System.Drawing.Bitmap $size, $size
  $gfx = [System.Drawing.Graphics]::FromImage($bmp)
  $gfx.SmoothingMode = 'AntiAlias'; $gfx.InterpolationMode = 'HighQualityBicubic'; $gfx.Clear([System.Drawing.Color]::Transparent)
  $radius = [int]($size * 0.2); $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $radius * 2
  $path.AddArc(0, 0, $d, $d, 180, 90); $path.AddArc($size - $d, 0, $d, $d, 270, 90)
  $path.AddArc($size - $d, $size - $d, $d, $d, 0, 90); $path.AddArc(0, $size - $d, $d, $d, 90, 90); $path.CloseFigure()
  $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 31, 31, 31))
  $gfx.FillPath($brush, $path)
  $w = [int]($size * 0.92); $h = [int]($w * $src.Height / $src.Width)
  $gfx.DrawImage($src, [int](($size - $w) / 2), [int](($size - $h) / 2), $w, $h)
  $gfx.Dispose()
  $bmp.Save((Join-Path $root "assets\$name"), [System.Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose()
}
Make-Icon 512 "icon-512.png"; Make-Icon 192 "icon-192.png"; Make-Icon 180 "apple-touch-icon.png"; Make-Icon 48 "favicon-48.png"; Make-Icon 32 "favicon-32.png"
$src.Dispose(); Write-Host "icons written"
