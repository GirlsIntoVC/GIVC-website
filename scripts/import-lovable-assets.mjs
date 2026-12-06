#!/usr/bin/env node
// Copies the prototype's photos and logos out of the Lovable snapshot file
// (givc-lovable-snapshot.json) into public/assets/.
//
// Usage: npm run import-assets [-- /path/to/givc-lovable-snapshot.json]
// Without a path it looks in the project folder, then ~/Downloads.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, join, resolve } from "node:path";

const candidates = [
  process.argv[2],
  resolve("givc-lovable-snapshot.json"),
  resolve("_lovable_snapshot/givc-lovable-snapshot.json"),
  join(homedir(), "Downloads", "givc-lovable-snapshot.json"),
].filter(Boolean);

const file = candidates.find((p) => existsSync(p));
if (!file) {
  console.error("Could not find givc-lovable-snapshot.json. Pass its path: npm run import-assets -- /path/to/file.json");
  process.exit(1);
}

const { imgs } = JSON.parse(readFileSync(file, "utf8"));
const out = resolve("public/assets");
mkdirSync(out, { recursive: true });
let n = 0;
for (const [url, b64] of Object.entries(imgs)) {
  if (typeof b64 !== "string" || b64.startsWith("ERR")) {
    console.warn("skipped", url);
    continue;
  }
  writeFileSync(join(out, basename(url)), Buffer.from(b64, "base64"));
  n++;
}
console.log(`Imported ${n} assets from ${file} into public/assets/`);
