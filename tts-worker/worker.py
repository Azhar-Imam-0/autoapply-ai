import base64
import io
import os
import secrets
import sys
import threading
from pathlib import Path
from typing import Literal

import numpy as np
import soundfile as sf
import torch
from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool

MODEL_DIR = Path(os.environ.get("MITHI_MODEL_DIR", "./mithi-v2-flash")).resolve()
WORKER_TOKEN = os.environ.get("MITHI_TTS_TOKEN", "")
DEVICE = os.environ.get("MITHI_DEVICE", "auto")
CPU_THREADS = max(1, int(os.environ.get("MITHI_CPU_THREADS", "4")))
MAX_CHARS = 1800
VOICES = {"charvi", "ahana", "vaidehi", "malini", "jahnavi"}

app = FastAPI(title="AutoApply Mithi Hindi TTS", version="1.0.0")
_model = None
_model_lock = threading.Lock()


class SynthesisRequest(BaseModel):
    text: str = Field(min_length=1, max_length=MAX_CHARS)
    lang: Literal["hi"] = "hi"
    voice: str = "charvi"


def load_model():
    global _model
    if _model is not None:
        return _model
    with _model_lock:
        if _model is None:
            if not (MODEL_DIR / "config.json").exists():
                raise RuntimeError(f"Mithi model files not found at {MODEL_DIR}. Run setup.ps1 first.")
            torch.set_num_threads(CPU_THREADS)
            device = None if DEVICE == "auto" else DEVICE
            sys.path.insert(0, str(MODEL_DIR))
            from run import Mithi
            _model = Mithi(str(MODEL_DIR), device=device)
    return _model


def require_token(token: str | None):
    if not WORKER_TOKEN:
        raise HTTPException(status_code=503, detail="MITHI_TTS_TOKEN is not configured on the worker.")
    if not token or not secrets.compare_digest(token, WORKER_TOKEN):
        raise HTTPException(status_code=401, detail="Invalid worker token.")


@app.get("/health")
def health():
    return {
        "ok": True,
        "model": "Oomni/mithi-v2-flash",
        "model_files_present": (MODEL_DIR / "config.json").exists(),
        "model_loaded": _model is not None,
        "device": DEVICE,
        "voices": sorted(VOICES),
    }


@app.post("/synthesize")
async def synthesize(payload: SynthesisRequest, x_worker_token: str | None = Header(default=None)):
    require_token(x_worker_token)
    if payload.voice not in VOICES:
        raise HTTPException(status_code=400, detail="Unsupported female voice.")
    try:
        model = await run_in_threadpool(load_model)
        audio = await run_in_threadpool(
            lambda: model.synthesize(payload.text.strip(), lang="hi", voice=payload.voice)
        )
        buffer = io.BytesIO()
        sf.write(buffer, np.asarray(audio, dtype=np.float32), 24000, format="WAV", subtype="PCM_16")
        encoded = base64.b64encode(buffer.getvalue()).decode("ascii")
        return {"audio_base64": encoded, "format": "wav", "sample_rate": 24000, "voice": payload.voice}
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Mithi synthesis failed: {type(exc).__name__}: {exc}") from exc
