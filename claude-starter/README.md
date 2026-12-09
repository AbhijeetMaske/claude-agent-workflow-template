# Claude Agent Workflow Template

A reusable Claude Code project template for adding structured, evidence-based engineering workflows to an existing repository. It provides an approval gate, specialized agents, hooks, skills, playbooks, project memory, and a cross-platform headless runner.

The template does not assume a specific application stack. Project details are filled into `.claude/project.config.json`, `.claude/CLAUDE.md`, and area-specific rulebooks during setup.

## Features

- Six-step engineering workflow with explicit user approval before execution
- Router, researcher, thinking, planning, execution, testing, review, and documentation agents
- Session, tool-use, and README guards implemented as Node.js hooks
- Research, writing, and design skills
- Content, product, and growth playbooks
- Verified project memory shared across sessions
- Headless `route`, `plan`, and `build` commands
- Safe installer that preserves existing project files

## Requirements

- Node.js 18 or newer
- Claude Code with the `claude` CLI available on `PATH`
- An existing project directory to which the template can be installed

The template and its hooks use only built-in Node.js modules; no npm packages are required.

## Install

From this repository:

```bash
node claude-starter/install.js <path-to-project>
```

For example:

```bash
node claude-starter/install.js ../my-project
```

The installer copies `claude-starter/template/` into the target project. Existing files are kept by default, while `.claude/settings.json` and `.gitignore` are merged. Re-running the installer is safe.

Use `--force` only when you intentionally want to replace template-owned files:

```bash
node claude-starter/install.js <path-to-project> --force
```

Then open the target project in Claude Code and run:

```text
/setup-project
```

The setup command inspects the repository and fills in its project name, areas, rulebooks, test commands, run permissions, and launch configuration where those values can be detected.

## Claude Code Workflow

For a normal engineering request, the workflow runs in this order:

1. **Think** - verify the request and trace the relevant code
2. **Plan** - produce the smallest complete implementation plan
3. **Approval** - the user approves the plan before any file changes
4. **Execute** - implement only the approved plan
5. **Test** - run real, focused validation
6. **Review** - independently review the diff, tests, and safety
7. **Docs** - update documentation and lasting project memory

Quick answers, research requests, and playbook requests use shorter routing lanes. Every lane with file changes retains the approval gate.

Start an interactive workflow with:

```text
/workflow <request>
```

## Headless Runner

The target project includes `run.js` and `run.sh`. Use `route` to classify a request, `plan` to create an approval document without changing files, and `build` to execute an approved plan.

```bash
node run.js route "add CSV export to reports"
node run.js plan "add CSV export to reports"
node run.js build .claude/runs/<approved-plan>.md
```

On bash-compatible shells:

```bash
./run.sh route "add CSV export to reports"
./run.sh plan "add CSV export to reports"
./run.sh build .claude/runs/<approved-plan>.md
```

Passing a plan file to `build` is approval for that exact plan. Anything outside the approved plan requires a new approval.

The runner loads test and build permissions from `runAllowedTools` in `.claude/project.config.json`. It uses plan mode for `route` and `plan`, and edit mode for `build`.

## Project Configuration

The installer creates `.claude/project.config.json` with project-specific areas and safeguards:

```json
{
  "projectName": "Acme",
  "areas": [
    { "name": "api", "dir": "backend" },
    { "name": "web", "dir": "frontend" }
  ],
  "readmeGuard": true,
  "memoryFile": "memory/MEMORY.md",
  "migrationDirs": ["backend/scripts/migrations"],
  "protectedPaths": ["^backend/src/ledger/"],
  "blockCommands": [],
  "postEdit": [
    { "match": "\\.(ts|tsx)$", "run": "npx prettier --write {file}" }
  ],
  "runAllowedTools": ["Read", "Edit", "Write", "Grep", "Glob", "Bash(npm test:*)"]
}
```

- `areas: []` defines the whole project as one area.
- `migrationDirs` protect committed migration files from editing.
- `protectedPaths` and `blockCommands` are regular-expression-based safeguards.
- `postEdit` runs a verified formatter or quick check after an edit.
- `runAllowedTools` controls the commands and tools available during headless builds.

## Repository Layout

| Path | Purpose |
|---|---|
| `claude-starter/install.js` | Installs the template into an existing project |
| `claude-starter/template/` | Files copied into a target project |
| `.claude/CLAUDE.md` | Project entry point and local project instructions |
| `.claude/README.md` | Installed architecture map and usage reference |
| `.claude/rulebook/` | Shared master rules, workflow steps, and area rulebooks |
| `.claude/agents/` | Specialized workflow agents |
| `.claude/skills/` | Reusable research, writing, and design methods |
| `.claude/hooks/` | Session, tool-use, and documentation guards |
| `.claude/commands/` | `/workflow` and `/setup-project` commands |
| `.claude/project.config.json` | Project areas, guards, memory, and runner permissions |
| `playbooks/` | Content, product, and growth workflows |
| `memory/MEMORY.md` | Verified, lasting project facts |
| `run.js`, `run.sh` | Cross-platform headless runner |

See [`template/.claude/README.md`](claude-starter/template/.claude/README.md) for the complete installed architecture.

## Safety and Limits

- Hooks are reminders and guard rails; they are not a security boundary.
- The approval gate prevents execution before a plan is explicitly approved.
- Destructive commands, `.env` reads, committed migrations, and protected paths are blocked by the pre-tool-use hook.
- `memory/MEMORY.md` should contain verified facts, not secrets or personal data.
- The template does not include application code or a package dependency set.
