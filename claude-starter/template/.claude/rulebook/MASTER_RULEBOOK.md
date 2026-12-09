# Master Rulebook

Shared governance for every AI agent working in this project. Claude Code loads it through `.claude/rules/00-master-rulebook.md`; GitHub Copilot reaches it through `.github/copilot-instructions.md`. Paths here are resolved from the project root, not from the current working directory.

## Instruction hierarchy

1. Platform safety requirements and active-tool capabilities.
2. This master rulebook: shared governance and approval.
3. Tool adapters (`CLAUDE.md`, Copilot file): instruction discovery and supported host controls only.
4. Area rulebooks (`.claude/rulebook/areas/`) and local `CLAUDE.md` files: scoped technical standards.

Adapters and area files supplement this master; they do not replace it. Hooks are reminders, not a guaranteed approval lock.

## Gates (every task)

- **Gate 1: model check.** Say which model you are running. If the task is large or risky (many files, schema change, security) and the model looks too light for it, say so once and let the user decide. Recheck once, then carry on; do not loop.
- **Routing (before Gate 2).** For any non-trivial request, ask the `router` agent which lane applies (quick answer, engineering, research, or a playbook). Skip it for quick answers.
- **Gate 2: load only the area rulebook(s) the task touches** from `.claude/rulebook/areas/`. Do not read the others. If an area rulebook is missing, create it from `areas/_TEMPLATE.md` (or run `/setup-project`).

## Workflow

Six steps, in order. Read the step file before running that step.

| # | Step | File | Run by |
|---|---|---|---|
| 1 | requirement analysis | `steps/1-think.md` | `think` agent |
| 2 | planning | `steps/2-plan.md` | `plan` agent |
| 3 | **user approval** | `steps/3-user-approval.md` | main conversation only |
| 4 | execution | `steps/4-execute.md` | `execute` agent |
| 5 | validation | `steps/5-test.md` | `test` agent |
| 5b | independent review | `steps/5b-review.md` | `reviewer` agent (read-only) |
| 6 | documentation + completion report | `steps/6-docs-update.md` | `docs-update` agent |

Other lanes: `researcher` agent for outside facts; `playbooks/` for content, product and growth work. Playbooks add stages but never remove the approval gate, and they use the same evidence rules.

Rules:
- **No file changes before step 3 is a clear yes.** Never hand a plan to `execute` without it.
- Approval covers that plan only. A new file, package, migration or setting outside it needs a new yes.
- If a later step finds the plan wrong, go back to `plan` (or `think`) and ask for approval again.
- **Quick answers** that change no files (a question, an explanation) skip the workflow. Name the step only when work is being done.
- Name the current step at the start of each reply while working.

## Project memory

`memory/MEMORY.md` holds verified, lasting facts for this project: decisions and why, gotchas, known failures. The session-start hook loads it into context. `docs-update` appends to it; nothing else writes it. Never store secrets or personal data, and consolidate rather than grow.

## Evidence rules

- Cite `file:line` for every finding. Mark anything you did not check as **not verified**.
- Report only results you actually saw. A check that could not run is **"not run (reason)"** and counts as a failure.
- Fix root causes, reuse what exists, make the smallest complete change.

## Safety defaults

- Never commit or print secrets. Name the setting, never its value.
- Parameterised queries only. No bypassing of access checks or row-level security.
- Never edit an applied migration or an append-only ledger; add a new one that corrects it.
- No destructive git (force push, reset --hard, branch delete) without an explicit yes.
- The `pre-tool-use` hook blocks the worst of these (force push, `reset --hard`, destructive SQL, `.env` access, edits to committed migrations). Treat a block as a stop sign: ask the user, do not work around it.
- Tests never call real external services and never point at a real or hosted database.

## Completion report

End every piece of work with: what changed (files), validation results (real output), documentation updated, and what is still pending or unverified.

## Area rulebook template

See `.claude/rulebook/areas/_TEMPLATE.md`.
