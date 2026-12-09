#!/usr/bin/env node
/**
 * Stop hook: before Claude finishes, if code changed in an area during this
 * session and that area's README did not, ask Claude to run docs-update
 * (master rulebook, Step 6). "During this session" = differs from the
 * snapshot session-snapshot.js took at session start.
 *
 * Asks once per stop (stop_hook_active), so it can never loop. Any error, a
 * missing snapshot or a non-git folder lets the stop go ahead.
 * Turn off with "readmeGuard": false in .claude/project.config.json.
 */
const fs = require("node:fs");
const path = require("node:path");
const { loadConfig, readStdin, dirtyFiles, snapshotPath } = require("./lib");

readStdin().then((event) => {
  try {
    if (event.stop_hook_active) return;
    const cfg = loadConfig(event);
    if (!cfg || !cfg.readmeGuard) return;
    const file = snapshotPath(event.session_id);
    if (!fs.existsSync(file)) return;
    const before = JSON.parse(fs.readFileSync(file, "utf8"));

    const isCode = (rel) => !cfg.ignored.test(rel) && !/\.md$/i.test(rel) && !/^docs\//.test(rel);

    const problems = [];
    for (const area of cfg.areas) {
      const now = dirtyFiles(path.join(cfg.root, area.dir));
      if (!now) continue;
      const base = before[area.name] || {};
      const changed = Object.keys(now).filter((rel) => base[rel] !== now[rel]);
      const code = changed.filter(isCode);
      if (!code.length || changed.includes(area.readme)) continue;
      const list = code.slice(0, 5).join(", ") + (code.length > 5 ? `, and ${code.length - 5} more` : "");
      problems.push(`${area.name} (${area.dir}): ${list}`);
    }
    if (!problems.length) return;

    process.stdout.write(
      JSON.stringify({
        decision: "block",
        reason:
          `Code changed this session but the area README did not: ${problems.join("; ")}. ` +
          "Run docs-update (.claude/rulebook/steps/6-docs-update.md) so each README and its Change log match the code. " +
          "If this change truly needs no README update, say why in one line and finish.",
      }),
    );
  } catch {
    // Never block on an error.
  }
});
