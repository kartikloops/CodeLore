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

export type Preset = {
  label: string;
  style: Style;
  outputType: OutputType;
  flavor?: string;
};

export const PRESETS: Preset[] = [
  {
    label: "⚔️ Boss battle",
    style: "fantasy",
    outputType: "story",
    flavor: "Frame the climax as an intense boss battle between the protagonist and a powerful antagonist.",
  },
  {
    label: "👻 Horror story",
    style: "horror",
    outputType: "story",
  },
  {
    label: "🎬 Movie",
    style: "scifi",
    outputType: "movie-plot",
  },
  {
    label: "🗺️ Fantasy quest",
    style: "fantasy",
    outputType: "story",
    flavor: "Frame it as a quest: a call to adventure, trials along the way, and a final reward.",
  },
];
