#!/usr/bin/env node
/**
 * Install the starter kit into a project.
 *   node install.js <project-dir> [--force]
 * - Copies template/ into the project. Existing files are kept unless --force.
 * - .claude/settings.json is MERGED (hooks and deny rules added, nothing removed).
 * - Adds .claude/runs/ and .claude/settings.local.json to .gitignore.
 * - Never overwrites .claude/CLAUDE.md, memory/MEMORY.md, project.config.json or area rulebooks without --force.
 */
const fs = require("node:fs");
const path = require("node:path");

const args = process.argv.slice(2);
const force = args.includes("--force");
const target = args.find((a) => !a.startsWith("--"));
if (!target) {
  console.error("Usage: node install.js <project-dir> [--force]");
  process.exit(1);
}
const dest = path.resolve(target);
if (!fs.existsSync(dest) || !fs.statSync(dest).isDirectory()) {
  console.error(`Not a folder: ${dest}`);
  process.exit(1);
}
const src = path.join(__dirname, "template");
const done = { added: [], kept: [], merged: [] };

function mergeSettings(from, to) {
  const incoming = JSON.parse(fs.readFileSync(from, "utf8"));
  const current = JSON.parse(fs.readFileSync(to, "utf8"));
  current.hooks = current.hooks || {};
  for (const [event, groups] of Object.entries(incoming.hooks || {})) {
    current.hooks[event] = current.hooks[event] || [];
    const have = new Set(JSON.stringify(current.hooks[event]).match(/hooks\/[\w-]+\.js/g) || []);
    for (const g of groups) {
      const key = (JSON.stringify(g).match(/hooks\/[\w-]+\.js/) || [])[0];
      if (!key || !have.has(key)) current.hooks[event].push(g);
    }
  }
  const deny = new Set((current.permissions && current.permissions.deny) || []);
  for (const d of (incoming.permissions && incoming.permissions.deny) || []) deny.add(d);
  current.permissions = { ...(current.permissions || {}), deny: [...deny] };
  const next = JSON.stringify(current, null, 2) + "\n";
  if (JSON.stringify(JSON.parse(fs.readFileSync(to, "utf8"))) === JSON.stringify(current)) return false;
  if (!fs.existsSync(to + ".bak")) fs.copyFileSync(to, to + ".bak"); // keep the very first original
  fs.writeFileSync(to, next);
  return true;
}

function walk(dir, rel = "") {
  for (const name of fs.readdirSync(dir)) {
    const from = path.join(dir, name);
    const r = path.join(rel, name);
    const to = path.join(dest, r);
    if (fs.statSync(from).isDirectory()) {
      fs.mkdirSync(to, { recursive: true });
      walk(from, r);
    } else if (r.replace(/\\/g, "/") === ".claude/settings.json" && fs.existsSync(to) && !force) {
      if (mergeSettings(from, to)) done.merged.push(r);
    } else if (fs.existsSync(to) && !force) {
      done.kept.push(r);
    } else {
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(from, to);
      done.added.push(r);
    }
  }
}
walk(src);

// Keep run plans and personal settings out of git.
const gi = path.join(dest, ".gitignore");
const wanted = [".claude/runs/", ".claude/settings.local.json"];
const have = fs.existsSync(gi) ? fs.readFileSync(gi, "utf8") : "";
const missing = wanted.filter((w) => !have.split(/\r?\n/).includes(w));
if (missing.length) {
  fs.writeFileSync(gi, have + (have && !have.endsWith("\n") ? "\n" : "") + missing.join("\n") + "\n");
  done.merged.push(".gitignore");
}

console.log(`Installed into ${dest}`);
console.log(`  added:  ${done.added.length}`);
if (done.merged.length) console.log(`  merged: ${done.merged.join(", ")}${done.merged.some((f) => f.endsWith("settings.json")) ? " (settings.json.bak keeps your original)" : ""}`);
if (done.kept.length) console.log(`  kept (already there, use --force to replace): ${done.kept.join(", ")}`);
console.log("\nNext: open the project in Claude Code and run /setup-project");
