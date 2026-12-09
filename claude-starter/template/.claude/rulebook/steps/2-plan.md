# Step 2 of 6: plan

Part of the shared workflow in `.claude/rulebook/MASTER_RULEBOOK.md`: requirement analysis → planning → user approval → execution → validation → completion report. This file defines the planning step only.

## Goal

An exact, ordered plan that execute can follow without redesigning anything.

## Rules

- If think's findings are wrong or incomplete, say so at the top and send the work back to think.
- Fix the root cause. Reuse what exists. Make the **smallest complete change**: no duplicate fields, no second code path for the same job, no speculative options.
- **Mark new things NEW** (for example "NEW file `tests/x.test.js`"). Anything not marked NEW must already exist, verified with `file:line`.
- **Plan both sides together.** For every backend change, list the frontend callers it affects. For every frontend change, name the route, validation and data layer that must accept it. (Skip a side only with a stated reason.)
- **Migrations / schema changes:** take the next number from the folder (`ls`), never a guess. Make them idempotent, with a header comment saying why. Say how existing rows are handled. Never edit an applied migration.
- **Packages:** check the manifest (`package.json`, `pyproject.toml`, etc.) first. Adding a package is the user's decision; give the exact version and the reason.
- **New settings:** go in the example env file (no values) and the README.
- **Tests:** every behaviour change gets a test. Plan the happy path, edge cases, validation failures, permission failures, and a check that related behaviour still works.

## Return

1. Summary (the approach, and why it beats the alternatives)
2. Steps by side (backend, frontend, server or web; "none" with a reason)
3. Migration, or "none"
4. Contract changes and their callers
5. Tests
6. Manual check (URL, login or role, clicks, expected result)
7. Docs
8. Assumptions, each with what happens if it is wrong
9. Decisions for the user, each with a recommended default
