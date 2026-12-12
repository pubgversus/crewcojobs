# Recolors the Crew Company logo: grey pixels -> charcoal, orange outline kept, alpha preserved.
# Usage: powershell -ExecutionPolicy Bypass -File tools/recolor-logo.ps1
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$src = Join-Path $root "research\current-logo.png"
$dst = Join-Path $root "assets\logo.png"
$bmp = New-Object System.Drawing.Bitmap $src
$rect = New-Object System.Drawing.Rectangle 0, 0, $bmp.Width, $bmp.Height
$data = $bmp.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadWrite, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$len = $data.Stride * $bmp.Height
$bytes = [byte[]]::new($len)
[System.Runtime.InteropServices.Marshal]::Copy($data.Scan0, $bytes, 0, $len)
$ink = @(31, 31, 31)        # charcoal B,G,R order below
for ($i = 0; $i -lt $len; $i += 4) {
  $b = $bytes[$i]; $g = $bytes[$i+1]; $r = $bytes[$i+2]; $a = $bytes[$i+3]
  if ($a -eq 0) { continue }
  $max = [Math]::Max($r, [Math]::Max($g, $b)); $min = [Math]::Min($r, [Math]::Min($g, $b))
  $sat = if ($max -eq 0) { 0 } else { ($max - $min) / $max }
  if ($sat -lt 0.28) {
    # grey (dark swoosh/letters or light "COMPANY"): darken to charcoal; keep anti-aliased edges via alpha
    $bytes[$i] = 31; $bytes[$i+1] = 31; $bytes[$i+2] = 31
  } elseif ($sat -lt 0.55) {
    # mixed edge pixel between grey and orange: pull toward orange
    $bytes[$i] = [byte]([Math]::Min(255, $b * 0.6)); $bytes[$i+1] = [byte]([Math]::Min(255, $g * 0.9)); $bytes[$i+2] = [byte]([Math]::Min(255, $r * 1.1))
  }
}
[System.Runtime.InteropServices.Marshal]::Copy($bytes, 0, $data.Scan0, $len)
$bmp.UnlockBits($data)
$bmp.Save($dst, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
Write-Host "Wrote $dst"
