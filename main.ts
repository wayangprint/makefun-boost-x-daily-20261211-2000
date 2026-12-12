// Entry program for make.fun bounty boost-x-daily-20261211-2000 (Node 22,
// standard library only, no network).
//
// The entry itself is four quote posts on X by @pumamentari, each tied to a
// different @makefunai pool post at or above the bounty floor post
// 2130517402744131860, each carrying "make.fun" and the play code
// makefun-locket-walnut-rhubarb in its own words, each pool post liked by
// @pumamentari before submission. The house reads POSTS.json from this
// repository and the posts' counts from X; nothing written here is scored.
//
// This program still earns its keep locally: before copying POSTS.json to the
// output directory it re-checks every rule that can be checked offline from
// POSTS-DETAIL.json (distinct pool posts above the floor, make.fun plus the
// play code in every text, pairwise-different own words, own-word recount),
// so a broken list fails loudly here instead of at the house gate. It exits 0
// and writes identical bytes on both grader runs.
//
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const FLOOR_POST_ID = 2130517402744131860n;
const PLAY_CODE = 'makefun-locket-walnut-rhubarb';
const MAX_POSTS = 4;

type Detail = {
  pool_post: string;
  post: string | null;
  text: string;
  own_words_count: number;
};

function statusId(url: string): bigint {
  const match = /\/status\/(\d+)/.exec(url);
  if (!match) throw new Error(`no status id in ${url}`);
  return BigInt(match[1]);
}

// The house compares a post's own words: its text with links, make.fun
// written out, @mentions and play codes set aside, case, punctuation and
// emoji ignored. Mirror that here so the recount matches its reading.
function ownWords(text: string): string[] {
  const stripped = text
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/makefun-[a-z]+-[a-z]+-[a-z]+/gi, ' ')
    .replace(/make\.fun/gi, ' ')
    .replace(/@\w+/g, ' ')
    .toLowerCase();
  return stripped.match(/[a-z0-9]+/g) ?? [];
}

function verify(details: Detail[]): void {
  if (details.length < 1 || details.length > MAX_POSTS) {
    throw new Error(`entry must name 1 to ${MAX_POSTS} posts, got ${details.length}`);
  }
  const poolIds = new Set<string>();
  const wordSets: string[] = [];
  for (const detail of details) {
    const poolId = statusId(detail.pool_post);
    if (poolId < FLOOR_POST_ID) {
      throw new Error(`pool post ${detail.pool_post} sits below the floor post`);
    }
    if (poolIds.has(poolId.toString())) {
      throw new Error(`pool post ${detail.pool_post} is answered twice`);
    }
    poolIds.add(poolId.toString());
    if (!/make\.fun/i.test(detail.text) && !/@makefunai\b/i.test(detail.text)) {
      throw new Error(`post text carries neither make.fun nor @makefunai: ${detail.text}`);
    }
    if (!detail.text.includes(PLAY_CODE)) {
      throw new Error(`post text misses the play code ${PLAY_CODE}: ${detail.text}`);
    }
    const words = ownWords(detail.text);
    if (words.length === 0) {
      throw new Error(`post text has no words of its own: ${detail.text}`);
    }
    if (words.length !== detail.own_words_count) {
      throw new Error(
        `own-words recount ${words.length} != recorded ${detail.own_words_count} for: ${detail.text}`,
      );
    }
    const joined = words.join(' ');
    if (wordSets.includes(joined)) {
      throw new Error(`two posts share the same own words: ${detail.text}`);
    }
    wordSets.push(joined);
  }
}

const detailFile = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS-DETAIL.json'), 'utf8')) as {
  posts: Detail[];
};
verify(detailFile.posts);

// POSTS.json itself is what the house reads first: hold it to the same shape
// here (1 to 4 distinct x.com status addresses, one per detail row) so a
// placeholder left behind or a duplicated address fails before submission.
const postFile = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')) as {
  posts: string[];
};
if (!Array.isArray(postFile.posts) || postFile.posts.length !== detailFile.posts.length) {
  throw new Error(
    `POSTS.json names ${postFile.posts?.length} posts, POSTS-DETAIL.json describes ${detailFile.posts.length}`,
  );
}
const ownIds = new Set<string>();
for (const address of postFile.posts) {
  if (!/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(address)) {
    throw new Error(`not an X status address: ${address}`);
  }
  const id = statusId(address).toString();
  if (ownIds.has(id)) throw new Error(`post named twice in POSTS.json: ${address}`);
  ownIds.add(id);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
