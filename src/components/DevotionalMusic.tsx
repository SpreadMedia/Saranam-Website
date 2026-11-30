"use client";

import { useEffect, useState } from "react";
import { Music2, Pause } from "lucide-react";
import { isMusicPlaying, startMusic, stopMusic } from "@/lib/sound";

// Play / pause for the home page music. Browsers only allow sound after a
// tap, so it never starts on its own; leaving the page stops it.
export function DevotionalMusic() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => () => stopMusic(), []);

  const toggle = () => {
    if (isMusicPlaying()) stopMusic();
    else startMusic();
    setPlaying(isMusicPlaying());
  };

  return (
    <button type="button" onClick={toggle} aria-pressed={playing} className="btn-ghost-light">
      {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Music2 className="h-4 w-4" aria-hidden />}
      {playing ? "Pause music" : "Play devotional music"}
    </button>
  );
}
