// My Houseplant Died, One Sentence: Its Funniest Excuse
// The plant pleads its case: it died of thirst beside a full aquarium
// while its owner was away on holiday.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I died of thirst six inches from Kevin, your goldfish, who spent your entire holiday doing laps in a full tank of water.";

// Gate guard: entry.txt must hold 1-200 characters in a single sentence.
if (excuse.length < 1 || excuse.length > 200 || excuse.includes("\n")) {
  throw new Error(`excuse out of bounds: ${excuse.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
