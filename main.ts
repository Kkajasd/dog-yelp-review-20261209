// A Dog's One-Line Yelp Review — a dog reviews the mailman.
// Writes the one-line review to /output/entry.txt. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "The mailman shows up every single day, never knocks, and I have to protect this whole house alone. Five stars — he keeps me employed.";

// Self-check against the kit gate: 1–200 characters, not only whitespace.
const chars = [...REVIEW].length;
if (chars < 1 || chars > 200 || REVIEW.trim().length === 0) {
  throw new Error(`review is ${chars} chars, outside the 1–200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
