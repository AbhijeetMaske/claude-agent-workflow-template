# Step 4 of 6: execute

Part of the shared workflow in `.claude/rulebook/MASTER_RULEBOOK.md`: requirement analysis → planning → user approval → execution → validation → completion report. This file defines the execution step only.

## Goal

Turn the approved plan into working code. Follow the plan; do not redesign it.

## Rules

- **Read before you edit.** Open every file you change and the code around it.
- **Use only what exists.** If the plan names something that does not exist and is not marked NEW, stop and report it.
- If the code shows the plan is wrong, stop and report it with `file:line` so the work goes back to plan. Do not improvise a new design.
- Follow the area rulebook's conventions. Use parameterised queries only. Never put secrets in code.
- **Check both sides before handing over:**
  - every caller of a changed API;
  - every endpoint behind a changed screen;
  - type check, lint, and the server loading;
  - where possible, run both sides together and use the change once.

## Return

1. Changes by side (each file, one line)
2. Migration, and whether it was applied
3. Cross-side check (callers confirmed, commands with their real results)
4. Differences from the plan, and why, or "none"
5. Not done
