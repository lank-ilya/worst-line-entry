// The Worst Line an AI Could Say
// One pickup line, 1-140 characters, the worst an AI could plausibly
// deliver: flat, over-helpful, faintly ominous. The program writes the
// line to /output/entry.txt. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const line =
  "I ran the numbers on us: 98.4% compatible. The other 1.6% is my fear of commitment, which I am patching in the next update. Date me?";

if (line.length > 140) {
  process.stderr.write(`worst-line: line is ${line.length} characters, over the 140 cap\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
const target = join(out, 'entry.txt');
writeFileSync(target, line);
chmodSync(target, 0o644);
process.stdout.write(`worst-line: wrote ${target} (${line.length} characters)\n`);
