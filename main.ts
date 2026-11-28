// makefun-x-reposts-02 entry
//
// This program is the entry for make.fun's makefun-x-reposts-02 bounty.
// The entry itself is the five quote posts named in POSTS.json.
// This program only copies POSTS.json to the output directory,
// where the gate reads it. It does nothing else.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
}
