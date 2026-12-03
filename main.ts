// main.ts — entry program for the make.fun news-image-20261203 competition.
//
// The entry is an original illustrated front page that sums up the world
// news of Thursday 3 December 2026. It ships in this repository as
// entry.png. This program's only job is to place an exact copy of that
// image at <output dir>/entry.png, then prove the copy is byte-for-byte
// identical to the original by comparing SHA-256 digests. It uses only
// the Node.js standard library.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE_NAME = "entry.png";
const MAX_BYTES = 1_048_576;

function sha256Hex(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, SOURCE_NAME);
  const targetPath = join(outputDir, SOURCE_NAME);

  const sourceInfo = statSync(sourcePath);
  if (!sourceInfo.isFile()) {
    throw new Error(`source image is not a regular file: ${sourcePath}`);
  }
  if (sourceInfo.size > MAX_BYTES) {
    throw new Error(
      `source image is ${sourceInfo.size} bytes, over the 1 MiB limit`,
    );
  }

  const sourceHash = sha256Hex(sourcePath);
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);

  // The checks below prove the copy is a byte-for-byte replica of the
  // original: first the file size must match, then the SHA-256 digest
  // must match — a digest collision on a changed file is infeasible.
  const targetInfo = statSync(targetPath);
  if (targetInfo.size !== sourceInfo.size) {
    throw new Error(
      `verification failed: copied entry.png is ${targetInfo.size} bytes, ` +
        `expected ${sourceInfo.size} bytes (source size)`,
    );
  }
  const targetHash = sha256Hex(targetPath);
  if (targetHash !== sourceHash) {
    throw new Error(
      `verification failed: copied entry.png does not match the source ` +
        `(source sha256 ${sourceHash}, copy sha256 ${targetHash})`,
    );
  }

  console.log(
    `wrote ${targetPath} (${targetInfo.size} bytes, sha256 ${targetHash}) — verified identical to ${SOURCE_NAME}`,
  );
}

main();
