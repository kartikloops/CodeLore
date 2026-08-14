"use client";

import { useState } from "react";
import StyleSelector from "@/components/StyleSelector";
import OutputTypeSelector from "@/components/OutputTypeSelector";
import PresetButtons from "@/components/PresetButtons";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import ExamplePrompts from "@/components/ExamplePrompts";
import type { OutputType, Preset, Style } from "@/lib/types";

export default function Home() {
  const [input, setInput] = useState("");
  const [style, setStyle] = useState<Style>("fantasy");
  const [outputType, setOutputType] = useState<OutputType>("story");
  const [flavor, setFlavor] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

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

  async function handleCopy() {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handlePreset(preset: Preset) {
    setStyle(preset.style);
    setOutputType(preset.outputType);
    setFlavor(preset.flavor);
    handleGenerate(preset);
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-16">
      <div>
        <h1 className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-4xl font-bold text-transparent">
          🧙 CodeLore
        </h1>
        <p className="mt-2 text-sm text-foreground/60">
          Paste a commit message, error, or code snippet. Get back a story.
        </p>
      </div>

      <div className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-xl shadow-black/20">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={'fix race condition in worker'}
          rows={6}
          className="w-full resize-y rounded-lg border border-white/10 bg-black/20 p-3 font-mono text-sm outline-none placeholder:text-foreground/30 focus:border-accent/60"
        />

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground/70">Try an example</span>
          <ExamplePrompts onSelect={setInput} />
        </div>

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
          className="w-full rounded-lg bg-accent py-3 font-medium text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>

      {error && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
          {error}
        </p>
      )}

      {loading && <LoadingSkeleton />}

      {result && !loading && (
        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-xl shadow-black/20">
          <div className="whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
          <div className="flex gap-2 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-full border border-white/10 px-3 py-1.5 text-sm transition-colors hover:border-white/30"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
            <button
              type="button"
              onClick={() => handleGenerate()}
              disabled={loading}
              className="rounded-full border border-white/10 px-3 py-1.5 text-sm transition-colors hover:border-white/30 disabled:opacity-40"
            >
              Regenerate
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
