import Link from "next/link";
import { DecorativeElements } from "@/components/ui/DecorativeElements";
import { ParticleStars } from "@/components/ui/ParticleStars";
import { BottomNav } from "@/components/ui/BottomNav";

export default function Home() {
  return (
    <main className="editorial-noise relative min-h-screen overflow-hidden">
      <ParticleStars />
      <DecorativeElements />
      <section className="safe-pad relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center py-16">
        <p className="micro-text absolute left-6 top-20 -rotate-90">stellify stellify stellify</p>
        <p className="micro-text absolute right-6 top-32 rotate-180">send a flower · share a song · leave a message</p>
        <h1 className="editorial-title text-[clamp(3.4rem,13vw,8rem)] text-[var(--text-primary)]">
          They Long <span className="highlight-circle circle-mint">to</span> be{" "}
          <span className="highlight-circle circle-pink">Close</span> to You
        </h1>
        <div className="mt-12 flex flex-wrap gap-4">
          <Link href="/signup" className="rounded-full bg-[var(--accent-gold)] px-8 py-3 font-medium text-slate-950">
            Get Your Link
          </Link>
          <Link href="/login" className="rounded-full border border-white/25 px-8 py-3 font-medium">
            Sign In
          </Link>
        </div>
      </section>
      <BottomNav />
    </main>
  );
}
