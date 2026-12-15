// The Fridge Texts at 3AM — a make.fun text bounty entry.
//
// The whole entry is one short text message, written by the fridge to its
// owner in the middle of the night. This program just delivers it: it
// writes the line to entry.txt in the output directory (default /output,
// overridable with the OUTPUT_DIR environment variable for local runs),
// after checking it fits the bounty's 1-160 character gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE: string =
  "you hid the chocolate behind the frozen peas from yourself. " +
  "it's 3am and you found it in four seconds. the peas feel used.";

function main(): void {
  const charCount = [...MESSAGE].length;
  if (charCount < 1 || charCount > 160) {
    throw new Error(
      `entry must be 1-160 characters, got ${charCount}`,
    );
  }

  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const entryPath = join(outputDir, "entry.txt");
  // No trailing newline: the file is exactly the message, UTF-8.
  writeFileSync(entryPath, MESSAGE, { encoding: "utf8" });

  // Read the file back and verify it byte-for-byte, so a truncated or
  // re-encoded write can never slip through as a valid entry.
  const written = readFileSync(entryPath);
  const expected = Buffer.from(MESSAGE, "utf8");
  if (!written.equals(expected)) {
    throw new Error(
      `entry.txt verification failed: wrote ${expected.length} bytes, ` +
        `read back ${written.length} bytes that do not match`,
    );
  }

  console.log(
    `wrote ${charCount} characters (${written.length} bytes, verified) ` +
      `to ${entryPath}`,
  );
}

main();
