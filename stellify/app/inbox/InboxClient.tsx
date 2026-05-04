"use client";

import { useState } from "react";
import type { Message } from "@/types";
import { MessageCard } from "@/components/ui/MessageCard";
import { ExperienceMode } from "@/components/ui/ExperienceMode";
import { ShareLink } from "@/components/ui/ShareLink";

export function InboxClient({
  messages,
  username,
}: {
  messages: Message[];
  username: string;
}) {
  const [selected, setSelected] = useState<Message | null>(null);
  return (
    <>
      <ShareLink username={username} />
      {messages.length === 0 ? (
        <p className="mt-10 text-center text-white/80">The night is quiet. Share your link and wait for stars.</p>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {messages.map((message, i) => (
            <MessageCard key={message.id} message={message} index={i} onOpen={setSelected} />
          ))}
        </div>
      )}
      <ExperienceMode message={selected} onClose={() => setSelected(null)} />
    </>
  );
}
