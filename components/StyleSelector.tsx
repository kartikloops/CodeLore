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
              ? "border-foreground bg-foreground text-background"
              : "border-foreground/20 hover:border-foreground/50"
          }`}
        >
          {style.emoji} {style.label}
        </button>
      ))}
    </div>
  );
}
