"use client";

import { STYLES, type Style } from "@/lib/types";

export default function StyleSelector({
  value,
  onChange,
}: {
  value: Style;
  onChange: (style: Style) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {STYLES.map((style) => (
        <button
          key={style.value}
          type="button"
          onClick={() => onChange(style.value)}
          aria-pressed={value === style.value}
          className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
            value === style.value
              ? "border-accent bg-accent text-accent-foreground"
              : "border-white/10 hover:border-white/30"
          }`}
        >
          {style.emoji} {style.label}
        </button>
      ))}
    </div>
  );
}
