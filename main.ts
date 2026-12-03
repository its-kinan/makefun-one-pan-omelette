// One Pan, One Perfect Omelette — make.fun entry.
// Deterministic: writes one fixed recipe text to /output/entry.txt.
// No network, no randomness, no timestamps, no absolute paths in output.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE: string = `ONE PAN, ONE PERFECT OMELETTE — BROWN-BUTTER GRUYÈRE & CHIVE (serves 1)
Eggs: 3 large, room temperature, beaten with 1 tbsp cold water, pinch of salt. Fat: 15g unsalted butter. Filling: 30g grated Gruyère, 1 tbsp snipped chives. Extras: flaky salt, black pepper.
Melt the butter in a 20cm non-stick pan over medium heat, 1 min, until it foams and smells nutty. Pour in the eggs; stir slowly with a spatula for 20 sec as they set. Tilt to spread the eggs thin; scatter Gruyère and chives over one half. Cook 40 sec on low, fold the bare half over, slide onto a warm plate — the middle should still tremble.
Variations: swap Gruyère for 40g mushrooms sautéed with thyme, or 30g smoked salmon with dill and crème fraîche.
Tips: (1) Room-temperature eggs cook evenly; cold eggs seize and turn rubbery. (2) Pull the pan off the heat while the centre still looks wet; residual heat finishes it. (3) Rest 30 sec before cutting — the cheese sets, the centre settles, and the omelette stays golden.`;

function main(): void {
  const chars: number = [...RECIPE].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`recipe must be 1-1000 characters, got ${chars}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", RECIPE, "utf8");
}

main();
