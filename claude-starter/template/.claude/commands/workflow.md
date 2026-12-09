---
description: Route a request, then run the full workflow (think → plan → approval → execute → test → review → docs)
argument-hint: <what you want done>
---

Run the shared workflow from `.claude/rulebook/MASTER_RULEBOOK.md` for this request:

$ARGUMENTS

1. Apply Gate 1 and Gate 2, then run the `router` agent on the request (routing).
2. If the lane is quick-answer, just answer. If it is research, run `researcher` and report. If it is a playbook, follow that playbook file, including its approval points.
3. For the engineering lane, run the `think` agent, then the `plan` agent, passing the first one's report to the second.
4. **Stop.** Show the short-form plan (step 3 of the workflow) and wait for a clear yes. Do not run `execute` before it.
5. After approval: run `execute`, then `test`, then `reviewer`, then `docs-update`, passing each report on. Send the work back to `execute` if `reviewer` requests changes.
6. If any step finds the plan wrong or a check fails, stop and tell me; do not push on.
7. End with the completion report.
