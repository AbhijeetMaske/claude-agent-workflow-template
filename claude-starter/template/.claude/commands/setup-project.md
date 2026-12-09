---
description: Detect this project's stack and fill in config, area rulebooks, CLAUDE.md and launch.json
---

Set this project up for the shared workflow. Do not invent anything: every command, path, port and setting you write must be checked against the real files (manifest scripts, `ls`, env example, README).

1. Look at the repo: top-level folders, manifests (`package.json`, `pyproject.toml`, `go.mod`, etc.), existing README, `CLAUDE.md`, CI files, and whether each folder is its own git repo.
2. Decide the **areas** (separate code folders such as backend/frontend/website, or one area for the whole repo). Ask me only what you cannot find out yourself.
3. Edit `.claude/project.config.json`: `projectName`, `areas` (`name`, `dir`, optional `readme`; leave `areas` empty for a single-area repo), `migrationDirs` (migration folders, so committed ones are protected), `protectedPaths` (append-only ledgers, generated files) and `postEdit` (a formatter or quick lint per file type, only commands you verified exist). Put the project's test and lint commands into `runAllowedTools` as `Bash(<cmd>:*)`.
4. For each area, create `.claude/rulebook/areas/<name>-rulebook.md` from `_TEMPLATE.md`. Put "TODO" where something could not be confirmed.
5. Fill the placeholders in `.claude/CLAUDE.md`. Check `playbooks/` and `.claude/skills/` fit this project; trim or edit what does not.
6. If the project has dev servers, create `.claude/launch.json` from `launch.example.json` with the real commands and ports.
7. Seed `memory/MEMORY.md` only with facts you verified (for example known failing tests); leave the rest empty.
8. Make sure each area README has a **Change log** section.
9. Report what you filled in, what is TODO, and what you could not verify.
