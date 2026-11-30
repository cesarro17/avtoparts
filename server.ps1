# Локальный сервер для показа сайта (без установки программ)
# Запускается из "Запустить-сайт.bat". Работает на встроенном PowerShell.
param([int]$Port = 8080)

# Чтобы русский текст в чёрном окне отображался правильно
try {
  [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)
  $OutputEncoding = New-Object System.Text.UTF8Encoding($false)
} catch { }

$ErrorActionPreference = 'Stop'
$root = [IO.Path]::GetFullPath((Split-Path -Parent $MyInvocation.MyCommand.Path))
$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Any, $Port)

$started = $false
for ($tryPort = $Port; $tryPort -lt ($Port + 10); $tryPort++) {
  try {
    $listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Any, $tryPort)
    $listener.Start()
    $Port = $tryPort
    $started = $true
    break
  } catch {
    Start-Sleep -Milliseconds 150
  }
}
if (-not $started) {
  Write-Host "Не удалось занять порт $Port. Закройте другую программу и попробуйте снова." -ForegroundColor Red
  exit 1
}

$addresses = @()
try {
  [System.Net.NetworkInformation.NetworkInterface]::GetAllNetworkInterfaces() | ForEach-Object {
    if ($_.OperationalStatus -eq 'Up' -and $_.NetworkInterfaceType -ne 'Loopback') {
      $_.GetIPProperties().UnicastAddresses | ForEach-Object {
        if ($_.Address.AddressFamily -eq 'InterNetwork') { $addresses += $_.Address.IPAddressToString }
      }
    }
  }
} catch { }
$addresses = $addresses | Where-Object { $_ -notlike '127.*' } | Select-Object -Unique
$addresses = $addresses | Sort-Object { if ($_ -like '192.168.*') { 0 } elseif ($_ -like '10.*') { 1 } else { 2 } }
if (-not $addresses) { $addresses = @('127.0.0.1') }

Write-Host ""
Write-Host "  АВТОПАРТС — локальный сервер" -ForegroundColor Yellow
Write-Host "  ----------------------------"
Write-Host "  На этом компьютере:  " -NoNewline
Write-Host "http://localhost:$Port/" -ForegroundColor Cyan
foreach ($a in $addresses) {
  Write-Host "  С телефона (та же Wi-Fi): " -NoNewline
  Write-Host "http://${a}:$Port/" -ForegroundColor Green
}
Write-Host ""
Write-Host "  Телефон и компьютер должны быть в одной сети Wi-Fi." -ForegroundColor Gray
Write-Host "  Если Windows спросит про доступ к сети — нажмите «Разрешить»." -ForegroundColor Gray
Write-Host "  Остановить сервер: Ctrl+C или просто закройте это окно." -ForegroundColor Gray
Write-Host ""

Start-Process "http://localhost:$Port/" | Out-Null

$types = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.webp' = 'image/webp'
  '.ico'  = 'image/x-icon'
  '.woff2' = 'font/woff2'
  '.txt'  = 'text/plain; charset=utf-8'
  '.md'   = 'text/plain; charset=utf-8'
}

function Send-Response($stream, [int]$code, [string]$text, [string]$type, [byte[]]$body, [bool]$headOnly) {
  $reason = @{ 200 = 'OK'; 403 = 'Forbidden'; 404 = 'Not Found'; 405 = 'Method Not Allowed' }[[int]$code]
  $bodyLen = 0
  if ($body) { $bodyLen = $body.Length }
  $head = "HTTP/1.1 $code $reason`r`nContent-Type: $type`r`nContent-Length: $bodyLen`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
  $hb = [Text.Encoding]::UTF8.GetBytes($head)
  $stream.Write($hb, 0, $hb.Length)
  if ($body -and -not $headOnly) { $stream.Write($body, 0, $body.Length) }
  $stream.Flush()
}

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    try {
      $client.ReceiveTimeout = 8000
      $client.SendTimeout = 8000
      $stream = $client.GetStream()
      $reader = New-Object System.IO.StreamReader($stream, [Text.Encoding]::ASCII, $false, 8192, $true)

      $requestLine = $reader.ReadLine()
      if ([string]::IsNullOrWhiteSpace($requestLine)) { continue }
      while ($true) {
        $line = $reader.ReadLine()
        if ($null -eq $line -or $line -eq '') { break }
      }

      $parts = $requestLine.Split(' ')
      if ($parts.Length -lt 2) { continue }
      $method = $parts[0].ToUpper()
      $target = $parts[1]
      if ($method -ne 'GET' -and $method -ne 'HEAD') {
        Send-Response $stream 405 'Method Not Allowed' 'text/plain; charset=utf-8' ([Text.Encoding]::UTF8.GetBytes('Only GET/HEAD')) $false
        continue
      }

      $urlPath = $target.Split('?')[0]
      try { $urlPath = [Uri]::UnescapeDataString($urlPath) } catch { }
      if ($urlPath -eq '/' -or $urlPath -eq '') { $urlPath = '/index.html' }

      $relative = $urlPath.TrimStart('/').Replace('/', [IO.Path]::DirectorySeparatorChar)
      $full = [IO.Path]::GetFullPath((Join-Path $root $relative))

      if (-not $full.StartsWith($root, [StringComparison]::OrdinalIgnoreCase)) {
        Send-Response $stream 403 'Forbidden' 'text/plain; charset=utf-8' ([Text.Encoding]::UTF8.GetBytes('Forbidden')) $false
        continue
      }
      if (Test-Path -LiteralPath $full -PathType Container) { $full = Join-Path $full 'index.html' }
      if (-not (Test-Path -LiteralPath $full -PathType Leaf)) {
        $body = [Text.Encoding]::UTF8.GetBytes('404 — файл не найден: ' + $urlPath)
        Send-Response $stream 404 'Not Found' 'text/html; charset=utf-8' $body $false
        continue
      }

      $body = [IO.File]::ReadAllBytes($full)
      $ext = [IO.Path]::GetExtension($full).ToLower()
      $ct = $types[$ext]
      if (-not $ct) { $ct = 'application/octet-stream' }
      Send-Response $stream 200 'OK' $ct $body ($method -eq 'HEAD')
    } catch {
      # обрыв соединения или таймаут — просто идём дальше
    } finally {
      try { $client.Close() } catch { }
    }
  }
} finally {
  $listener.Stop()
}
