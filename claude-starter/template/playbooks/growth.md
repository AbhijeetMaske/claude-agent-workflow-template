# Playbook: growth

**Use when:** planning or evaluating an experiment to improve acquisition, activation, retention or revenue.
**Agents and skills:** `researcher` (benchmarks, channels) → `writing` skill (copy variants) → `design` skill (UI variants) → engineering lane if code is needed.

## Ask once (skip what is already known)
The funnel step to improve · current number and where it comes from · audience size · time and budget · what must not change.

## Stages
1. **Baseline.** The metric, its current value, its source and the period. If there is no trustworthy number, the first experiment is to measure it.
2. **Hypothesis.** "If we change X for Y, then Z will move by about N, because R." One change per experiment.
3. **Design.** Variants, audience split, duration, the sample size needed, and the success and stop rules, written down before launch.
4. **Build.** Copy, design or code for the variants. *Gate: user approves the experiment design before anything ships.*
5. **Run and read.** Report results against the pre-set rules only. Say when the sample is too small to conclude.
6. **Decide.** Ship, drop or iterate, with the evidence. Record the lesson in `memory/MEMORY.md` via `docs-update`.

## Quality bar
One variable per test · success rule fixed before the result · numbers have a named source · no conclusion from a sample too small to support it.

## Approval points
Step 4 (design approved) and before anything goes live.
