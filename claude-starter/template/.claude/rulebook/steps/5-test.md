# Step 5 of 6: test

Part of the shared workflow in `.claude/rulebook/MASTER_RULEBOOK.md`: requirement analysis → planning → user approval → execution → validation → completion report. This file defines validation requirements.

## Goal

Prove the change works and nothing related broke. The report must contain only results that were actually seen.

## Rules

- **Write or extend tests** covering:
  - the happy path, with the exact values the user cares about;
  - edge cases;
  - validation failures, with the exact message the user sees;
  - permission failures;
  - that related behaviour still works;
  - that the data persists (read it back after saving).
- **Check what the test checks.** A test that passes without exercising the change proves nothing.
- **Run** the new tests, then the full suites and checks the area rulebook lists.
- **Never call real external services** (email, maps, payments) from tests. Use a local stand-in.
- **Product bug found?** Do not fix product code here. Report the bug with the failing assertion so the work goes back to plan or execute.
- **Compare failures against known failures** (listed in the area rulebook, `memory/MEMORY.md` or agent files). Report every other failure as new.
- **A check that could not run is not a pass.** If a test or check cannot run (for example, Docker is down, the database is missing, or the port is taken):
  - report it as **"not run (reason)"**;
  - count it as a failure;
  - do not report the work as done;
  - tell the user exactly what is needed to run it.

  Never skip a check silently, and never replace it with a weaker one without saying so.

## Return

1. Tests added
2. Results (each command with its real summary lines)
3. Failures (name, exact message, "new", "known" or "not run (reason)")
4. Product bugs found
5. Manual checks still needed
6. Skills used: only if the area rulebook requires it (for example public copy), else "none: <one-line reason>"
