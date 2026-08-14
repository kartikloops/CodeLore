"use client";

import { EXAMPLE_PROMPTS } from "@/lib/examples";

export default function ExamplePrompts({
  onSelect,
}: {
  onSelect: (example: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {EXAMPLE_PROMPTS.map((example) => (
        <button
          key={example}
          type="button"
          onClick={() => onSelect(example)}
          className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-xs text-foreground/70 transition-colors hover:border-white/30 hover:text-foreground"
        >
          {example}
        </button>
      ))}
    </div>
  );
}
