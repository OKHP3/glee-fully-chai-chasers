#!/usr/bin/env node
/**
 * Adds the design deck and the build story to the GitHub Pages site.
 *
 * The game's own Vite build writes dist/. This script then builds the two
 * showcase apps under artifacts/ and copies each into its own folder there:
 *
 *   dist/chai-chasers-slides/   design deck
 *   dist/chai-chasers-video/    build story, with the downloadable MP4
 *
 * GitHub Pages has no rewrite rules, so an address the deck's router owns
 * (/slide1, /allslides) would be a 404. The script writes one HTML copy per
 * deck address, which Pages serves without the .html ending. The deck needs
 * this even for its front page, which shows /slide1 inside a frame.
 *
 * Run through:  pnpm run build:pages   (game first, then this script)
 *
 * BASE_PATH is the site's root and must match the game build. It defaults to
 * the GitHub Pages project path, as in vite.config.ts.
 */

import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  cpSync,
  existsSync,
  readFileSync,
  readdirSync,
  rmSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const SITE_BASE = process.env.BASE_PATH ?? "/glee-fully-chai-chasers/";
const APPS = ["chai-chasers-slides", "chai-chasers-video"];

function fail(message) {
  console.error(`build-showcase: ${message}`);
  process.exit(1);
}

/** Every same-site address the HTML and CSS of one app load must be a file. */
function findMissingFiles(appDir) {
  const missing = new Set();
  const texts = readdirSync(appDir, { recursive: true })
    .map(String)
    .filter((name) => /\.(html|css)$/.test(name));
  for (const name of texts) {
    const text = readFileSync(join(appDir, name), "utf8");
    for (const [, attr, css] of text.matchAll(
      /(?:src|href)="(\/[^"]*)"|url\(["']?(\/[^"')]+)/g,
    )) {
      const url = attr ?? css;
      const file = url.startsWith(SITE_BASE)
        ? join(DIST, url.slice(SITE_BASE.length))
        : null;
      if (!file || !existsSync(file)) missing.add(`${name} → ${url}`);
    }
  }
  return [...missing];
}

if (!SITE_BASE.startsWith("/") || !SITE_BASE.endsWith("/")) {
  fail(`BASE_PATH must start and end with "/", got "${SITE_BASE}".`);
}
if (!existsSync(join(DIST, "index.html"))) {
  fail("dist/index.html not found. Build the game first (pnpm run build).");
}

for (const app of APPS) {
  const build = spawnSync("pnpm", ["--filter", `@workspace/${app}`, "run", "build"], {
    cwd: ROOT,
    stdio: "inherit",
    shell: process.platform === "win32",
    env: {
      ...process.env,
      NODE_ENV: "production",
      BASE_PATH: `${SITE_BASE}${app}/`,
      // The apps' Vite configs require a port even when they only build.
      PORT: "5000",
    },
  });
  if (build.status !== 0) fail(`${app} did not build.`);

  const target = join(DIST, app);
  rmSync(target, { recursive: true, force: true });
  cpSync(join(ROOT, "artifacts", app, "dist/public"), target, { recursive: true });
}

const deckDir = join(DIST, "chai-chasers-slides");
const slides = JSON.parse(
  readFileSync(
    join(ROOT, "artifacts/chai-chasers-slides/src/data/slides-manifest.json"),
    "utf8",
  ),
);
const deckPages = [...slides.map((slide) => `slide${slide.position}`), "allslides"];
for (const page of deckPages) {
  copyFileSync(join(deckDir, "index.html"), join(deckDir, `${page}.html`));
}

const missing = APPS.flatMap((app) => findMissingFiles(join(DIST, app)));
if (missing.length > 0) {
  fail(`these addresses have no file in dist/:\n  ${missing.join("\n  ")}`);
}

console.log(
  `build-showcase: deck (${slides.length} slides) and build story added under ${SITE_BASE} ✓`,
);
