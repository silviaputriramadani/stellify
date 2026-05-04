"use client";

import { motion } from "framer-motion";
import type { Message } from "@/types";
import { ParticleStars } from "./ParticleStars";
import { MusicPlayer } from "./MusicPlayer";
import { flowerDisplay } from "@/lib/utils";

type Props = {
  message: Message | null;
  onClose: () => void;
};

export function ExperienceMode({ message, onClose }: Props) {
  if (!message) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[var(--bg-primary)] p-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      drag="y"
      onDragEnd={(_, info) => {
        if (info.offset.y > 120) onClose();
      }}
    >
      <ParticleStars />
      <button type="button" onClick={onClose} className="relative z-10 ml-auto block text-xl">
        x
      </button>
      <div className="relative z-10 mx-auto mt-8 max-w-xl space-y-6 text-center">
        <motion.div animate={{ scale: [0.9, 1.05, 1] }} transition={{ duration: 1.2 }} className="text-7xl">
          {flowerDisplay(message.flower)}
        </motion.div>
        <motion.p
          className="editorial-title text-4xl"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.8 }}
        >
          {message.text}
        </motion.p>
        {message.lyrics && <p className="mx-auto max-w-md whitespace-pre-wrap text-sm text-white/80">{message.lyrics}</p>}
        <div className="flex justify-center">
          <MusicPlayer file={message.song_file ?? undefined} title={message.song_title ?? undefined} />
        </div>
      </div>
    </motion.div>
  );
}
