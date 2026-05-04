export function songFileFromTitle(title?: string | null) {
  if (!title) return null;
  const slug = title.toLowerCase().replace(/\s+/g, "-");
  return `/songs/${slug}.mp3`;
}

const flowerEmojiMap: Record<string, string> = {
  rose: "🌹",
  lily: "🌼",
  tulip: "🌷",
  sunflower: "🌻",
  lavender: "💜",
};

export function flowerDisplay(value?: string | null) {
  if (!value) return "✨";
  return flowerEmojiMap[value] ?? value;
}
