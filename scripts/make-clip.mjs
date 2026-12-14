// Cuts a short looping clip for the /gaming page (macOS, uses the built-in avconvert).
//   npm run clip -- <video file> <start second> <end second> <tiktok link>
// Running it again with the same link replaces that clip.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const [file, from, to, link] = process.argv.slice(2);
const start = Number(from);
const end = Number(to);
if (!file || !existsSync(file) || !(end > start) || !link?.startsWith("https://")) {
  console.error("usage: npm run clip -- <video file> <start second> <end second> <tiktok link>");
  process.exit(1);
}

const dir = "public/media/experience/gaming/clips";
const list = "src/data/clips.json";
const name = `${createHash("sha1").update(link).digest("hex").slice(0, 8)}.mp4`;
mkdirSync(dir, { recursive: true });
execFileSync("avconvert", [
  "--source", file,
  "--preset", "PresetMediumQuality",
  "--start", String(start),
  "--duration", String(end - start),
  "--output", `${dir}/${name}`,
  "--replace",
]);

const clips = existsSync(list) ? JSON.parse(readFileSync(list, "utf8")) : [];
const clip = { src: `/media/experience/gaming/clips/${name}`, link };
const i = clips.findIndex((c) => c.link === link);
if (i < 0) clips.push(clip);
else clips[i] = clip;
writeFileSync(list, JSON.stringify(clips, null, 2) + "\n");
console.log(`${name}: ${Math.round(statSync(`${dir}/${name}`).size / 1024)} KB, ${clips.length} clip(s) on the page`);
