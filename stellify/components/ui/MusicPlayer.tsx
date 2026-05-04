"use client";

import { useEffect, useRef, useState } from "react";

type Props = { file?: string; title?: string };

export function MusicPlayer({ file, title }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (audioRef.current && file) {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, [file]);

  if (!file) return null;

  return (
    <div className="glass-tint rounded-full px-5 py-2 text-xs">
      <audio ref={audioRef} src={file} />
      <button
        type="button"
        onClick={() => {
          if (!audioRef.current) return;
          if (playing) audioRef.current.pause();
          else audioRef.current.play();
          setPlaying((prev) => !prev);
        }}
        className="mr-3"
      >
        {playing ? "Pause" : "Play"}
      </button>
      <span>{title}</span>
    </div>
  );
}
