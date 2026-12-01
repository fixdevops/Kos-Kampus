Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$assets = Join-Path $root 'assets'
New-Item -ItemType Directory -Force -Path $assets | Out-Null

function New-Bitmap($w, $h, $color) {
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.Clear($color)
  return @{ Bitmap = $bmp; Graphics = $g }
}

$green = [System.Drawing.Color]::FromArgb(11, 110, 94)
$white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$center = New-Object System.Drawing.StringFormat
$center.Alignment = [System.Drawing.StringAlignment]::Center
$center.LineAlignment = [System.Drawing.StringAlignment]::Center

# App icon 1024x1024
$ic = New-Bitmap 1024 1024 $green
$fontK = New-Object System.Drawing.Font('Arial Black', 620, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$ic.Graphics.DrawString('K', $fontK, $white, (New-Object System.Drawing.RectangleF(0, 40, 1024, 900)), $center)
$ic.Bitmap.Save((Join-Path $assets 'icon.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$ic.Graphics.Dispose(); $ic.Bitmap.Dispose()

# Splash 2732x2732
$sp = New-Bitmap 2732 2732 $green
$fontSplash = New-Object System.Drawing.Font('Arial Black', 900, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$sp.Graphics.DrawString('K', $fontSplash, $white, (New-Object System.Drawing.RectangleF(0, 620, 2732, 1050)), $center)
$fontText = New-Object System.Drawing.Font('Arial', 170, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$sp.Graphics.DrawString('KOSKAMPUS', $fontText, $white, (New-Object System.Drawing.RectangleF(0, 1660, 2732, 320)), $center)
$sp.Bitmap.Save((Join-Path $assets 'splash.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$sp.Graphics.Dispose(); $sp.Bitmap.Dispose()

Write-Output 'Assets generated: assets/icon.png, assets/splash.png'
