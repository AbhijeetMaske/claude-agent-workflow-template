# Agent team: how this project is wired

```
<project>/
├── .claude/
│   ├── CLAUDE.md              project entry file (fill in)
│   ├── README.md              this map
│   ├── settings.json          registers the hooks, denies .env reads
│   ├── project.config.json    areas, guards, memory file, run permissions
│   ├── hooks/                 session-snapshot · rulebook-reminder · pre-tool-use · post-tool-use · readme-guard
│   ├── agents/                router · researcher · think · plan · execute · test · reviewer · docs-update
│   ├── skills/                research · writing · design
│   ├── commands/              /workflow · /setup-project
│   ├── rules/                 loads the master rulebook into every session
│   └── rulebook/              MASTER_RULEBOOK.md · steps/ · areas/
├── playbooks/                 content · product · growth
├── memory/MEMORY.md           verified, lasting project facts
├── run.js / run.sh            headless runner (route · plan · build)
└── README.md                  your own project README (untouched)
```

## How a request flows

`router` picks the lane → the lane runs → **you approve before any file changes** → work is done and checked → `docs-update` records it.

| Lane | Sequence |
|---|---|
| quick answer | answer directly |
| engineering | think → plan → **approval** → execute → test → reviewer → docs-update |
| research | researcher → report |
| playbook | the stages in `playbooks/<name>.md` (each has its own approval points) |

## Roles

| Role | Agent | Notes |
|---|---|---|
| router | `router` | Classifies and returns a sequence. Read-only, runs on a small fast model. |
| researcher | `researcher` | Outside facts, with sources and confidence. Uses the `research` skill. |
| planner | `plan` (preceded by `think`) | `think` proves root cause or gap; `plan` makes the smallest complete plan. |
| builder | `execute` | Implements only the approved plan. Also writes docs, copy or design when a playbook says so. |
| reviewer | `test`, then `reviewer` | `test` proves it works; `reviewer` checks the diff against the plan, security and test quality. |
| (docs) | `docs-update` | README, change log, and the only writer of `memory/MEMORY.md`. |

## Hooks

| Event | Script | Does |
|---|---|---|
| SessionStart | `session-snapshot.js` | Snapshots uncommitted files; loads `memory/MEMORY.md` into context |
| UserPromptSubmit | `rulebook-reminder.js` | One-line reminder: model, area rulebook, current step |
| PreToolUse | `pre-tool-use.js` | Blocks force push, `reset --hard`, destructive SQL, `.env` access, edits to committed migrations, protected paths |
| PostToolUse | `post-tool-use.js` | Runs your `postEdit` commands (formatter, lint) on the file just edited |
| Stop | `readme-guard.js` | If code changed and the README did not, asks once for `docs-update` |

## Skills and playbooks

Skills are methods an agent loads on demand (`research`, `writing`, `design`). Playbooks are end-to-end recipes for a kind of work (`content`, `product`, `growth`) that say which agents and skills to use and where approval is needed. Add your own by copying an existing file.

## Headless runs

```
node run.js route "add CSV export to reports"     # which lane and agents
node run.js plan  "add CSV export to reports"     # read-only; saves a plan file
node run.js build .claude/runs/<plan>.md          # runs the plan you approved
```
Giving `build` a plan file is your approval of that plan only. Edit the plan file first if you want changes.
