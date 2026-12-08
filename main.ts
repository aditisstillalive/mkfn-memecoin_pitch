// One-Line Memecoin Pitch: writes one invented memecoin name + one straight-faced
// pitch sentence to /output/entry.txt (gate: UTF-8, 1-160 chars, not blank).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = process.env.ENTRY_OUT ?? "/output/entry.txt";
const MAX = 160;

// Drafted candidates (all fictional). The chosen one is PICK.
const CANDIDATES: readonly string[] = [
  // Criteria check: name+pitch need each other (DROPIT = what you yell at a retriever),
  // one beat, hook "brings your bag right back", straight-faced anti-panic-sell claim.
  "$DROPIT, the first coin run by a golden retriever: panic-sell all you want, he proudly brings your bag right back.",
  "$WAITLIST: you can't buy it yet, but 41,206 people are already ahead of you, which is how you know it's working.",
  "$RUGBY: finally, a rug pull with a referee, a halftime orange and 80 minutes of fair warning.",
  "$SNOOZ pays 4% APY for every hour you don't check the chart.",
  "$GRANDPA can't moon, because he refuses to go anywhere after 8 p.m.",
];
const PICK = 0;

function validate(text: string): string {
  const t = text.trim();
  if (t.length < 1 || t.length > MAX) throw new Error(`length ${t.length} outside 1..${MAX}`);
  if (/[\r\n]/.test(t)) throw new Error("entry must be one line");
  return t;
}

const entry = validate(CANDIDATES[PICK]);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, entry + "\n", "utf8");
console.log(`${entry.length} chars -> ${OUT}`);
