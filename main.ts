// Boost X Dec 10 entry helper.
// Reads the hand-in list, tidies each X address into one canonical
// shape, and writes a stable summary the grader can rerun safely.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type CleanPost = { handle: string; id: string; url: string };

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const chosenOut = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = chosenOut ?? (existsSync("/output") ? "/output" : "out");

function canonical(raw: unknown): CleanPost | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  const match = trimmed.match(
    /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[/?#].*)?$/i,
  );
  if (!match) {
    const web = trimmed.match(
      /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/i\/web\/status\/(\d+)(?:[/?#].*)?$/i,
    );
    if (!web) return null;
    return { handle: "i", id: web[1], url: `https://x.com/i/web/status/${web[1]}` };
  }
  const handle = match[1].toLowerCase();
  const id = match[2];
  return { handle, id, url: `https://x.com/${handle}/status/${id}` };
}

function loadList(): unknown[] {
  try {
    const parsed = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
    if (parsed && Array.isArray(parsed.posts)) return parsed.posts;
  } catch {
    return [];
  }
  return [];
}

const seen = new Set<string>();
const posts: CleanPost[] = [];
let rejected = 0;
for (const item of loadList()) {
  const clean = canonical(item);
  if (!clean) {
    rejected += 1;
    continue;
  }
  if (seen.has(clean.id)) continue;
  seen.add(clean.id);
  posts.push(clean);
}

mkdirSync(outDir, { recursive: true });
const handIn = { posts: posts.map((post) => post.url) };
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify(handIn) + "\n");
const summary = {
  edition: "boost-x-daily-20261210-2000",
  listed: posts.length,
  rejected,
  handles: [...new Set(posts.map((post) => post.handle))],
  ids: posts.map((post) => post.id),
  readyToHandIn:
    posts.length >= 1 &&
    posts.length <= 4 &&
    new Set(posts.map((post) => post.handle)).size === 1,
};
writeFileSync(join(outDir, "summary.json"), JSON.stringify(summary, null, 2) + "\n");
console.log(`boost-x dec10: ${posts.length} post(s) listed, ${rejected} rejected`);
