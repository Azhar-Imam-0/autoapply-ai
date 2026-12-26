$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "Checking Python..."
python --version
if ($LASTEXITCODE -ne 0) { throw "Install Python 3.10 or newer and enable Add Python to PATH." }

if (!(Test-Path ".venv")) {
  python -m venv .venv
}
& ".\.venv\Scripts\python.exe" -m pip install --upgrade pip
& ".\.venv\Scripts\python.exe" -m pip install -r requirements.txt
& ".\.venv\Scripts\python.exe" -m spacy download en_core_web_sm

if (!(Test-Path "mithi-v2-flash\config.json")) {
  & ".\.venv\Scripts\hf.exe" download Oomni/mithi-v2-flash --local-dir mithi-v2-flash
  if ($LASTEXITCODE -ne 0) { throw "Model download failed. Check internet and available disk space." }
}

if (!(Test-Path ".env")) {
  $token = (& ".\.venv\Scripts\python.exe" -c "import secrets; print(secrets.token_urlsafe(40))").Trim()
  @("MITHI_TTS_TOKEN=$token", "MITHI_MODEL_DIR=./mithi-v2-flash", "MITHI_DEVICE=auto", "MITHI_CPU_THREADS=4") | Set-Content -Encoding ascii ".env"
  Write-Host "Created .env with a private worker token. Keep it secret."
}

Write-Host ""
Write-Host "Setup complete. Start the worker with .\start.ps1"
