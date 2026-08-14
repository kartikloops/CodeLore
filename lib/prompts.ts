import type { OutputType, Style } from "@/lib/types";

const STYLE_DESCRIPTIONS: Record<Style, string> = {
  fantasy: "an epic fantasy world of kingdoms, magic, and ancient prophecies",
  scifi: "a hard sci-fi universe of starships, AI, and distant colonies",
  horror: "a tense horror setting full of dread and the unknown",
  comedy: "a lighthearted comedy full of absurd mishaps and witty banter",
  superhero: "a superhero universe of secret identities and dramatic showdowns",
};

const OUTPUT_INSTRUCTIONS: Record<OutputType, string> = {
  story: "Write a short story (3-5 paragraphs) with a clear beginning, conflict, and resolution.",
  character: "Write a character profile: name, appearance, personality, and a short backstory tying them to the technical concept.",
  "movie-plot": "Write a movie pitch: title, logline, and a short plot synopsis (3-5 paragraphs).",
  comic: "Write a short comic script: panel-by-panel descriptions with dialogue, 5-8 panels.",
};

export function buildPrompt(
  input: string,
  style: Style,
  outputType: OutputType,
  flavor?: string
): string {
  return `You are a creative writer who transforms technical software artifacts (commit messages, error logs, code snippets) into fiction set in ${STYLE_DESCRIPTIONS[style]}.

Technical input:
"""
${input}
"""

Task: ${OUTPUT_INSTRUCTIONS[outputType]}
${flavor ? `\nAdditional direction: ${flavor}\n` : ""}
The technical concepts in the input (e.g. race conditions, connection failures, locks, retries) should map to real plot elements or conflicts in the story — don't just mention them literally. Give the piece a title on the first line, then a blank line, then the content. Do not include any preamble or explanation outside of the title and content.`;
}
