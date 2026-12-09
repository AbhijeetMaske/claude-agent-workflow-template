/**
 * Shared helpers for the project hooks (see .claude/settings.json).
 * Project settings come from .claude/project.config.json. The project root is
 * found from CLAUDE_PROJECT_DIR, else the event's cwd, walking up until a
 * .claude/project.config.json is found. No config found = hooks do nothing.
 *
 * "Areas" are the code folders the README guard watches. With no areas listed,
 * the whole project root is one area. An area may be its own git repo, or a
 * folder inside the root repo.
 */
const { execFileSync } = require("node:child_process");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const DEFAULT_IGNORED =
  "(^|/)(node_modules|dist|build|coverage|\\.next|\\.venv|venv|__pycache__|target|\\.claude|uploads|backups)/|" +
  "(^|/)(package-lock\\.json|yarn\\.lock|pnpm-lock\\.yaml)$";

function readStdin() {
  return new Promise((resolve) => {
    let input = "";
    process.stdin.on("data", (c) => (input += c));
    process.stdin.on("end", () => {
      try {
        resolve(input ? JSON.parse(input) : {});
      } catch {
        resolve({});
      }
    });
  });
}

/** Walk up from the session folder to the folder holding .claude/project.config.json. */
function findRoot(event) {
  const start = path.resolve(process.env.CLAUDE_PROJECT_DIR || (event && event.cwd) || process.cwd());
  let dir = start;
  for (;;) {
    if (fs.existsSync(path.join(dir, ".claude", "project.config.json"))) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}

/** { root, name, areas:[{name,dir,readme}], ignored:RegExp, readmeGuard, reminder } or null. */
function loadConfig(event) {
  const root = findRoot(event);
  if (!root) return null;
  let raw = {};
  try {
    raw = JSON.parse(fs.readFileSync(path.join(root, ".claude", "project.config.json"), "utf8"));
  } catch {
    // A broken config falls back to defaults rather than failing the session.
  }
  const areas =
    Array.isArray(raw.areas) && raw.areas.length
      ? raw.areas
      : [{ name: path.basename(root), dir: "." }];
  let ignored;
  try {
    ignored = new RegExp(raw.ignoredPaths || DEFAULT_IGNORED);
  } catch {
    ignored = new RegExp(DEFAULT_IGNORED);
  }
  return {
    root,
    name: raw.projectName || path.basename(root),
    areas: areas.map((a) => ({ name: a.name || a.dir, dir: a.dir || ".", readme: a.readme || "README.md" })),
    ignored,
    readmeGuard: raw.readmeGuard !== false,
    reminder: typeof raw.reminder === "string" ? raw.reminder : null,
    memoryFile: raw.memoryFile || "memory/MEMORY.md",
    memoryLines: Number(raw.memoryLines) > 0 ? Number(raw.memoryLines) : 100,
    migrationDirs: Array.isArray(raw.migrationDirs) ? raw.migrationDirs : [],
    protectedPaths: Array.isArray(raw.protectedPaths) ? raw.protectedPaths : [],
    blockCommands: Array.isArray(raw.blockCommands) ? raw.blockCommands : [],
    postEdit: Array.isArray(raw.postEdit) ? raw.postEdit : [],
  };
}

function hashFile(file) {
  try {
    return crypto.createHash("sha1").update(fs.readFileSync(file)).digest("hex");
  } catch {
    return "missing";
  }
}

/**
 * Uncommitted files inside one area: { "path/relative/to/area": "<content hash>" }.
 * Null if the area is missing or not in a git repo.
 */
function dirtyFiles(areaDir) {
  let real, top, out;
  try {
    real = fs.realpathSync(areaDir);
    top = fs
      .realpathSync(
        execFileSync("git", ["rev-parse", "--show-toplevel"], { cwd: real, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(),
      );
    out = execFileSync("git", ["status", "--porcelain", "-z", "--untracked-files=all", "--", "."], {
      cwd: real,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    return null;
  }
  const files = {};
  const parts = out.split("\0").filter(Boolean);
  for (let i = 0; i < parts.length; i++) {
    const status = parts[i].slice(0, 2);
    const rel = parts[i].slice(3);
    if (/[RC]/.test(status)) i++; // renames/copies carry the old path as the next entry
    const abs = path.join(top, rel);
    files[path.relative(real, abs).split(path.sep).join("/")] = hashFile(abs);
  }
  return files;
}

function snapshotPath(sessionId) {
  const dir = path.join(os.tmpdir(), "claude-project-hooks");
  fs.mkdirSync(dir, { recursive: true });
  return path.join(dir, `${String(sessionId || "unknown").replace(/[^\w-]/g, "_")}.json`);
}

/** True if child is parent or inside it (D:/Other is not inside D:/Proj). */
function isInside(child, parent) {
  const rel = path.relative(path.resolve(parent), path.resolve(child));
  return rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel));
}

module.exports = { readStdin, loadConfig, dirtyFiles, snapshotPath, isInside };
