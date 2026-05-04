"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", icon: "✦" },
  { href: "/inbox", icon: "☾" },
  { href: "/signup", icon: "⤴" },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="safe-pad fixed bottom-0 left-0 right-0 z-40 md:hidden">
      <div className="mx-auto flex max-w-sm items-center justify-around rounded-full border border-white/20 bg-[var(--bg-primary)]/90 p-2 backdrop-blur">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`grid h-11 w-11 place-items-center rounded-full text-xl ${
              pathname === item.href ? "bg-white/20" : ""
            }`}
          >
            {item.icon}
          </Link>
        ))}
      </div>
    </nav>
  );
}
