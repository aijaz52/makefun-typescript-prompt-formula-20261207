import { mkdir, writeFile } from "node:fs/promises";

const prompt = `Act as a senior TypeScript engineer. Build [app/feature] in this repository to meet [acceptance criteria]. Inspect the codebase, scripts, and conventions first; preserve its architecture and don’t invent requirements. Implement the smallest complete solution. Keep TypeScript strict; don’t weaken compiler settings or use any/unsafe casts without a documented reason. Validate untrusted inputs at boundaries; protect secrets, enforce authorization, prevent injection and unsafe rendering, and handle errors safely. Add focused tests for success, edge cases, failures, and security-relevant behavior. Run typecheck, lint, tests, and production build (or repository equivalents); fix failures. Review the diff for regressions, exposed secrets, and unmet criteria. Ship only after checks pass. Report files changed, exact commands and results, assumptions, and unverified risks—never claim checks you didn’t run. If blocked, explain why and give the smallest next step.`;

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", prompt, "utf8");
