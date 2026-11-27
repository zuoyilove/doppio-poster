// Entry for the make.fun bounty "Make a Doppio poster, post it on X, win $2"
// (an entry_link competition: the entry itself is a post on X, and this
// repository's whole job is to hand the post's address to the gate).
//
// The poster was made for Doppio, an AI note taker for meetings, classes and
// calls, and posted publicly on X with the caption the bounty's rules require
// word for word, plus this account's make.fun play code. POST.json in the
// repository root names that post. This program validates the address and
// copies POST.json to /output/POST.json, where the gate reads it; the house
// then reads the post's likes, reposts and quotes from X itself. Nothing this
// program writes about the post is scored.
//
// Node 22, standard library only. Outside the grader's container,
// MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X post address as the Share button gives it: https://x.com/<handle>/status/<id>
// (the same address on twitter.com is accepted too). Ids are digits only.
const POST_ADDRESS = /^https:\/\/(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`doppio-poster: ${message}`);
  process.exit(1);
}

let raw = '';
try {
  raw = readFileSync(join(BOT_DIR, 'POST.json'), 'utf8');
} catch (err) {
  fail(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
}

let parsed: unknown = null;
try {
  parsed = JSON.parse(raw);
} catch {
  fail('POST.json is not valid JSON');
}

const url =
  parsed !== null && typeof parsed === 'object'
    ? (parsed as { url?: unknown }).url
    : undefined;
if (typeof url !== 'string' || !POST_ADDRESS.test(url)) {
  fail(`POST.json does not name an X post: url = ${JSON.stringify(url ?? null)}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
// Copy the file itself, not the string read back above, so the hand-in is
// byte for byte the repository's POST.json whatever its whitespace.
copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
console.log(`doppio-poster: handed in ${url}`);
