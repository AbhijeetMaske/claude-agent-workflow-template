# Step 1 of 6: think

Part of the shared workflow in `.claude/rulebook/MASTER_RULEBOOK.md`: requirement analysis → planning → user approval → execution → validation → completion report. This file defines the analysis step only.

## Goal

Understand the request and prove the root cause (for a bug) or the real gap (for a feature).

## Method

1. Restate the request in one or two sentences, in the user's words.
2. Find the entry points: the screen, button, page, email, command or API path the user means. Search with `grep` for the visible text or the path.
3. Trace the full path and cite each hop. For example: screen → API call → route → validation and permissions → handler → service → SQL → table → response → how the screen renders it.
4. Look at the data when it matters: column types, nulls and the existing rows the change would affect. Read only; copy no personal data.
5. **For a bug:** reproduce it, or show exactly which lines produce the wrong result. Fix the cause, not the symptom. If there are two problems, list both.
6. **For a feature:** find what already exists (partial versions, similar features to copy, settings that cover part of it). Nothing gets built twice.
7. Map the impact. Answer yes or no, with evidence, for each of:
   - other screens, exports, reports or jobs using the same data;
   - permissions and access checks;
   - existing data or rows;
   - the other side (frontend ↔ backend, client ↔ server);
   - the tests that cover the area today.

## Return

1. Request
2. Verified findings (each with `file:line`)
3. Root cause or Gap
4. Affected areas
5. Existing tests
6. Risks
7. Not verified
8. Open questions for the user, each with a recommended answer
