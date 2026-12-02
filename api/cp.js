// GET /api/cp -> { leetcode, codeforces, updated }. A source that failed is null.
import { fetchCp } from "./_cp.js";

export default async function handler(req, res) {
  const data = await fetchCp();
  // Vercel's CDN keeps this for an hour, then serves the old copy while it
  // refreshes in the background, so most visitors never wait on LeetCode.
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
  res.status(200).json(data);
}
