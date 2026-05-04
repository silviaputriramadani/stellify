"use client";

export function ShareLink({ username }: { username: string }) {
  const link =
    typeof window === "undefined"
      ? `/u/${username}`
      : `${window.location.origin}/u/${username}`;

  return (
    <div className="glass-tint rounded-[2rem] p-4">
      <p className="micro-text">Share your sky link</p>
      <p className="mt-2 break-all text-sm">{link}</p>
    </div>
  );
}
