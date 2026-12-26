# AutoApply AI — free local Mithi Hindi TTS worker

This worker runs Oomni's Mithi v2 Flash model on your own Windows computer. It does not use ElevenLabs, Sarvam, or a paid TTS API.

## Requirements
- Windows 10/11
- Python 3.10+
- Internet for the initial package/model download
- Several GB of free disk space for Python/PyTorch dependencies and model files
- CPU works; a compatible NVIDIA GPU may accelerate inference

## Install
Open PowerShell in this folder and run:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\setup.ps1
```

The setup downloads the 199 MB model weights and Python dependencies. First synthesis loads the model into memory and can take longer than later requests.

## Run
```powershell
.\start.ps1
```

Check locally at http://127.0.0.1:8000/health. The first successful synthesis loads the model.

## Secure public connection for Vercel
Vercel cannot call 127.0.0.1 on your PC. Keep the worker running and expose it through a secure Cloudflare Tunnel (quick tunnel for initial testing):

```powershell
cloudflared tunnel --url http://127.0.0.1:8000
```

Copy the generated https://...trycloudflare.com URL. Do not share it publicly. In Vercel project settings add these server-only variables:
- MITHI_TTS_URL = the Cloudflare HTTPS URL (no trailing slash)
- MITHI_TTS_TOKEN = the exact value from this folder's .env
- MITHI_DEFAULT_VOICE = charvi

Redeploy AutoApply AI after setting the variables. Keep both the worker and tunnel terminal windows open. Quick tunnel URLs change when restarted, so update MITHI_TTS_URL if that happens. For long-term use, configure a named Cloudflare Tunnel.

## Test
With the worker running, open http://127.0.0.1:8000/health. It should show ok=true and model_files_present=true.

Then from PowerShell (replace the token with the value in .env):
```powershell
$token = (Get-Content .env | Where-Object { $_ -like 'MITHI_TTS_TOKEN=*' }).Split('=',2)[1]
$body = @{ text = "नमस्ते। आज हम Repo Rate और Inflation को आसान उदाहरण से समझेंगे।"; lang = "hi"; voice = "charvi" } | ConvertTo-Json
Invoke-RestMethod -Uri http://127.0.0.1:8000/synthesize -Method Post -Headers @{ "X-Worker-Token" = $token } -ContentType "application/json" -Body $body
```

A successful response contains audio_base64. AutoApply AI itself plays the generated WAV audio. Try all five female voices (charvi, ahana, vaidehi, malini, jahnavi) by changing voice in the test body.

## Privacy
The worker binds to localhost only. The Vercel server sends transcript text over HTTPS through the tunnel and authenticates with the private token. Never commit .env or paste its token into chat.
