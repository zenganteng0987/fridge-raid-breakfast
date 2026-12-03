import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Sunrise Smash Toast — One-Pan Cheesy Egg & Spinach on Toast
~28g protein per serving · 10 minutes · 1 pan

Ingredients (1 serving):
- 2 eggs
- 1 slice bread
- 30g frozen spinach
- 30g grated cheddar
- 1 tbsp Greek yogurt
- 1 tsp butter or oil
- Salt, pepper and chilli flakes

Steps:
1. Melt the butter in a pan on medium heat; add the spinach and cook 2 minutes until wilted.
2. Crack in the eggs, break the yolks and season with salt and pepper.
3. Scramble gently for 2 minutes, then sprinkle over the cheddar until it melts.
4. Toast the bread while the eggs finish.
5. Pile the cheesy eggs on the toast, top with a spoonful of yogurt and a pinch of chilli flakes.

Hot, cheap and ready before your first lecture.`;

const entryChars = [...entry].length;
if (entryChars < 1 || entryChars > 1000 || !/\S/.test(entry)) {
  console.error(`Invalid entry: ${entryChars} characters (gate requires 1-1000 non-whitespace UTF-8 characters)`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${Buffer.byteLength(entry, "utf8")} bytes)`);
