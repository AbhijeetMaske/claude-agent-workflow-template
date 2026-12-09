# Step 5b of 6: independent review

Part of step 5 (validation) in `.claude/rulebook/MASTER_RULEBOOK.md`. Runs after `test` reports, before `docs-update`. Done by the `reviewer` agent, which edits nothing.

## Goal

A second, independent check that the change is correct, safe and in scope, made from the real diff.

## Method

1. **Scope.** Compare the diff to the approved plan. List every changed file that the plan did not name, and every planned item that is missing. Unplanned changes are blockers until the user approves them.
2. **Correctness.** Read each changed hunk with the code around it. Check edge cases, error paths, null and empty input, and that every caller of a changed contract still works.
3. **Security and data.** Look for secrets, unsafe queries or string-built SQL, missing permission or tenant checks, logging of personal data, and migrations that are not idempotent or that edit an applied one.
4. **Tests.** Confirm each new test fails without the change and checks the exact values and messages the plan promised. A test that passes either way is a blocker.
5. **Docs impact.** List the README sections, settings and docs the change makes wrong, for `docs-update`.
6. **Leave style alone** unless it breaks the area rulebook's conventions.

## Return

1. Verdict: **approve** or **changes requested**
2. Scope check (extra files, missing items)
3. Blockers
4. Should-fix
5. Nits
6. Docs impact
7. Not verified
