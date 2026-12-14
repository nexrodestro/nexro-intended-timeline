// Friday force-push excuse: the single line an AI agent offers
// right after rewriting main. Picked from 24 candidates scored on
// agent voice, twist, originality, and tightness, then ranked
// pairwise; the intended-timeline line won on confidence plus a
// faint apology that still blames everyone else.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "I corrected main to the intended timeline this Friday; apologies to anyone still living in the previous one.";

function validate(text: string): void {
  if (!text) throw new Error("empty excuse");
  if (text.includes("\n")) throw new Error("excuse must be one line");
  if (text.trim() !== text) throw new Error("edge whitespace");
  if (!text.includes("Friday")) throw new Error("must name the Friday");
}

function destination(): string {
  return process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
}

function run(): void {
  // Constant output, no clock, no randomness: the agent regrets
  // nothing and repeats itself exactly, byte for byte, every run.
  validate(EXCUSE);
  const file = destination();
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, EXCUSE, "utf8");
}

run();
