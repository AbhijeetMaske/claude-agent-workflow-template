#!/usr/bin/env node
/**
 * PostToolUse hook (Edit, Write, MultiEdit): runs the "postEdit" commands from
 * .claude/project.config.json for the file just changed, e.g. a formatter or a
 * quick lint. If a command fails, its output goes to Claude (exit code 2) so
 * it fixes the problem right away. With no postEdit rules this does nothing.
 *
 *   "postEdit": [ { "match": "\\.(ts|tsx)$", "run": "npx prettier --write {file}", "timeoutSec": 20 } ]
 *
 * "match" is a regex on the project-relative path; {file} is the quoted full path.
 */
const path = require("node:path");
const { execSync } = require("node:child_process");
const { loadConfig, readStdin } = require("./lib");

readStdin().then((event) => {
  try {
    const cfg = loadConfig(event);
    const file = event.tool_input && event.tool_input.file_path;
    if (!cfg || !file || !cfg.postEdit.length) return;
    const abs = path.resolve(cfg.root, file);
    const rel = path.relative(cfg.root, abs).split(path.sep).join("/");

    const failures = [];
    for (const rule of cfg.postEdit) {
      let hit = false;
      try {
        hit = new RegExp(rule.match).test(rel);
      } catch {
        continue;
      }
      if (!hit || !rule.run) continue;
      const cmd = String(rule.run).replace(/\{file\}/g, JSON.stringify(abs));
      try {
        execSync(cmd, { cwd: cfg.root, timeout: (rule.timeoutSec || 20) * 1000, stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" });
      } catch (e) {
        const out = `${e.stdout || ""}${e.stderr || ""}`.trim().split("\n").slice(-15).join("\n");
        failures.push(`\`${rule.run}\` failed for ${rel}:\n${out}`);
      }
    }
    if (failures.length) {
      process.stderr.write(failures.join("\n\n") + "\n");
      process.exit(2);
    }
  } catch {
    // Never fail the session.
  }
});
