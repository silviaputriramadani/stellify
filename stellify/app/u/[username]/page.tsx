import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ParticleStars } from "@/components/ui/ParticleStars";
import { DecorativeElements } from "@/components/ui/DecorativeElements";
import { MessageComposer } from "./MessageComposer";

export async function generateMetadata({
  params,
}: {
  params: { username: string };
}): Promise<Metadata> {
  return {
    title: `Leave a message for ${params.username} · Stellify`,
    description: "Send an anonymous flower, song, and message.",
    openGraph: {
      title: `Leave a message for ${params.username}`,
      description: "Send something beautiful, anonymously.",
      images: [`/api/og?username=${params.username}`],
    },
  };
}

export default async function UserProfilePage({
  params,
}: {
  params: { username: string };
}) {
  const supabase = createClient();
  const { data } = await supabase.from("users").select("username").eq("username", params.username).maybeSingle();
  if (!data) notFound();

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-10">
      <ParticleStars />
      <DecorativeElements />
      <section className="glass-tint relative z-10 mx-auto max-w-3xl rounded-[2.4rem] p-6 md:p-10">
        <h1 className="editorial-title text-[clamp(2.2rem,7.5vw,5.6rem)]">
          Leave something for <span className="highlight-circle circle-mint">{params.username}</span>
        </h1>
        <div className="mt-8">
          <MessageComposer username={params.username} />
        </div>
      </section>
    </main>
  );
}
