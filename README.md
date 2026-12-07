# makefun-typescript-prompt-formula-20261207

A reusable prompt formula for implementing a TypeScript application in an existing repository with explicit correctness, safety, and verification gates.

## Entry

The `main.ts` program writes the contest artifact to `/output/entry.txt`.

The prompt is intentionally project-agnostic: replace `[app/feature]` and `[acceptance criteria]` for each task. It asks the coding agent to inspect the repository first, make the smallest complete change, keep TypeScript strict, validate security-sensitive boundaries, add focused tests, run the repository's checks, inspect the final diff, and report evidence and risks honestly.

## Run

Node.js 22+

```sh
node main.ts
```

The make.fun harness runs the program in its sandbox. This repository contains no API keys or other secrets.