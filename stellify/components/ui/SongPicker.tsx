"use client";

import { songs } from "@/data/songs";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export function SongPicker({ value, onChange }: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-3xl border border-white/25 bg-white/10 px-4 py-3 text-sm text-[var(--text-primary)]"
    >
      <option value="">No song</option>
      {songs.map((song) => (
        <option key={song.id} value={song.title} className="text-slate-900">
          {song.emoji} {song.title} · {song.artist}
        </option>
      ))}
    </select>
  );
}
