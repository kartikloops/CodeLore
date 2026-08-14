"use client";

import { PRESETS, type Preset } from "@/lib/types";

export default function PresetButtons({
  onSelect,
  disabled,
}: {
  onSelect: (preset: Preset) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {PRESETS.map((preset) => (
        <button
          key={preset.label}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(preset)}
          className="rounded-full border border-foreground/20 px-3 py-1.5 text-sm transition-colors hover:border-foreground/50 disabled:opacity-40"
        >
          {preset.label}
        </button>
      ))}
    </div>
  );
}
