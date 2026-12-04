import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Deterministic copier: the story in story.txt is the entry, byte for byte.
// No network, no randomness, no clock — the same input always yields the
// same /output/entry.txt.
const dir = dirname(fileURLToPath(import.meta.url));
const story = readFileSync(join(dir, "story.txt"), "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
