import { OUTPUT_TYPES, STYLES, type OutputType, type Style } from "@/lib/types";

function splitTitle(text: string): { title: string | null; body: string } {
  const match = text.match(/^\s*#{0,3}\s*(.+?)\n+([\s\S]+)/);
  if (match) {
    return { title: match[1].trim(), body: match[2].trim() };
  }
  return { title: null, body: text.trim() };
}

export default function OutputCard({
  text,
  style,
  outputType,
  copied,
  loading,
  onCopy,
  onRegenerate,
}: {
  text: string;
  style: Style;
  outputType: OutputType;
  copied: boolean;
  loading: boolean;
  onCopy: () => void;
  onRegenerate: () => void;
}) {
  const { title, body } = splitTitle(text);
  const styleMeta = STYLES.find((s) => s.value === style);
  const outputMeta = OUTPUT_TYPES.find((o) => o.value === outputType);

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-xl shadow-black/20">
      <div className="flex items-center gap-2 text-xs text-foreground/50">
        <span>
          {styleMeta?.emoji} {styleMeta?.label}
        </span>
        <span>·</span>
        <span>
          {outputMeta?.emoji} {outputMeta?.label}
        </span>
      </div>

      {title && <h2 className="text-lg font-semibold text-foreground">{title}</h2>}

      <div className="whitespace-pre-wrap text-sm leading-relaxed">{body}</div>

      <div className="flex gap-2 border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={onCopy}
          className="rounded-full border border-white/10 px-3 py-1.5 text-sm transition-colors hover:border-white/30"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
        <button
          type="button"
          onClick={onRegenerate}
          disabled={loading}
          className="rounded-full border border-white/10 px-3 py-1.5 text-sm transition-colors hover:border-white/30 disabled:opacity-40"
        >
          Regenerate
        </button>
      </div>
    </div>
  );
}
