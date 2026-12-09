# <Area name> rulebook

**Folder:** `<path from project root>`
**What it is:** <one line>
**Stack:** <runtime + framework + database + test tools, with versions>

> Detailed source of truth for this area, if any: `<path>/CLAUDE.md`. Read it before any task here.

## Run
| Where | Command | Notes |
|---|---|---|
| <backend> | `<command>` | <port, env needed> |

Needs: <database, services, env file>.

## Test (what the "test" step runs)
Run every check for each side the change touches:
- **<side>:** `<command>` (<constraints, e.g. never run suites in parallel>)
- **UI changes:** open the screen in the browser and check the console for errors.
- **Cross-side:** check every caller of a changed API and every endpoint behind a changed screen.

### Known failures
<List failures that already exist so test can tell new from known. "none" if none.>

## Conventions
- **Migrations / schema:** <folder, naming, idempotent, never edit applied>
- **Data rules:** <ledgers, soft delete, tenancy, etc.>
- **Config:** <names of env settings that must never be hard-coded>

## Don'ts
- <hard rules specific to this area>

## Docs-update
Update `<path>/README.md` (and `docs/` where relevant) and add an entry to its **Change log** (newest first, `### YYYY-MM-DD: <title>`).

## TODO
- <things not yet confirmed>
