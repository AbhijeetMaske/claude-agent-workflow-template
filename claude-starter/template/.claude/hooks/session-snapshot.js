#!/usr/bin/env node
/**
 * SessionStart hook: record which files are already uncommitted in each area,
 * with a hash of their contents, so readme-guard.js only counts changes made
 * during this session. Also prints the project memory file (memory/MEMORY.md)
 * so it is added to Claude's context. Never fails the session.
 */
const fs = require("node:fs");
const path = require("node:path");
const { loadConfig, readStdin, dirtyFiles, snapshotPath } = require("./lib");

readStdin().then((event) => {
  try {
    const cfg = loadConfig(event);
    if (!cfg) return;
    const snapshot = {};
    for (const area of cfg.areas) {
      const files = dirtyFiles(path.join(cfg.root, area.dir));
      if (files) snapshot[area.name] = files;
    }
    const file = snapshotPath(event.session_id);
    // Keep the first snapshot of a session (resume/clear/compact must not reset it).
    if (!fs.existsSync(file)) fs.writeFileSync(file, JSON.stringify(snapshot));

    // Project memory: plain stdout from SessionStart is added as context.
    const mem = path.join(cfg.root, cfg.memoryFile);
    if (fs.existsSync(mem)) {
      const lines = fs.readFileSync(mem, "utf8").split("\n");
      const shown =
        lines.length > cfg.memoryLines
          ? [...lines.slice(0, 15), "… (older entries omitted; read the file for all)", ...lines.slice(-(cfg.memoryLines - 15))]
          : lines;
      process.stdout.write(`Project memory (${cfg.memoryFile}):\n${shown.join("\n")}\n`);
    }
  } catch {
    // Never block or fail the session.
  }
});
