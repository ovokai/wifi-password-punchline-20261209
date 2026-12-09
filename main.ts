// main.ts — Wi-Fi Password Punchline Sprint entry.
// Zero dependencies, Node 22, ESM. Writes one line of comedy about
// Wi-Fi passwords to entry.txt in the grader's output directory.

// Step 1: the joke itself, kept as a single constant so the program's
// whole job is to publish exactly this one line, unchanged.
// The turn: an unguessable household password treated like ordnance —
// specific, visual, tight, and easy to repeat to a friend.
const JOKE =
  "I made our Wi-Fi password unguessable, so now every guest watches me type it like I'm defusing a bomb.";

// Step 2: the gate from the kit's RULES.txt — entry.txt must be UTF-8
// text of 1 to 140 characters, and not only white space.
const MAX_CHARS = 140;

// Step 3: output directory. The grader sets MAKEFUN_OUTPUT_DIR; when it
// is absent (a local run) fall back to ./output next to the program.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
}

// Step 4: sandbox-safe clearing. The grader's output dir is a mounted
// directory we must not delete or chmod, so we create it if missing and
// remove only the entries inside it, one by one.
function clearContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}


function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`joke must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("joke must not be only white space");
  }
  // The judge weighs whether the line is really about Wi-Fi passwords,
  // so check both words are present before anything is written.
  const lower = line.toLowerCase();
  if (!lower.includes("wi-fi") || !lower.includes("password")) {
    throw new Error("joke must be about Wi-Fi passwords");
  }
}

// Step 5: the runner — validate the joke, resolve the output dir, clear
// its contents, write entry.txt, make it world-readable (0644), and
// report the character count so a run's output is easy to check.
function main(): void {
  validate(JOKE);
  const outDir = resolveOutDir();
  clearContents(outDir);
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, JOKE + "\n", "utf8");
  chmodSync(outPath, 0o644);
  console.log(`wrote ${JOKE.length} chars to ${outPath}`);
}

main();
