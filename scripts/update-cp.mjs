// Saves the current LeetCode and Codeforces stats to src/data/cp.json, the
// fallback the page shows when the live fetch fails. Run:  npm run cp
// A source that fails keeps its previously saved value.
import { readFileSync, writeFileSync } from "node:fs";
import { fetchCp } from "../api/_cp.js";

const FILE = "src/data/cp.json";
let saved = {};
try {
  saved = JSON.parse(readFileSync(FILE, "utf8"));
} catch {}

const fresh = await fetchCp();
const next = {
  leetcode: fresh.leetcode ?? saved.leetcode ?? null,
  codeforces: fresh.codeforces ?? saved.codeforces ?? null,
  updated: fresh.updated,
};
writeFileSync(FILE, JSON.stringify(next, null, 2) + "\n");
console.log(
  `leetcode: ${fresh.leetcode ? "ok" : "failed, kept old"}, codeforces: ${fresh.codeforces ? "ok" : "failed, kept old"}`,
);
