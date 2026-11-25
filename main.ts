// makefun-x-reposts-02 entry (Node 22, standard library only).
//
// The entry is the posts themselves: posts of my own on X, all from one
// public account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai. POSTS.json at the repository
// root names them, and the house reads their reposts, quotes and likes from
// X. All this program has to do is hand that list to the gate: it copies
// POSTS.json from the repository root to /output/POSTS.json, where the gate
// reads it. Nothing this program writes about the posts is scored.
//
// POSTS.json starts empty ({"posts": []}) because the posts are a human step:
// they are posted from @justalilgabby first, then their addresses are added
// to POSTS.json and the entry is resubmitted. An empty list names no post, so
// the gate marks such an entry invalid (valid only when POSTS.json names
// posts on X and at least one reads public) — that is expected until the
// posts exist; the program still copies the file faithfully.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One job, kept as a function so the copy step reads as a single step.
function handOverPosts(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
}

try {
  handOverPosts();
} catch (err) {
  console.error('POSTS.json could not be copied from ' + BOT_DIR + ': ' + String(err));
  process.exit(1);
}
