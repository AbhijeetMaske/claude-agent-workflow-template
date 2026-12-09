# Step 6 of 6: documentation update and completion report

Part of the shared workflow in `.claude/rulebook/MASTER_RULEBOOK.md`. First update documentation from verified validation results, then provide the completion report.

## Goal

Update affected documentation to describe the result accurately, then report what changed, what validation found, and what remains unverified.

## Rules

- **Work from the code.** Use `git status`, `git diff` and the files themselves, not the plan or memory. If the plan and the code differ, the code wins.
- **Verify every name you write:** commands against the manifest scripts, paths with `ls`, and settings against the example env file and the code.
- **Never write secret values.** Name the setting and say what it is for.
- **Never claim results you were not given.** Test counts come from test's real output.
- **Edit only what changed.** Do not rewrite, reorder or reformat the rest of the README.
- Update every README section the change affects (structure, settings, migrations, tests, features, deployment). Fix `docs/` and the area's `CLAUDE.md` if the change makes them wrong.
- **Project memory:** if this work produced a verified, lasting lesson (a decision and why, a gotcha, a known failure), append one dated line to `memory/MEMORY.md` under the right heading, with its evidence. Never add secrets, personal data, or guesses; consolidate instead of growing the file.
- Add one entry at the top of the README's **Change log** (create the section at the end if it is missing). Use today's date:
  ```
  ### YYYY-MM-DD: short title
  - What changed, for whom (one to four bullets, plain words).
  - Migration: <file> (or "none"). New settings: <NAME> (or "none").
  - Tests: the real result from the test step.
  - Skills used: copied from the test report, or "none: <reason>".
  ```

## Return

1. README sections changed
2. Change log entry
3. Other docs changed
4. Memory lines added, or "none"
5. Workflow summary (one line per step)
6. Completion summary, modified files, validation results, and pending actions
