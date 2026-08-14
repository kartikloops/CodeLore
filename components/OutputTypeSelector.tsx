"use client";

import { OUTPUT_TYPES, type OutputType } from "@/lib/types";

export default function OutputTypeSelector({
  value,
  onChange,
}: {
  value: OutputType;
  onChange: (outputType: OutputType) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {OUTPUT_TYPES.map((type) => (
        <button
          key={type.value}
          type="button"
          onClick={() => onChange(type.value)}
          aria-pressed={value === type.value}
          className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
            value === type.value
              ? "border-foreground bg-foreground text-background"
              : "border-foreground/20 hover:border-foreground/50"
          }`}
        >
          {type.emoji} {type.label}
        </button>
      ))}
    </div>
  );
}
