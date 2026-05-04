"use client";

import { useState } from "react";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import { FlowerPicker } from "@/components/ui/FlowerPicker";
import { SongPicker } from "@/components/ui/SongPicker";
import { songs } from "@/data/songs";
import { motion } from "framer-motion";

export function MessageComposer({ username }: { username: string }) {
  const supabase = useSupabase();
  const [text, setText] = useState("");
  const [flower, setFlower] = useState("rose");
  const [songTitle, setSongTitle] = useState("");
  const [lyrics, setLyrics] = useState("");
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const selectedSong = songs.find((song) => song.title === songTitle);
    await supabase.from("messages").insert({
      target_username: username,
      text,
      flower,
      song_title: songTitle || null,
      song_file: selectedSong?.file ?? null,
      lyrics: lyrics || null,
    });
    setSent(true);
    setText("");
    setLyrics("");
  }

  if (sent) {
    return (
      <motion.div className="text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <motion.div className="text-8xl" animate={{ scale: [0.8, 1.2, 1] }}>
          🌸
        </motion.div>
        <p className="mt-4 editorial-title text-4xl">Your star has been placed in their sky</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <textarea className="w-full rounded-[1.5rem] border border-white/25 bg-white/5 p-4" rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write from the heart..." />
      <FlowerPicker value={flower} onChange={setFlower} />
      <SongPicker value={songTitle} onChange={setSongTitle} />
      <details>
        <summary className="cursor-pointer text-sm text-white/80">Add lyrics</summary>
        <textarea className="mt-3 w-full rounded-[1.5rem] border border-white/25 bg-white/5 p-4" rows={3} value={lyrics} onChange={(e) => setLyrics(e.target.value)} />
      </details>
      <button className="rounded-full bg-[var(--accent-pink)] px-8 py-3 text-slate-900">Seal & Send</button>
    </form>
  );
}
