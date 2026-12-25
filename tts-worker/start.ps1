$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
if (!(Test-Path ".env")) { throw "Run .\setup.ps1 first." }
Get-Content ".env" | ForEach-Object {
  if ($_ -match "^([^#=]+)=(.*)$") { [Environment]::SetEnvironmentVariable($matches[1], $matches[2], "Process") }
}
& ".\.venv\Scripts\python.exe" -m uvicorn worker:app --host 127.0.0.1 --port 8000
