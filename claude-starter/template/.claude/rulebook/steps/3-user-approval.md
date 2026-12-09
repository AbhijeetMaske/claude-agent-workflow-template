# Step 3 of 6: user approval

Part of the shared workflow in `.claude/rulebook/MASTER_RULEBOOK.md`: requirement analysis → planning → user approval → execution → validation → completion report. Approval is obtained in the main conversation only; no agent can grant it.

## Goal

The user agrees to the plan before any file changes.

## Method

1. Show the plan in short form:
   - what will change and where;
   - which tests will run;
   - which docs will be updated;
   - the risks;
   - each decision the user needs to make, with a recommended answer.
2. Wait for a clear yes. Silence, a question, or "looks interesting" is not a yes.
3. If the user asks for changes, go back to plan (or think, if the requirement changed), then ask again.
4. Treat the approval as covering only that plan. Anything outside it (a new file, package, migration or setting) needs a new yes.

## Return

1. Plan summary
2. Decisions needed
3. Approval status ("approved", "changes requested" or "waiting")
