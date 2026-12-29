import { describe, expect, it } from "vitest";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { runInNewContext } from "node:vm";

const required = [
  "index.html", "manifest.webmanifest", "pwa/icon-192.png", "pwa/icon-512.png",
  "assets/world/starter-room-background.webp",
  "assets/characters/player-bases/player-base-male-average-short-v01.png",
  "assets/characters/player-bases/player-base-female-average-bun-v01.png",
  "assets/zta-hub/room.webp", "_next/static/chunks/app.js",
  "assets/home/rooms/progression-shells/housing-shared-room.svg",
  "assets/characters/npc-portraits/npc-creative-partner-female-v01.png",
  "assets/characters/npc-portraits/npc-creator-musician-male-v01.png",
  "assets/characters/npc-cast/npc-teacher-miriam.svg",
  "assets/characters/npc-cast/npc-musician-zara.svg",
  "assets/characters/npc-cast/npc-rival-ife.svg",
  "assets/environments/locations/environment-city-center.svg",
  "assets/environments/city/environment-residential-street-v01.webp",
  "assets/environments/interiors/environment-interior-cafe-v01.svg",
  "assets/environments/venues/environment-public-library-v01.webp",
  "assets/environments/venues/environment-music-studio-v01.webp",
  "assets/environments/locations/environment-market-district.svg",
  "assets/home/furniture/beds/furniture-bed-improved-v01.png",
  "assets/home/furniture/desks/furniture-desk-study-v01.png",
  "assets/home/furniture/sofas/furniture-sofa-improved-v01.png",
];
function fixture() {
  const root = mkdtempSync(join(tmpdir(), "zta-pwa-test-"));
  for (const file of [...required, "private-user.json"]) {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), file);
  }
  return root;
}
function build(root: string) {
  execFileSync(process.execPath, ["scripts/generate-offline-worker.mjs", root]);
  return readFileSync(join(root, "sw.js"), "utf8");
}
describe("offline build cache", () => {
  it("includes required assets but excludes arbitrary files, and updates with content", () => {
    const root = fixture();
    try {
      const first = build(root);
      expect(first).toContain("/_next/static/chunks/app.js");
      expect(first).toContain("housing-shared-room.svg");
      expect(first).toContain("npc-teacher-miriam.svg");
      expect(first).toContain("environment-residential-street-v01.webp");
      expect(first).not.toContain("private-user.json");
      writeFileSync(join(root, "_next/static/chunks/app.js"), "changed");
      expect(build(root)).not.toBe(first);
    } finally { rmSync(root, { recursive: true, force: true }); }
  });
  it("handles offline home navigation and does not intercept arbitrary API traffic", async () => {
    const root = fixture();
    try {
      const listeners: Record<string, (event: Record<string, unknown>) => void> = {};
      const shell = { response: "cached html" };
      const cache = { match: async () => shell, addAll: async () => undefined };
      runInNewContext(build(root), {
        self: { location: { origin: "https://zta.test" }, addEventListener: (name: string, handler: typeof listeners[string]) => { listeners[name] = handler; } },
        URL, fetch: async () => { throw new Error("offline"); }, caches: { open: async () => cache },
      });
      let response: Promise<unknown> | null = null;
      listeners.fetch({ request: { url: "https://zta.test/", method: "GET", mode: "navigate" }, respondWith: (v: Promise<unknown>) => { response = v; } });
      expect(await response).toEqual(shell);
      response = null;
      listeners.fetch({ request: { url: "https://zta.test/api/private", method: "GET", mode: "cors" }, respondWith: (v: Promise<unknown>) => { response = v; } });
      expect(response).toBeNull();
      listeners.fetch({ request: { url: "https://elsewhere.test/", method: "GET", mode: "navigate" }, respondWith: (v: Promise<unknown>) => { response = v; } });
      expect(response).toBeNull();
    } finally { rmSync(root, { recursive: true, force: true }); }
  });
});
