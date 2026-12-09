# <Project name>

<One or two lines: what this project is and who it is for.>

Shared governance (approval gate, six-step workflow, evidence rules) lives in `.claude/rulebook/MASTER_RULEBOOK.md` and is loaded automatically through `.claude/rules/00-master-rulebook.md`.

## Areas
| Area | Folder | Rulebook |
|---|---|---|
| <name> | `<folder>` | `.claude/rulebook/areas/<name>-rulebook.md` |

## Commands you can use
- `/setup-project`: detect the stack and fill in this file, the config and the area rulebooks.
- `/workflow <request>`: route it, then run think → plan → approval → execute → test → review → docs.

The team, hooks, skills and playbooks are mapped in `.claude/README.md`. Lasting project facts live in `memory/MEMORY.md`.

## Project-specific notes
- <anything every task here needs to know>
