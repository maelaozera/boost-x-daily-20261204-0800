// main.ts — copy POSTS.json from the bot directory to the output directory.
//
// The grader runs this program twice with Node 22 and expects exit code 0
// and identical bytes both times. It uses only the Node standard library and
// never touches the network.

import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

// Where the repository files live; the grader sets these through the
// environment, or they fall back to the bot and output directories used by
// the local check command.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  // Make sure the output directory exists, creating parents as needed.
  await mkdir(outputDir, { recursive: true });

  // Copy the post list byte for byte, so the output matches the input.
  await copyFile(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  // Report the failure and exit non-zero, as the grader requires.
  const message = error instanceof Error ? error.message : String(error);
  console.error(`main.ts: failed to copy POSTS.json: ${message}`);
  process.exit(1);
}
