import { NextResponse } from "next/server";
import { generateStory } from "@/lib/bedrock";
import { buildPrompt } from "@/lib/prompts";
import { OUTPUT_TYPES, STYLES, type OutputType, type Style } from "@/lib/types";

const VALID_STYLES = new Set(STYLES.map((s) => s.value));
const VALID_OUTPUT_TYPES = new Set(OUTPUT_TYPES.map((o) => o.value));
const MAX_INPUT_LENGTH = 4000;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { input, style, outputType, flavor } = body as {
    input?: unknown;
    style?: unknown;
    outputType?: unknown;
    flavor?: unknown;
  };

  if (typeof input !== "string" || !input.trim()) {
    return NextResponse.json({ error: "input is required" }, { status: 400 });
  }
  if (input.length > MAX_INPUT_LENGTH) {
    return NextResponse.json(
      { error: `input must be ${MAX_INPUT_LENGTH} characters or fewer` },
      { status: 400 }
    );
  }
  if (typeof style !== "string" || !VALID_STYLES.has(style as Style)) {
    return NextResponse.json({ error: "invalid style" }, { status: 400 });
  }
  if (typeof outputType !== "string" || !VALID_OUTPUT_TYPES.has(outputType as OutputType)) {
    return NextResponse.json({ error: "invalid outputType" }, { status: 400 });
  }

  try {
    const prompt = buildPrompt(
      input.trim(),
      style as Style,
      outputType as OutputType,
      typeof flavor === "string" ? flavor : undefined
    );
    const text = await generateStory(prompt);
    return NextResponse.json({ text });
  } catch (error) {
    console.error("Bedrock generation failed", error);
    return NextResponse.json(
      { error: "Failed to generate story. Check Bedrock credentials and model access." },
      { status: 500 }
    );
  }
}
