// Your Game Character's One-Line Yelp Review of How You Play
// Entry for the make.fun bounty of the same name.
export const rating = 1; // one star, obviously
export const entry =
  "One star: he loots every corpse, skips every cutscene I rehearsed, and still blames me for dying to the tutorial boss.";

export function review(): string {
  return `${"★".repeat(rating)}${"☆".repeat(5 - rating)} ${entry}`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(review());
}
