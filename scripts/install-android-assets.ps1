Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$res = Join-Path $root 'android\app\src\main\res'
$iconPath = Join-Path $root 'assets\icon.png'
$splashPath = Join-Path $root 'assets\splash.png'

$iconSrc = [System.Drawing.Bitmap]::FromFile($iconPath)
$splashSrc = [System.Drawing.Bitmap]::FromFile($splashPath)

function Resize-Save($source, [int]$w, [int]$h, $dest) {
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.DrawImage($source, 0, 0, $w, $h)
  $bmp.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose()
}

$iconSizes = @{ 'mipmap-mdpi' = 48; 'mipmap-hdpi' = 72; 'mipmap-xhdpi' = 96; 'mipmap-xxhdpi' = 144; 'mipmap-xxxhdpi' = 192 }
foreach ($dir in $iconSizes.Keys) {
  $s = $iconSizes[$dir]
  $folder = Join-Path $res $dir
  Resize-Save $iconSrc $s $s (Join-Path $folder 'ic_launcher.png')
  Resize-Save $iconSrc $s $s (Join-Path $folder 'ic_launcher_round.png')
  Resize-Save $iconSrc ([int]($s * 1.5)) ([int]($s * 1.5)) (Join-Path $folder 'ic_launcher_foreground.png')
}

$splashSizes = @{
  'drawable'                 = @(320, 480)
  'drawable-port-mdpi'       = @(320, 480)
  'drawable-port-hdpi'       = @(480, 800)
  'drawable-port-xhdpi'      = @(640, 960)
  'drawable-port-xxhdpi'     = @(960, 1600)
  'drawable-port-xxxhdpi'    = @(1280, 1920)
  'drawable-land-mdpi'       = @(480, 320)
  'drawable-land-hdpi'       = @(800, 480)
  'drawable-land-xhdpi'      = @(960, 640)
  'drawable-land-xxhdpi'     = @(1600, 960)
  'drawable-land-xxxhdpi'    = @(1920, 1280)
}
foreach ($dir in $splashSizes.Keys) {
  $dims = $splashSizes[$dir]
  Resize-Save $splashSrc $dims[0] $dims[1] (Join-Path (Join-Path $res $dir) 'splash.png')
}

$iconSrc.Dispose(); $splashSrc.Dispose()
Write-Output 'Android icons and splash screens installed.'
