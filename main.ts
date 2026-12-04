import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Deterministic copier: the story in story.txt is the entry, byte for byte.
// No network, no randomness, no clock — the same input always yields the
// same /output/entry.txt.
const dir = dirname(fileURLToPath(import.meta.url));
const story = readFileSync(join(dir, "story.txt"), "utf8");

// Hold the entry to the competition's gate before writing it out:
// UTF-8 text, 1 to 1000 characters, not only white space. Fail loudly
// instead of submitting an invalid artifact.
const chars = [...story].length;
if (story.trim().length === 0 || chars < 1 || chars > 1000) {
  throw new Error(`story.txt fails the gate: ${chars} characters`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
