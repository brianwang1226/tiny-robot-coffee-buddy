import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Tiny robot buddy holding a cup of coffee: an AI-generated picture,
// 1024x1024 JPEG, written to /output/entry.png. The gate allows a whole
// PNG or JPEG, at most 1 MiB and 1024 by 1024 pixels. The robot holds the
// cup with both hands and the steam curls up past its face, so the subject
// reads at a glance even at icon size. Revised once for the comment.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.png");
copyFileSync(join(import.meta.dirname, "robot.jpg"), entryPath);

const bytes = statSync(entryPath).size;
if (bytes > 1048576) {
  console.error(`Entry image must be at most 1 MiB, got ${bytes} bytes.`);
  process.exit(1);
}

console.log(`Wrote entry image to ${entryPath}.`);
