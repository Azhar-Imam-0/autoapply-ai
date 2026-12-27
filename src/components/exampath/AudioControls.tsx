"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

export default function AudioControls({ script }: { script: string }) {
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  function toggle() {
    if (!("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    if (playing && synth.speaking && !synth.paused) {
      synth.pause();
      setPaused(true);
      return;
    }
    if (playing && synth.paused) {
      synth.resume();
      setPaused(false);
      return;
    }
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(script);
    const voices = synth.getVoices();
    utterance.voice = voices.find((voice) => voice.lang.toLowerCase().startsWith("hi-in"))
      || voices.find((voice) => voice.lang.toLowerCase().startsWith("hi"))
      || voices.find((voice) => voice.lang.toLowerCase().startsWith("en-in"))
      || null;
    utterance.lang = utterance.voice?.lang || "hi-IN";
    utterance.rate = 0.94;
    utterance.onend = () => { setPlaying(false); setPaused(false); };
    utterance.onerror = () => { setPlaying(false); setPaused(false); };
    setPlaying(true);
    setPaused(false);
    synth.speak(utterance);
  }

  return <button className="ep-audio-button" onClick={toggle}>
    {playing && !paused ? <Pause size={14}/> : <Play size={14}/>}
    {playing ? (paused ? "Resume audio" : "Pause audio") : "Listen to this lesson"}
  </button>;
}
