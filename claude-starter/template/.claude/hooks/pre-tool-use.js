#!/usr/bin/env node
/**
 * PreToolUse hook (Bash, Edit, Write, MultiEdit): turns the master rulebook's
 * safety defaults into hard blocks. Blocking = exit code 2 with a reason on
 * stderr, which Claude sees. Any error lets the tool call go ahead.
 *
 * Blocks: force push, reset --hard, branch -D, git clean -f, recursive delete of
 * a root/home/whole folder, DROP DATABASE/SCHEMA, TRUNCATE TABLE, reading .env
 * files from the shell, writing .env files, editing a COMMITTED migration
 * (config "migrationDirs"), editing "protectedPaths", and any extra
 * "blockCommands" regex from .claude/project.config.json.
 */
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { loadConfig, readStdin, isInside } = require("./lib");

const BASH_RULES = [
  [/\bgit\s+push\b[^\n;&|]*(\s--force(?!-with-lease)\b|\s-f\b)/, "force push"],
  [/\bgit\s+reset\s+--hard\b/, "git reset --hard"],
  [/\bgit\s+clean\s+-[a-z]*f/i, "git clean -f"],
  [/\bgit\s+branch\s+-D\b/, "force-deleting a branch"],
  [/\brm\s+-[a-zA-Z]*[rR][a-zA-Z]*\s+(?:\/|~|\$HOME|\.\.?|\*)(?:\s|$)/, "recursive delete of a root, home or whole folder"],
  [/\b(?:DROP\s+(?:DATABASE|SCHEMA)|TRUNCATE\s+TABLE)\b/i, "destructive SQL"],
  [
    /\b(?:cat|type|less|more|head|tail|grep|rg|bat|source)\b[^|;&\n]*\.env(?!\.(?:example|sample|template))(?:\.[\w-]+)?(?=\s|$|["'])/i,
    "reading a .env secrets file",
  ],
];

function block(reason) {
  process.stderr.write(
    `Blocked by the project guard: ${reason}. ` +
      "Ask the user to do this themselves or to approve changing the rule in .claude/hooks/pre-tool-use.js or project.config.json.\n",
  );
  process.exit(2);
}

readStdin().then((event) => {
  try {
    const cfg = loadConfig(event);
    if (!cfg) return;
    const input = event.tool_input || {};

    if (event.tool_name === "Bash") {
      const cmd = String(input.command || "");
      for (const [re, why] of BASH_RULES) if (re.test(cmd)) block(why);
      for (const src of cfg.blockCommands) {
        try {
          if (new RegExp(src).test(cmd)) block(`command matches project rule /${src}/`);
        } catch {
          // Ignore an invalid pattern.
        }
      }
      return;
    }

    if (!input.file_path) return;
    const abs = path.resolve(cfg.root, input.file_path);
    const rel = path.relative(cfg.root, abs).split(path.sep).join("/");
    const base = path.basename(abs);

    if (/^\.env(\.[\w-]+)?$/.test(base) && !/\.(example|sample|template)$/.test(base)) block(`writing the secrets file ${rel}`);

    for (const src of cfg.protectedPaths) {
      try {
        if (new RegExp(src).test(rel)) block(`${rel} is a protected path (/${src}/)`);
      } catch {
        // Ignore an invalid pattern.
      }
    }

    for (const dir of cfg.migrationDirs) {
      if (!isInside(abs, path.join(cfg.root, dir))) continue;
      try {
        execFileSync("git", ["ls-files", "--error-unmatch", abs], { cwd: path.dirname(abs), stdio: "ignore" });
        block(`${rel} is a committed migration and must not be edited; add a new numbered migration instead`);
      } catch (e) {
        if (e && e.status === 2) throw e;
        // Not tracked by git = a new migration; editing it is fine.
      }
    }
  } catch {
    // Never block on an error.
  }
});
