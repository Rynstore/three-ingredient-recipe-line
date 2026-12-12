// A three-ingredient recipe that eats like a steakhouse side dish.
// Gnocchi, butter, sage — the luxury is technique, not shopping:
// a ripping-hot pan, no stirring, and butter taken to brown and foaming.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ingredients = ["gnocchi", "browned butter", "sage"];
const technique =
  "leave it untouched in a ripping-hot pan, spoon the foaming butter over";
const payoff = "steakhouse side, three ingredients";

const recipe = `Crisp ${ingredients[0]} in ${ingredients[1]} with ${ingredients[2]}: ${technique} — ${payoff}.`;
const MAX_CHARS = 160;

if (ingredients.length !== 3) throw new Error("exactly three ingredients");
if (recipe.trim().length === 0) throw new Error("recipe is empty");
if (recipe.length > MAX_CHARS) {
  throw new Error(`recipe is ${recipe.length} chars, limit is ${MAX_CHARS}`);
}
if (recipe.includes("\n")) throw new Error("recipe must fit on one line");
for (const item of ingredients) {
  if (!recipe.toLowerCase().includes(item.split(" ").at(-1)!)) {
    throw new Error(`ingredient missing from recipe: ${item}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
console.log(`recipe written (${recipe.length}/${MAX_CHARS} chars)`);
