#!/usr/bin/env node
/**
 * Headless runner for the agent team (needs the `claude` CLI on PATH).
 *
 *   node run.js route "<request>"          route only (read-only): which lane, which agents
 *   node run.js plan  "<request>"          route + think + plan, read-only; saves .claude/runs/<time>-<slug>.plan.md
 *   node run.js build .claude/runs/<f>.md  run the plan YOU approved: execute → test → review → docs-update
 *
 * Passing a plan file to "build" IS your approval of that exact plan, and nothing outside it.
 * "plan" and "route" run in plan mode, so they cannot change files.
 * Allowed tools for "build" come from "runAllowedTools" in .claude/project.config.json
 * (add your test and lint commands there, e.g. "Bash(npm test:*)").
 *
 * The prompt goes in on stdin, so quotes and long text are safe on every OS.
 */
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = __dirname;
const [mode, ...rest] = process.argv.slice(2);
const arg = rest.join(" ").trim();
const usage = () => {
  console.error('Usage:\n  node run.js route "<request>"\n  node run.js plan "<request>"\n  node run.js build <plan-file>');
  process.exit(1);
};
if (!["route", "plan", "build"].includes(mode) || !arg) usage();

let cfg = {};
try {
  cfg = JSON.parse(fs.readFileSync(path.join(root, ".claude", "project.config.json"), "utf8"));
} catch {
  // Fall back to defaults.
}

function claude(prompt, permissionMode, allowed) {
  const args = ["-p", "--permission-mode", permissionMode];
  if (allowed && allowed.length) args.push("--allowedTools", ...allowed);
  const r = spawnSync("claude", args, {
    cwd: root,
    input: prompt,
    encoding: "utf8",
    stdio: ["pipe", "pipe", "inherit"],
    shell: process.platform === "win32", // claude is a .cmd shim on Windows
    maxBuffer: 64 * 1024 * 1024,
  });
  if (r.error) {
    console.error(`Could not run the claude CLI: ${r.error.message}`);
    process.exit(1);
  }
  if (r.status !== 0) process.exit(r.status || 1);
  return r.stdout;
}

if (mode === "route") {
  process.stdout.write(claude(`Use the router agent on this request and return its routing decision only:\n\n${arg}`, "plan"));
} else if (mode === "plan") {
  const out = claude(
    "Follow .claude/rulebook/MASTER_RULEBOOK.md. Use the router agent on the request below. " +
      "If the lane is engineering, run the think agent and then the plan agent and return the plan in the short form of step 3 (user approval). " +
      "If the lane is a playbook, follow it up to its first approval point. Change no files and do not start execution.\n\nRequest:\n" +
      arg,
    "plan",
  );
  const dir = path.join(root, ".claude", "runs");
  fs.mkdirSync(dir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const slug = arg.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "request";
  const file = path.join(dir, `${stamp}-${slug}.plan.md`);
  fs.writeFileSync(file, out);
  process.stdout.write(out);
  console.error(`\nPlan saved: ${path.relative(root, file)}\nReview it, then run:  node run.js build ${path.relative(root, file)}`);
} else {
  const file = path.resolve(root, arg);
  if (!fs.existsSync(file)) {
    console.error(`Plan file not found: ${file}`);
    process.exit(1);
  }
  const plan = fs.readFileSync(file, "utf8");
  const out = claude(
    "The user has APPROVED the plan below, and only this plan. Follow .claude/rulebook/MASTER_RULEBOOK.md. " +
      "Run the execute agent, then the test agent, then the reviewer agent, then the docs-update agent, passing each report to the next. " +
      "If execute finds the plan wrong, or the reviewer requests changes you cannot make inside the plan, stop and report. " +
      "Anything outside the plan (new file, package, migration, setting) needs a new yes: stop and report it. " +
      "End with the completion report.\n\nApproved plan:\n" +
      plan,
    "acceptEdits",
    Array.isArray(cfg.runAllowedTools) ? cfg.runAllowedTools : [],
  );
  process.stdout.write(out);
}
