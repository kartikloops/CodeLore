export type Style = "fantasy" | "scifi" | "horror" | "comedy" | "superhero";

export type OutputType = "story" | "character" | "movie-plot" | "comic";

export const STYLES: { value: Style; label: string; emoji: string }[] = [
  { value: "fantasy", label: "Fantasy", emoji: "⚔️" },
  { value: "scifi", label: "Sci-Fi", emoji: "🚀" },
  { value: "horror", label: "Horror", emoji: "👻" },
  { value: "comedy", label: "Comedy", emoji: "🎭" },
  { value: "superhero", label: "Superhero", emoji: "🦸" },
];

export const OUTPUT_TYPES: { value: OutputType; label: string; emoji: string }[] = [
  { value: "story", label: "Story", emoji: "📖" },
  { value: "character", label: "Character", emoji: "🧑" },
  { value: "movie-plot", label: "Movie Plot", emoji: "🎬" },
  { value: "comic", label: "Comic", emoji: "💬" },
];
