import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const contentDir = path.join(root, "src", "content");
const publicMediaDir = path.join(root, "public", "media", "lesson-videos");

// 1. Check Day 5 exclusion across src/ and public/
function scanForDay5(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.name.toLowerCase().includes("day-5") || entry.name.toLowerCase().includes("day 5")) {
      throw new Error(`DAY 5 EXCLUSION VIOLATION: forbidden file/folder ${full}`);
    }
    if (entry.isDirectory()) {
      scanForDay5(full);
    }
  }
}

scanForDay5(path.join(root, "src"));
scanForDay5(path.join(root, "public"));

// 2. Check all 25 lesson videos exist and no full-day recordings are in public/
const forbiddenRecordings = [
  "Day-1 TwoPointers Vid.mp4",
  "Day-2.mp4",
  "Day-3.mp4",
  "Day-4.mp4",
  "Day-5.mp4",
];

if (!fs.existsSync(publicMediaDir)) {
  throw new Error(`Missing public media directory: ${publicMediaDir}`);
}

const publicFiles = fs.readdirSync(publicMediaDir);
for (const forbidden of forbiddenRecordings) {
  if (publicFiles.includes(forbidden)) {
    throw new Error(`PRIVATE RECORDING EXPOSED IN PUBLIC: ${forbidden}`);
  }
}

// Verify every video referenced in day-1..4.ts exists in public/media/lesson-videos
let referencedVideos = 0;
for (const d of [1, 2, 3, 4]) {
  const tsText = fs.readFileSync(path.join(contentDir, `day-${d}.ts`), "utf-8");
  const matches = [...tsText.matchAll(/"file":\s*"([^"]+\.mp4)"/g)];
  for (const m of matches) {
    referencedVideos++;
    const file = m[1];
    if (!publicFiles.includes(file)) {
      throw new Error(`Missing referenced lesson video in public/media/lesson-videos: ${file}`);
    }
  }
}

console.log(`PASS: Day 5 completely excluded from src/ and public/.`);
console.log(`PASS: 0 private full-day recordings exposed in public/.`);
console.log(`PASS: All ${referencedVideos} lesson video references verified in public/media/lesson-videos/ (${publicFiles.length} total files).`);
