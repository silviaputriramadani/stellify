import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ParticleStars } from "@/components/ui/ParticleStars";
import { BottomNav } from "@/components/ui/BottomNav";
import { InboxClient } from "./InboxClient";
import type { Message } from "@/types";

export default async function InboxPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("users")
    .select("username")
    .eq("id", user.id)
    .single();

  if (!profile) redirect("/signup");

  const { data: messages } = await supabase
    .from("messages")
    .select("*")
    .eq("target_username", profile.username)
    .order("created_at", { ascending: false });

  return (
    <main className="safe-pad relative min-h-screen overflow-hidden px-4 py-10 md:px-8">
      <ParticleStars />
      <section className="relative z-10 mx-auto max-w-5xl">
        <h1 className="editorial-title text-[clamp(2.8rem,9vw,6.4rem)]">
          Your <span className="highlight-circle circle-mint">night</span> sky
        </h1>
        <div className="mt-8">
          <InboxClient messages={(messages as Message[]) ?? []} username={profile.username} />
        </div>
      </section>
      <BottomNav />
    </main>
  );
}
