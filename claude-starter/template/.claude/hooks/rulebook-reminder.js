#!/usr/bin/env node
/**
 * UserPromptSubmit hook: adds one reminder line to Claude's context with each
 * message. Plain stdout from this hook is added as context; it never blocks.
 * Override the text with "reminder" in .claude/project.config.json.
 */
const { loadConfig, readStdin } = require("./lib");

readStdin()
  .then((event) => {
    try {
      const cfg = loadConfig(event);
      if (!cfg) return;
      process.stdout.write(
        (cfg.reminder ||
          `${cfg.name} rulebook: state the model (Gate 1, recheck once), load only the area rulebook(s) needed (Gate 2), ` +
            "and name the current workflow step (requirement analysis → planning → user approval → execution → validation → completion report) " +
            "unless this is a quick answer that changes no files.") + "\n",
      );
    } catch {
      // Never block or fail the session.
    }
  })
  .catch(() => {});
