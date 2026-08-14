"use client";

import { useState } from "react";
import StyleSelector from "@/components/StyleSelector";
import OutputTypeSelector from "@/components/OutputTypeSelector";
import type { OutputType, Style } from "@/lib/types";

export default function Home() {
  const [input, setInput] = useState("");
  const [style, setStyle] = useState<Style>("fantasy");
  const [outputType, setOutputType] = useState<OutputType>("story");

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-12">
      <div>
        <h1 className="text-3xl font-bold">🧙 CodeLore</h1>
        <p className="mt-1 text-sm text-foreground/60">
          Paste a commit message, error, or code snippet. Get back a story.
        </p>
      </div>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={'fix race condition in worker'}
        rows={6}
        className="w-full resize-y rounded-lg border border-foreground/20 bg-transparent p-3 font-mono text-sm outline-none focus:border-foreground/50"
      />

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground/70">Style</span>
        <StyleSelector value={style} onChange={setStyle} />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground/70">Output</span>
        <OutputTypeSelector value={outputType} onChange={setOutputType} />
      </div>

      <button
        type="button"
        disabled={!input.trim()}
        className="w-full rounded-lg bg-foreground py-3 font-medium text-background transition-opacity disabled:opacity-40"
      >
        Generate
      </button>
    </main>
  );
}
