param(
  [int]$Port = 4173
)

$ScriptPath = $MyInvocation.MyCommand.Path
if ($ScriptPath) {
  $Root = [System.IO.Path]::GetFullPath((Split-Path -Parent $ScriptPath))
}
else {
  $Root = [System.IO.Path]::GetFullPath((Get-Location).Path)
}
$Prefix = "http://localhost:$Port/"

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css" = "text/css; charset=utf-8"
  ".js" = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".webmanifest" = "application/manifest+json; charset=utf-8"
  ".png" = "image/png"
  ".svg" = "image/svg+xml"
}

$Listener = [System.Net.HttpListener]::new()
$Listener.Prefixes.Add($Prefix)
$Listener.Start()

Write-Host "MoodMap töötab aadressil $Prefix"

try {
  while ($Listener.IsListening) {
    $Context = $null
    try {
      $Context = $Listener.GetContext()
      $RequestPath = [System.Uri]::UnescapeDataString($Context.Request.Url.AbsolutePath.TrimStart("/"))

      if ([string]::IsNullOrWhiteSpace($RequestPath)) {
        $RequestPath = "index.html"
      }

      $LocalPath = $RequestPath -replace "/", [System.IO.Path]::DirectorySeparatorChar
      $FullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $LocalPath))

      if (-not $FullPath.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase)) {
        $Context.Response.StatusCode = 403
        $Context.Response.Close()
        continue
      }

      if (-not [System.IO.File]::Exists($FullPath)) {
        $FullPath = Join-Path $Root "index.html"
      }

      $Extension = [System.IO.Path]::GetExtension($FullPath).ToLowerInvariant()
      $ContentType = $MimeTypes[$Extension]
      if (-not $ContentType) {
        $ContentType = "application/octet-stream"
      }

      $Bytes = [System.IO.File]::ReadAllBytes($FullPath)
      $Context.Response.ContentType = $ContentType
      $Context.Response.Headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
      $Context.Response.Headers["Pragma"] = "no-cache"
      $Context.Response.Headers["Expires"] = "0"
      $Context.Response.ContentLength64 = $Bytes.Length
      $Context.Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
      $Context.Response.Close()
    }
    catch {
      if ($Context) {
        try {
          $Context.Response.StatusCode = 500
          $Context.Response.Close()
        }
        catch {}
      }
    }
  }
}
finally {
  $Listener.Stop()
  $Listener.Close()
}
