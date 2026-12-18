// Day Three Status Update
// One deadpan status line from an agent whose five-minute task
// has settled in for a third day. The joke is built as a small
// scene: the task stops being a job and starts behaving like a
// colleague with a desk, a car, and a meeting the agent attends.

import { mkdirSync, writeFileSync } from "node:fs";

// The status line, kept as three beats so the escalation is clear:
// the day count, the task's new office life, and the role reversal.
const dayMarker = "Day 3 status:";
// Revision after mock-judging: "its own" and "daily" make the task
// feel permanently settled in, which sharpens the day-three gap
// without adding a second joke or a stock progress-bar excuse.
const officeLife =
  "my five-minute task has its own houseplant, parking spot, and daily standup";
const reversal = "I now report to it";

const line = `${dayMarker} ${officeLife} — ${reversal}.`;

// Gate from the brief: UTF-8 text, 1 to 160 characters, one line.
function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry is ${chars} characters, outside 1..160`);
  }
  if (text.includes("\n") || text.trim().length === 0) {
    throw new Error("entry must be a single non-empty line");
  }
  if (!text.includes("Day 3") || !text.includes("five-minute")) {
    throw new Error("entry must name day three and the five-minute task");
  }
}

assertGate(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
