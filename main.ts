// Entry validator for the make.fun "Boost make.fun's newest posts on X" bounty.
// Reads POSTS.json beside this file, checks every entry is an X post URL,
// and prints the list. Standard library only, no network requests.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");

const POST_URL_PATTERN = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`Invalid POSTS.json: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(postsPath, "utf8");
} catch {
  fail("could not read POSTS.json next to main.ts");
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail('expected an object of the form {"posts": [...]}');
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}

for (const post of posts) {
  if (typeof post !== "string" || !POST_URL_PATTERN.test(post)) {
    fail(
      `each post must look like https://x.com/<handle>/status/<id>, got: ${JSON.stringify(post)}`,
    );
  }
}

console.log(`Posts: ${posts.length}`);
posts.forEach((post, index) => {
  console.log(`${index + 1}. ${post}`);
});
