"use client";

import { useEffect, useState } from "react";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import type { Message } from "@/types";

export function useMessages(username?: string) {
  const supabase = useSupabase();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!username) return;
    supabase
      .from("messages")
      .select("*")
      .eq("target_username", username)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setMessages((data as Message[]) ?? []);
        setLoading(false);
      });
  }, [username, supabase]);

  return { messages, loading };
}
