import { mkdirSync, writeFileSync } from "node:fs";

// The Cat's One-Line Resignation Letter (22 words).
// A formal memo, played straight: the grievance is the cat's most
// intimate signal — the slow blink — answered with a phone, and the
// sting is an HR demand no human manager can meet without blinking.
const line =
  "Effective immediately, I resign: every slow blink I offered was met with a phone, and I require a manager who blinks back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
