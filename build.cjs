"use strict";

const { copyFileSync, mkdirSync } = require("node:fs");
const { join } = require("node:path");

const output = join(__dirname, "dist");
const files = ["index.html", "styles.css", "puzzles.js", "topics.js", "topic-puzzle.js", "rules.js", "game.js"];

mkdirSync(output, { recursive: true });
for (const file of files) {
  copyFileSync(join(__dirname, file), join(output, file));
}

console.log(`Copied ${files.length} game files to dist.`);
