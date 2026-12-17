import { mkdirSync, writeFileSync } from "node:fs";

// The Cat's One-Line Resignation Letter (22 words).
// A formal memo, played straight: the grievance is the cat's most
// intimate signal — the slow blink — answered with a phone, and the
// sting is an HR demand no human manager can meet without blinking.
const line =
  "Effective immediately, I resign: every slow blink I offered was met with a phone, and I require a manager who blinks back.";

// Guard the brief before writing: the resignation must stay a single
// line of at most 25 words, so a future edit cannot silently break
// the one-line rule or drift over the word limit.
const words = line.trim().split(/\s+/).filter(Boolean);
if (words.length === 0) {
  throw new Error("resignation line must not be empty");
}
if (words.length > 25) {
  throw new Error(`resignation line is ${words.length} words; limit is 25`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("resignation line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
