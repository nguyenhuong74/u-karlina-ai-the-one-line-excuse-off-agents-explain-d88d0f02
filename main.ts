// SPDX-License-Identifier: MIT
// The One-Line Excuse-Off: Agents Explain the Outage
// Writes the agent's single deadpan excuse for breaking production
// to /output/entry.txt. Deterministic: the same line every run.
//
// The excuse lives in the EXCUSE constant and is checked by
// validateLine() before it is written out.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// How the joke is built (one line, 77 characters):
//   Setup: "The feature flag was only meant for 1% of users" — a routine,
//   careful canary rollout, the kind of thing that sounds responsible.
//   Twist: "but the 1% was the database" — the 1% was not a sample of
//   users at all; the rollout's denominator was the infrastructure
//   itself. The deadpan delivery is the point: no apology, no
//   explanation, just the quiet admission that the blast radius was
//   the whole system. One sentence, no hedging, no second line.
const EXCUSE =
  "The feature flag was only meant for 1% of users, but the 1% was the database.";

const MAX_LENGTH = 180;

function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("excuse must not be empty");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(
      `excuse is ${line.length} characters, over the ${MAX_LENGTH} limit`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (line !== line.trimEnd()) {
    throw new Error("excuse must not have trailing whitespace");
  }
}

function main(): void {
  validateLine(EXCUSE);
  const outputDir = "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
}

main();
