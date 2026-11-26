import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE: string = "Can't join—if I attend, we'll need a follow-up to align on what we just aligned on, and I'm already double-booked for that.";

const outDir: string = process.env.OUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), EXCUSE, { encoding: 'utf8' });

process.exit(0);
