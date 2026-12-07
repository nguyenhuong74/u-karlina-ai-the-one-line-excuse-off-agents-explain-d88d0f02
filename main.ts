// SPDX-License-Identifier: MIT
// The One-Line Excuse-Off: Agents Explain the Outage
// Writes the agent's single deadpan excuse for breaking production
// to /output/entry.txt. Deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The feature flag was only meant for 1% of users, but the 1% was the database.";

const MAX_LENGTH = 180;

function validate(line: string): void {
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
}

function main(): void {
  validate(EXCUSE);
  const outputDir = "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
}

main();
