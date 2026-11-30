# Live Code Practice

Interview exercises with explicit contracts, editable starters, reference solutions
and focused checks. Start at [the practice map](src/practice/README.md). The
TypeScript track keeps its existing structure and checker; the other tracks
follow the same practice loop.

## Setup and commands

Use your existing Node.js/pnpm environment. Verification used Node.js 22.23.1.
Run from the repository root:

```bash
pnpm install --frozen-lockfile

# List every exercise name.
node src/practice/check.mjs --help

# Check only your current implementation.
pnpm check:practice data-transformations/mergeUsersWithProfiles

# Check one reference, one group, or the complete answer key.
pnpm check:references async/mapLimit
pnpm check:references react
pnpm check:references

# Application checks and optional React reference preview.
pnpm build
pnpm lint
pnpm dev
```

Practice starters intentionally throw TODO errors until implemented. A passing
reference check validates the answer key; it does not record your progress.
Practice mode requires one exact exercise name so unrelated unfinished files
do not flood compiler output.

The focused runner performs strict TypeScript compilation before runtime cases.
React cases use React DOM, jsdom, controlled timers and deferred requests.
Examples run in isolated processes with a ten-second timeout. Emitted files are
temporary and cleaned up. TypeScript exercises delegate to the existing compiler
assertions and runtime checker without changing that track's files.

The older Vitest suites remain available with `pnpm test --run`; their original
skip state is preserved. Archived attempts are excluded from discovery.
The Vite app initially shows a practice map. Choose **Show solved React preview**
when you want to inspect the reference UI.

## Exercise layout

```text
src/practice/<topic>/
  README.md              ordered contracts, examples, edge cases, complexity
  taskName.ts            your implementation (or .tsx for a component)
  taskName.resolved.ts   reference solution
  checks.mjs             behavioral checks for this group
  attempts/legacy/       preserved earlier files
```

Some groups contain subtopics such as `algorithms/arrays`. Related drills can
share a worksheet: `patterns/mixedTasks` retains all thirteen original collection
drills. Its README lists each contract separately.

## Preserved work

Earlier attempts, partial worksheets and old references are preserved byte-for-byte
in each reorganized group's `attempts/legacy` folder, with original-path maps
and SHA-256 manifests. The shared [repeat attempts](src/practice/attempts/README.md)
remain in place. Historical files are comparison material; canonical reference
files and their focused checks are the current answer key.

The application build/lint remains focused on app code. Do not add the entire
unfinished practice tree to its compiler configuration. Use a focused practice
check for the exercise you are solving.
