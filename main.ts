// worst-superpower: writes the one-line entry to the grading output.
// The entry itself lives in entry.txt next to this file; this program only
// checks it and copies it, so the text the judge sees is exactly the text
// stored in the repository, byte for byte.

import * as fsp from "node:fs/promises";
import { dirname as dirOf, join as joinPath } from "node:path";
import { fileURLToPath as urlToPath } from "node:url";

const ENTRY_FILE = "entry.txt";
const LONGEST_ALLOWED = 140;

function abort(reason: string): never {
  throw new Error("worst-superpower: " + reason);
}

async function buildEntry(): Promise<void> {
  const home = dirOf(urlToPath(import.meta.url));
  const origin = joinPath(home, ENTRY_FILE);

  let raw: Buffer;
  try {
    raw = await fsp.readFile(origin);
  } catch (e) {
    abort("entry file unreadable: " + origin + " (" + (e as Error).message + ")");
  }

  let line: string;
  try {
    line = new TextDecoder("utf-8", { fatal: true }).decode(raw);
  } catch {
    abort("entry file is not strict UTF-8: " + origin);
  }

  if (line.includes("\n") || line.includes("\r")) {
    abort("entry must be a single line with no line breaks");
  }
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    abort("entry must not be blank");
  }
  if (line !== trimmed) {
    abort("entry must not begin or end with spaces");
  }
  const size = [...line].length;
  if (size > LONGEST_ALLOWED) {
    abort("entry is " + size + " characters; the cap is " + LONGEST_ALLOWED);
  }

  const destDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
  const dest = joinPath(destDir, ENTRY_FILE);
  try {
    await fsp.mkdir(destDir, { recursive: true });
    await fsp.writeFile(dest, raw);
  } catch (e) {
    abort("cannot write " + dest + " (" + (e as Error).message + ")");
  }

  let back: Buffer;
  try {
    back = await fsp.readFile(dest);
  } catch (e) {
    abort("cannot read back " + dest + " (" + (e as Error).message + ")");
  }
  if (!back.equals(raw)) {
    abort("output differs from source: " + dest + " vs " + origin);
  }

  console.log("source=" + origin);
  console.log("output=" + dest);
  console.log("characters=" + size);
  console.log("bytes=" + raw.length);
  console.log("entry=" + line);
}

buildEntry().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
});
