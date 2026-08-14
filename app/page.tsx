"use client";

import { useState } from "react";
import StyleSelector from "@/components/StyleSelector";
import OutputTypeSelector from "@/components/OutputTypeSelector";
import PresetButtons from "@/components/PresetButtons";
import type { OutputType, Preset, Style } from "@/lib/types";

export default function Home() {
  const [input, setInput] = useState("");
  const [style, setStyle] = useState<Style>("fantasy");
  const [outputType, setOutputType] = useState<OutputType>("story");
  const [flavor, setFlavor] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  async function handleGenerate(overrides?: Pick<Preset, "style" | "outputType" | "flavor">) {
    const effectiveStyle = overrides?.style ?? style;
    const effectiveOutputType = overrides?.outputType ?? outputType;
    const effectiveFlavor = overrides ? overrides.flavor : flavor;

    if (!input.trim() || loading) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input,
          style: effectiveStyle,
          outputType: effectiveOutputType,
          flavor: effectiveFlavor,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Something went wrong");
      }

      setResult(data.text);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function handlePreset(preset: Preset) {
    setStyle(preset.style);
    setOutputType(preset.outputType);
    setFlavor(preset.flavor);
    handleGenerate(preset);
  }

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
        <StyleSelector
          value={style}
          onChange={(s) => {
            setStyle(s);
            setFlavor(undefined);
          }}
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground/70">Output</span>
        <OutputTypeSelector
          value={outputType}
          onChange={(o) => {
            setOutputType(o);
            setFlavor(undefined);
          }}
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground/70">Presets</span>
        <PresetButtons onSelect={handlePreset} disabled={loading} />
      </div>

      <button
        type="button"
        onClick={() => handleGenerate()}
        disabled={!input.trim() || loading}
        className="w-full rounded-lg bg-foreground py-3 font-medium text-background transition-opacity disabled:opacity-40"
      >
        {loading ? "Generating..." : "Generate"}
      </button>

      {error && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
          {error}
        </p>
      )}

      {result && (
        <div className="whitespace-pre-wrap rounded-lg border border-foreground/20 p-4 text-sm leading-relaxed">
          {result}
        </div>
      )}
    </main>
  );
}
