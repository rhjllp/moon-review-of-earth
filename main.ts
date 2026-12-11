// One Line: The Moon's Review of Earth — make.fun entry
// Writes one line from the Moon reviewing Earth after 4 billion years
// to /output/entry.txt and verifies the written content matches exactly.

import { writeFileSync, readFileSync } from "node:fs";

const entry =
  "Four billion years of tides, and the best thing you ever did was look up and wave back.";

// Character gate: one line, max 140 chars.
// The Moon's voice: 4 billion years of tides, and the one thing
// it remembers is humans looking up and waving back.
if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error("Entry must be a single line within 1-140 chars.");
}

writeFileSync("/output/entry.txt", entry, { mode: 0o644 });

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt does not match the entry.");
}
console.log("OK: Moon review written (" + entry.length + " chars).");
