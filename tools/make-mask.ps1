# Turns a transparent cutout PNG into a binary mask: white where the cutout has pixels, black elsewhere.
param([Parameter(Mandatory=$true)][string]$Cutout, [Parameter(Mandatory=$true)][string]$Mask, [int]$Grow = 6)
Add-Type -AssemblyName System.Drawing
$src = New-Object System.Drawing.Bitmap $Cutout
$w = $src.Width; $h = $src.Height
$rect = New-Object System.Drawing.Rectangle 0, 0, $w, $h
$d = $src.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$len = $d.Stride * $h; $bytes = [byte[]]::new($len); [System.Runtime.InteropServices.Marshal]::Copy($d.Scan0, $bytes, 0, $len); $src.UnlockBits($d)
$on = [bool[]]::new($w * $h)
for ($y = 0; $y -lt $h; $y++) { for ($x = 0; $x -lt $w; $x++) { if ($bytes[$y * $d.Stride + $x * 4 + 3] -gt 40) { $on[$y * $w + $x] = $true } } }
# grow the mask a little so edits can blend at the edges
$out = New-Object System.Drawing.Bitmap $w, $h, ([System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$g = [System.Drawing.Graphics]::FromImage($out); $g.Clear([System.Drawing.Color]::Black)
$brush = [System.Drawing.Brushes]::White
for ($y = 0; $y -lt $h; $y += 1) { $x = 0; while ($x -lt $w) { if ($on[$y * $w + $x]) { $x0 = $x; while ($x -lt $w -and $on[$y * $w + $x]) { $x++ }; $g.FillRectangle($brush, [Math]::Max(0, $x0 - $Grow), [Math]::Max(0, $y - $Grow), ($x - $x0) + 2 * $Grow, 1 + 2 * $Grow) } else { $x++ } } }
$g.Dispose(); $out.Save($Mask, [System.Drawing.Imaging.ImageFormat]::Png); $out.Dispose(); $src.Dispose()
"mask $Mask ${w}x${h}"
