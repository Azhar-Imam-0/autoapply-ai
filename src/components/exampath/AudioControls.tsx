"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Square } from "lucide-react";

function splitIntoChunks(value: string, maxLength = 850) {
  const words = value.replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  const chunks: string[] = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxLength && current) {
      chunks.push(current);
      current = word;
    } else {
      current = next;
    }
  }

  if (current) chunks.push(current);
  return chunks;
}

export default function AudioControls({ script }: { script: string }) {
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [error, setError] = useState("");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const chunksRef = useRef<string[]>([]);
  const chunkIndexRef = useRef(0);

  useEffect(() => () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
  }, []);

  function speakChunk(index: number) {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      setError("Audio playback is not supported in this browser. Please use the transcript below.");
      setPlaying(false);
      setPaused(false);
      return;
    }

    const synth = window.speechSynthesis;
    const chunk = chunksRef.current[index];
    if (!chunk) {
      setPlaying(false);
      setPaused(false);
      chunkIndexRef.current = 0;
      utteranceRef.current = null;
      return;
    }

    try {
      const utterance = new SpeechSynthesisUtterance(chunk);
      const voices = synth.getVoices();
      const voice =
        voices.find((item) => item.lang.toLowerCase() === "hi-in") ||
        voices.find((item) => item.lang.toLowerCase().startsWith("hi")) ||
        voices.find((item) => item.lang.toLowerCase() === "en-in") ||
        voices.find((item) => item.lang.toLowerCase().startsWith("en-in"));

      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || "hi-IN";
      utterance.rate = 0.92;
      utterance.onstart = () => {
        setPlaying(true);
        setPaused(false);
        setError("");
      };
      utterance.onend = () => {
        chunkIndexRef.current = index + 1;
        if (index + 1 < chunksRef.current.length) {
          speakChunk(index + 1);
        } else {
          setPlaying(false);
          setPaused(false);
          chunkIndexRef.current = 0;
          utteranceRef.current = null;
        }
      };
      utterance.onerror = (event) => {
        if (event.error === "canceled" || event.error === "interrupted") return;
        setPlaying(false);
        setPaused(false);
        setError("The browser could not play this audio. Please use the transcript below.");
      };

      utteranceRef.current = utterance;
      synth.speak(utterance);
    } catch {
      setPlaying(false);
      setPaused(false);
      setError("The browser could not start audio playback. Please use the transcript below.");
    }
  }

  function play() {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      setError("Audio playback is not supported in this browser. Please use the transcript below.");
      return;
    }

    if (paused) {
      resume();
      return;
    }

    if (playing) return;

    const chunks = splitIntoChunks(script);
    if (!chunks.length) {
      setError("There is no audio script available for this lesson.");
      return;
    }

    try {
      window.speechSynthesis.cancel();
      chunksRef.current = chunks;
      chunkIndexRef.current = 0;
      setError("");
      speakChunk(0);
    } catch {
      setPlaying(false);
      setPaused(false);
      setError("The browser could not start audio playback. Please use the transcript below.");
    }
  }

  function pause() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.pause();
      setPaused(true);
    } catch {
      setError("Pause is unavailable in this browser. You can stop playback or read the transcript.");
    }
  }

  function resume() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.resume();
      setPaused(false);
      setPlaying(true);
    } catch {
      setError("Resume is unavailable in this browser. Please start the lesson again.");
    }
  }

  function stop() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    chunkIndexRef.current = 0;
    setPlaying(false);
    setPaused(false);
    setError("");
  }

  return (
    <div className="ep-audio-controls" role="group" aria-label="Lesson audio controls">
      <button type="button" className="ep-audio-button" onClick={play} disabled={playing && !paused}>
        <Play size={14} /> Play
      </button>
      <button type="button" className="ep-audio-button" onClick={pause} disabled={!playing || paused}>
        <Pause size={14} /> Pause
      </button>
      <button type="button" className="ep-audio-button" onClick={resume} disabled={!paused}>
        <RotateCcw size={14} /> Resume
      </button>
      <button type="button" className="ep-audio-button" onClick={stop} disabled={!playing && !paused}>
        <Square size={13} /> Stop
      </button>
      {error && <p className="ep-inline-note" role="status">{error}</p>}
    </div>
  );
}
