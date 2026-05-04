"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSupabase } from "@/components/providers/SupabaseProvider";
import { ParticleStars } from "@/components/ui/ParticleStars";
import { DecorativeElements } from "@/components/ui/DecorativeElements";

export default function SignupPage() {
  const supabase = useSupabase();
  const router = useRouter();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [usernameState, setUsernameState] = useState<"idle" | "loading" | "taken" | "available">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!form.username.trim()) return setUsernameState("idle");
    const id = setTimeout(async () => {
      setUsernameState("loading");
      const { data } = await supabase.from("users").select("username").eq("username", form.username).maybeSingle();
      setUsernameState(data ? "taken" : "available");
    }, 450);
    return () => clearTimeout(id);
  }, [form.username, supabase]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const { data, error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
    });
    if (authError || !data.user) return setError(authError?.message || "Unable to sign up");
    const { error: profileError } = await supabase.from("users").insert({
      id: data.user.id,
      username: form.username,
      email: form.email,
    });
    if (profileError) return setError(profileError.message);
    router.push("/inbox");
  }

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-12">
      <ParticleStars />
      <DecorativeElements />
      <form onSubmit={onSubmit} className="prose-editorial glass-tint relative z-10 mx-auto max-w-xl rounded-[2.2rem] p-6 md:p-10">
        <h1 className="editorial-title text-[clamp(2.4rem,8vw,5.5rem)]">Claim your star in the night sky</h1>
        <div className="mt-8 space-y-4">
          <input className="w-full rounded-full border border-white/20 bg-white/5 px-4 py-3" placeholder="Username" value={form.username} onChange={(e) => setForm((s) => ({ ...s, username: e.target.value.toLowerCase() }))} />
          <p className="text-xs text-white/70">Username: {usernameState}</p>
          <input className="w-full rounded-full border border-white/20 bg-white/5 px-4 py-3" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))} />
          <input className="w-full rounded-full border border-white/20 bg-white/5 px-4 py-3" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))} />
        </div>
        {error && <p className="mt-3 text-sm text-rose-300">{error}</p>}
        <button className="mt-6 w-full rounded-full bg-[var(--accent-gold)] px-5 py-3 text-slate-900">Create My Sky</button>
        <p className="mt-4 text-center text-xs">Already have an account? <Link href="/login" className="underline">Sign in</Link></p>
      </form>
    </main>
  );
}
