// Prints the competition entry (entry.txt) to stdout, byte for byte.
//
// The entry is a single sentence; this program adds nothing to it —
// no header, no newline, no trailing whitespace. It only moves the
// bytes from the file next to this script onto standard output.
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

async function main() {
  const entryPath = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");

  let bytes;
  try {
    bytes = await readFile(entryPath);
  } catch (error) {
    const detail = error.code ? `${error.code}: ${error.message}` : error.message;
    console.error(`Could not read the entry at ${entryPath} (${detail})`);
    process.exitCode = 1;
    return;
  }

  process.stdout.write(bytes);
}

await main();
