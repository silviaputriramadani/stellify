"use client";

import { flowers } from "@/data/flowers";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export function FlowerPicker({ value, onChange }: Props) {
  return (
    <div className="flex snap-x gap-3 overflow-x-auto pb-2">
      {flowers.map((flower) => (
        <button
          key={flower.id}
          type="button"
          onClick={() => onChange(flower.id)}
          className={`min-w-[92px] snap-center rounded-full border px-4 py-3 transition ${
            value === flower.id ? "border-white bg-white/20" : "border-white/20"
          }`}
          style={{ backgroundColor: value === flower.id ? flower.color : "transparent" }}
        >
          <div className="text-2xl">{flower.emoji}</div>
          <div className="text-xs">{flower.label}</div>
        </button>
      ))}
    </div>
  );
}
