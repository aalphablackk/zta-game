import { createHash } from "node:crypto";
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.argv[2] || "out";
const MAX_BYTES = 30 * 1024 * 1024;

async function files(dir) {
  const results = [];
  for (const entry of await readdir(join(root, dir), { withFileTypes: true })) {
    const path = dir + "/" + entry.name;
    if (entry.isDirectory()) results.push(...await files(path));
    else if (entry.isFile()) results.push(path);
  }
  return results;
}

const paths = [
  "/index.html", "/manifest.webmanifest", "/pwa/icon-192.png", "/pwa/icon-512.png",
  "/assets/world/starter-room-background.webp",
  "/assets/characters/player-bases/player-base-male-average-short-v01.png",
  "/assets/characters/player-bases/player-base-female-average-bun-v01.png",
  ...await files("/assets/zta-hub"),
  ...await files("/assets/home/rooms/progression-shells"),
  "/assets/characters/npc-portraits/npc-creative-partner-female-v01.png",
  "/assets/characters/npc-portraits/npc-creator-musician-male-v01.png",
  "/assets/characters/npc-cast/npc-teacher-miriam.svg",
  "/assets/characters/npc-cast/npc-musician-zara.svg",
  "/assets/characters/npc-cast/npc-rival-ife.svg",
  "/assets/environments/locations/environment-city-center.svg",
  "/assets/environments/city/environment-residential-street-v01.webp",
  "/assets/environments/interiors/environment-interior-cafe-v01.svg",
  "/assets/environments/venues/environment-public-library-v01.webp",
  "/assets/environments/venues/environment-music-studio-v01.webp",
  "/assets/environments/locations/environment-market-district.svg",
  "/assets/home/furniture/beds/furniture-bed-improved-v01.png",
  "/assets/home/furniture/desks/furniture-desk-study-v01.png",
  "/assets/home/furniture/sofas/furniture-sofa-improved-v01.png",
  ...await files("/_next/static"),
].sort();
const digest = createHash("sha256");
let size = 0;
for (const path of paths) {
  size += (await stat(join(root, path))).size;
  if (size > MAX_BYTES) throw new Error("Offline shell exceeds the 30 MiB cache budget.");
  digest.update(path).update(await readFile(join(root, path)));
}
const template = await readFile(new URL("./offline-worker.template.js", import.meta.url), "utf8");
digest.update(template);
const version = digest.digest("hex").slice(0, 16);
await writeFile(join(root, "sw.js"), template.replace("__CACHE_VERSION__", version).replace("__PRECACHE_PATHS__", JSON.stringify(paths)));
console.log(`Offline cache prepared: ${paths.length} resources, ${(size / 1024 / 1024).toFixed(2)} MiB.`);
