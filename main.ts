// u-adzinsyariif-late-line-big-laugh-5cda898d: one funny late line, written to entry.txt.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const filePath = join(outputDir, 'entry.txt');
const excuse = "Siri refused to unlock my phone until I apologized for yesterday's tone.";

writeFileSync(filePath, excuse, 'utf8');
