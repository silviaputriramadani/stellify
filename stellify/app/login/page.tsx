"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import { ParticleStars } from "@/components/ui/ParticleStars";

export default function LoginPage() {
  const supabase = useSupabase();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { error: loginError } = await supabase.auth.signInWithPassword({ email, password });
    if (loginError) return setError(loginError.message);
    router.push("/inbox");
  }

  return (
    <main className="relative min-h-screen px-6 py-12">
      <ParticleStars />
      <form onSubmit={onSubmit} className="glass-tint relative z-10 mx-auto mt-8 max-w-xl rounded-[2.2rem] p-6 md:p-10">
        <h1 className="editorial-title text-[clamp(2.2rem,7vw,5rem)]">Welcome back to the night</h1>
        <div className="mt-8 space-y-4">
          <input className="w-full rounded-full border border-white/20 bg-white/5 px-4 py-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="w-full rounded-full border border-white/20 bg-white/5 px-4 py-3" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p className="mt-3 text-sm text-rose-300">{error}</p>}
        <button className="mt-6 w-full rounded-full border border-white/20 bg-white/15">Sign In</button>
        <p className="mt-4 text-center text-xs">Need a sky link? <Link href="/signup" className="underline">Sign up</Link></p>
      </form>
    </main>
  );
}
