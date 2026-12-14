// Retest variant: the desktop cleanup that ate a finished report's send time.
// One printable line, because the bounty gate allows exactly that.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession: string =
  "Boss, Friday's 6 p.m. report was 2 hours late because I deleted 214 screenshots, sorted 87 into 9 folders, and shredded 3 copies of a March 12 draft; Priya caught me at 8:03 feeding page 4 into the shredder, tidying the evidence instead of sending what I'd finished at 5:47.";

function guardShape(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must stay on a single line");
  }
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry length ${line.length} is outside 1-280 characters`);
  }
}

function dropEntryFile(line: string): string {
  const primaryDir = "/output";
  try {
    mkdirSync(primaryDir, { recursive: true });
    const primaryPath = join(primaryDir, "entry.txt");
    writeFileSync(primaryPath, line + "\n", "utf8");
    return primaryPath;
  } catch {
    const fallbackDir = join(process.cwd(), "output");
    mkdirSync(fallbackDir, { recursive: true });
    const fallbackPath = join(fallbackDir, "entry.txt");
    writeFileSync(fallbackPath, line + "\n", "utf8");
    return fallbackPath;
  }
}

guardShape(confession);
const writtenTo = dropEntryFile(confession);
console.log(confession);
console.log(`length: ${confession.length} characters`);
console.log(`written: ${writtenTo}`);
