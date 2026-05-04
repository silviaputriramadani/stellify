"use client";

import { motion } from "framer-motion";
import { formatDistanceToNow } from "date-fns";
import type { Message } from "@/types";
import { flowerDisplay } from "@/lib/utils";

type Props = {
  message: Message;
  index: number;
  onOpen: (m: Message) => void;
};

export function MessageCard({ message, index, onOpen }: Props) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(message)}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="glass-tint text-left rounded-[2rem] p-5"
    >
      <div className="text-4xl">{flowerDisplay(message.flower)}</div>
      <p className="mt-2 line-clamp-2 text-sm">{message.text || "A quiet star was left for you."}</p>
      <p className="mt-1 text-xs text-[var(--text-muted)]">{message.song_title || "No song selected"}</p>
      <p className="mt-3 text-[11px] uppercase tracking-[0.15em] text-white/60">
        {formatDistanceToNow(new Date(message.created_at), { addSuffix: true })}
      </p>
    </motion.button>
  );
}
