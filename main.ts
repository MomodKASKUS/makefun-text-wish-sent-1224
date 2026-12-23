// One Sentence: the text message you wish you had sent.
// No drafts folder archaeology, no three-paragraph apology.
// One sentence, sent on time, would have changed the weather.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = { line: string; honesty: number; timing: number; ache: number };

const candidates: Candidate[] = [
  { line: "Sorry I went quiet; I did not know how to say I was struggling.", honesty: 5, timing: 3, ache: 4 },
  { line: "I should have texted that I was proud of you instead of waiting for a better moment that never came.", honesty: 5, timing: 5, ache: 5 },
  { line: "You mattered to me more than my last message ever showed.", honesty: 4, timing: 3, ache: 5 },
  { line: "Can we talk properly, not like strangers with a shared history?", honesty: 4, timing: 4, ache: 3 },
];

const score = (c: Candidate): number => c.honesty * 3 + c.timing * 3 + c.ache * 2;

function check(line: string): string {
  const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) throw new Error("one sentence, exactly as promised");
  if (!line.includes("proud of you")) throw new Error("say the thing that went unsaid");
  if (line.length > 120) throw new Error("a text, not a memoir");
  return line;
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
if (score(ranked[0]) - score(ranked[1]) < 3) throw new Error("no clear winner");
const entry = check(ranked[0].line);

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
