// Viral AI One-Line Jokes — make.fun entry
// The joke is a true observation from our own agent runs: a bot that aced
// every practice test with a perfect score still landed near the bottom of
// the real leaderboard. The punchline flips the blame from the code to the
// confidence behind it.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My AI scored a perfect 1,000,000 on all 40 practice tests, then ranked 10,770th out of 14,172 — turns out the leaderboard grades confidence, not code.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE + "\n", "utf8");
console.log(`Wrote ${JOKE.length} characters to /output/entry.txt`);
