import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { GAME_CONFIG } from "../src/config.js";
import { LEVELS, LEVEL_LESSONS, generateScienceQuestion } from "../src/data/science-levels.js";
import { generateLevelMaze, findPath } from "../src/maze-gen.js";
import { createProfile, loadState, setResumeScene, addHallOfFameEntry, STORAGE_KEY } from "../src/storage.js";

function makeMemStorage() {
  const map = new Map();
  return { getItem: (k) => (map.has(k) ? map.get(k) : null), setItem: (k, v) => map.set(k, String(v)), removeItem: (k) => map.delete(k) };
}

test("same-origin isolation guard: unique storageKey, cachePrefix, and manifest id", () => {
  assert.equal(GAME_CONFIG.storageKey, "lke_game_state_v1");
  assert.equal(STORAGE_KEY, "lke_game_state_v1");
  assert.equal(GAME_CONFIG.cachePrefix, "lke-pwa-");
  assert.equal(GAME_CONFIG.defaultFriendlyPace, true);
  const manifest = JSON.parse(fs.readFileSync(path.resolve("manifest.webmanifest"), "utf8"));
  assert.equal(manifest.id, "/lab-kitchen-escape/");
  const sw = fs.readFileSync(path.resolve("sw.js"), "utf8");
  assert.ok(sw.includes('const CACHE_PREFIX = "lke-pwa-"'));
});

test("all 7 Science worlds have valid mazes, sprites, 10+ quips, and questions", () => {
  assert.equal(LEVELS.length, 7);
  for (const lvl of LEVELS) {
    const maze = generateLevelMaze(lvl, 8080);
    const p = findPath(maze.grid, maze.w, maze.h, maze.start.x, maze.start.y, maze.exit.x, maze.exit.y);
    assert.ok(p && p.length > 0, `Exit unreachable in ${lvl.id}`);
    for (const m of [...lvl.monsters, lvl.boss]) {
      assert.ok(m.quips.length >= 10);
      assert.ok(m.defeatQuips.length >= 4);
      assert.ok(fs.existsSync(path.resolve(m.sprite)), `Missing sprite ${m.sprite}`);
    }
    for (let i = 0; i < 6; i++) {
      const q = generateScienceQuestion(lvl.id);
      assert.ok(q.prompt && q.answer && q.fact);
      assert.ok(q.choices.includes(q.answer));
      assert.equal(new Set(q.choices).size, q.choices.length);
    }
  }
});

test("profile & Hall of Fame storage", () => {
  const mem = makeMemStorage();
  const { profile } = createProfile("June", "june", mem, 9090);
  setResumeScene({ screen: "maze", profileId: profile.id, levelId: "kitchen" }, mem);
  assert.equal(loadState(mem).resumeScene.screen, "maze");
  addHallOfFameEntry({ name: "June", heroId: "june", stars: 24, levelReached: 7, levelName: "Mad Kitchen Castle", outcome: "victory" }, mem);
  assert.equal(loadState(mem).hallOfFame[0].stars, 24);
});

test("every Science world has 3-5 read-aloud pre-level lesson slides", () => {
  for (const lvl of LEVELS) {
    const slides = LEVEL_LESSONS[lvl.id];
    assert.ok(Array.isArray(slides), `Missing lesson slides for ${lvl.id}`);
    assert.ok(slides.length >= 3 && slides.length <= 5, `${lvl.id} should have 3-5 slides, got ${slides.length}`);
    for (const s of slides) {
      assert.ok(s.icon && s.title && Array.isArray(s.bullets) && s.bullets.length >= 2 && s.spoken, `Invalid slide in ${lvl.id}`);
    }
  }
});
