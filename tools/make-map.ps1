# Generates research/mn-map.svg (static service-area map). Paste the <svg> into index.html inside .map-static.
# Builds a static SVG map of west-central Minnesota: state outline, 90-mile ring, towns plotted once.
$root = Split-Path -Parent $PSScriptRoot; $j = Get-Content -Raw (Join-Path $PSScriptRoot "us-states.json") | ConvertFrom-Json
$mn = $j.features | Where-Object { $_.properties.name -eq "Minnesota" }
$lat0 = 45.1219; $lon0 = -95.0433; $k = 92.0; $cx = 300; $cy = 330
$cosl = [Math]::Cos($lat0 * [Math]::PI / 180)
function P($lon, $lat) { $x = $cx + ($lon - $lon0) * $cosl * $k; $y = $cy - ($lat - $lat0) * $k; return ("{0:0.0},{1:0.0}" -f $x, $y) }
$paths = @()
$geom = $mn.geometry
if ($geom.type -eq "Polygon") { $polys = @(, $geom.coordinates) } else { $polys = $geom.coordinates }
for ($pi = 0; $pi -lt $polys.Count; $pi++) { $poly = $polys[$pi]
  for ($ri = 0; $ri -lt $poly.Count; $ri++) { $ring = $poly[$ri]; $pts = New-Object System.Collections.Generic.List[string]
    for ($ci = 0; $ci -lt $ring.Count; $ci++) { $c = $ring[$ci]; $pts.Add((P ([double]$c[0]) ([double]$c[1]))) }
    $paths += ("M" + ($pts -join " L") + " Z") } }
$state = $paths -join " "
# 90 miles = 144.8 km; 1 deg lat = 111.2 km → ring radius in px
$r90 = 144.8 / 111.2 * $k; $r50 = 80.5 / 111.2 * $k
$towns = @(
 @("Fergus Falls",46.2830,-96.0776,"end",-9,4), @("Alexandria",45.8852,-95.3775,"start",9,4), @("Sauk Centre",45.7375,-94.9522,"start",9,4),
 @("St. Cloud",45.5579,-94.1632,"start",9,4), @("Morris",45.5861,-95.9139,"end",-9,4), @("Glenwood",45.6500,-95.3897,"start",8,15),
 @("Paynesville",45.3805,-94.7119,"start",9,4), @("Benson",45.3150,-95.6000,"end",-9,4), @("Litchfield",45.1272,-94.5280,"start",9,4),
 @("Hutchinson",44.8877,-94.3697,"start",9,4), @("Glencoe",44.7691,-94.1516,"start",9,4), @("Olivia",44.7763,-94.9897,"start",8,15),
 @("Montevideo",44.9486,-95.7236,"end",-9,2), @("Granite Falls",44.8097,-95.5456,"end",-9,15), @("Redwood Falls",44.5394,-95.1169,"start",9,4),
 @("Marshall",44.4469,-95.7881,"end",-9,4), @("Willmar",45.1219,-95.0433,"start",12,-8)
)
$ref = @( @("Twin Cities",44.9778,-93.2650), @("Brainerd",46.3580,-94.2008), @("Mankato",44.1636,-93.9994), @("Fargo",46.8772,-96.7898) )
$sb = New-Object System.Text.StringBuilder
[void]$sb.Append('<svg viewBox="95 140 420 330" role="img" aria-label="Map of Minnesota showing the Crew Company service area around Willmar" xmlns="http://www.w3.org/2000/svg">')
[void]$sb.Append('<defs><radialGradient id="ringfill" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#E85D1F" stop-opacity=".16"/><stop offset="1" stop-color="#E85D1F" stop-opacity=".03"/></radialGradient><clipPath id="mn"><path d="' + $state + '"/></clipPath></defs>')
[void]$sb.Append('<path d="' + $state + '" fill="#ecf2e6" stroke="#9fb48f" stroke-width="1.5" stroke-linejoin="round"/>')
[void]$sb.Append(('<g clip-path="url(#mn)"><circle cx="{0}" cy="{1}" r="{2:0.0}" fill="url(#ringfill)" stroke="#E85D1F" stroke-width="2" stroke-dasharray="6 7"/><circle cx="{0}" cy="{1}" r="{3:0.0}" fill="none" stroke="#E85D1F" stroke-width="1" stroke-opacity=".55" stroke-dasharray="3 6"/></g>' -f $cx, $cy, $r90, $r50))
foreach ($t in $ref) { $p = (P $t[2] $t[1]).Split(","); [void]$sb.Append(('<circle cx="{0}" cy="{1}" r="3" fill="#9aa39b"/><text x="{2}" y="{3}" class="mref">{4}</text>' -f $p[0], $p[1], ([double]$p[0] + 7), ([double]$p[1] + 4), $t[0])) }
foreach ($t in $towns) { $p = (P $t[2] $t[1]).Split(","); $hub = $t[0] -eq "Willmar"
  if ($hub) { [void]$sb.Append(('<circle cx="{0}" cy="{1}" r="16" fill="#E85D1F" fill-opacity=".18"/><circle cx="{0}" cy="{1}" r="8" fill="#E85D1F" stroke="#fff" stroke-width="2.5"/>' -f $p[0], $p[1])) }
  else { [void]$sb.Append(('<circle cx="{0}" cy="{1}" r="4.5" fill="#1F4D3A" stroke="#fff" stroke-width="2"/>' -f $p[0], $p[1])) }
  $cls = if ($hub) { "mhub" } else { "mtown" }
  [void]$sb.Append(('<text x="{0}" y="{1}" text-anchor="{2}" class="{3}">{4}</text>' -f ([double]$p[0] + $t[4]), ([double]$p[1] + $t[5]), $t[3], $cls, $t[0])) }
[void]$sb.Append('<text x="105" y="462" class="mnote">Dashed ring: about 90 miles from Willmar. Farther on request.</text>')
[void]$sb.Append('</svg>')
[IO.File]::WriteAllText((Join-Path $root "research\mn-map.svg"), $sb.ToString(), [Text.Encoding]::UTF8)
"wrote mn-map.svg ({0} chars), ring r={1:0}px" -f $sb.Length, $r90
