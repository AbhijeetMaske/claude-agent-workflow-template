<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0%3A5865F2%2C100%3A8B5CF6&height=220&section=header&text=Claude%20Agent%20Workflow%20Template&fontSize=38&fontColor=ffffff&animation=fadeIn" alt="Claude Agent Workflow Template — approval-first AI workflows for your codebase">

<h1>Claude Agent Workflow Template</h1>

<p><strong>An approval-first Claude Code workflow you can add to an existing repository.</strong></p>

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=16&pause=1200&color=5865F2&center=true&vCenter=true&width=620&lines=Plan+before+you+change+code;Test+what+you+build;Keep+project+knowledge+close;Use+the+workflow+in+your+own+repo" alt="Rotating taglines: Plan before you change code; Test what you build; Keep project knowledge close; Use the workflow in your own repo">

<p>
  <a href="https://github.com/AbhijeetMaske/claude-agent-workflow-template/stargazers"><img src="https://img.shields.io/github/stars/AbhijeetMaske/claude-agent-workflow-template?style=social" alt="GitHub stars"></a>
  <a href="https://github.com/AbhijeetMaske/claude-agent-workflow-template/fork"><img src="https://img.shields.io/github/forks/AbhijeetMaske/claude-agent-workflow-template?style=social" alt="Fork this repository"></a>
  <a href="https://github.com/AbhijeetMaske/claude-agent-workflow-template/issues"><img src="https://img.shields.io/github/issues/AbhijeetMaske/claude-agent-workflow-template" alt="GitHub issues"></a>
</p>

<p>
  <img src="https://img.shields.io/github/last-commit/AbhijeetMaske/claude-agent-workflow-template" alt="Last commit">
  <img src="https://img.shields.io/github/languages/top/AbhijeetMaske/claude-agent-workflow-template" alt="Top programming language">
  <img src="https://img.shields.io/badge/JavaScript-Node.js-339933?logo=node.js&logoColor=white" alt="JavaScript and Node.js">
  <img src="https://img.shields.io/badge/Claude_Code-workflow_template-D97757" alt="Claude Code workflow template">
  <img src="https://img.shields.io/badge/License-not_declared-lightgrey" alt="No license file found">
  <img src="https://img.shields.io/badge/Version-not_configured-lightgrey" alt="No version metadata found">
</p>

<!-- No CI, release, or license badge is shown because those are not configured in this repository. -->

<p>
  <a href="#features">Features</a> ·
  <a href="#demo">Demo</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#roadmap">Roadmap</a> ·
  <a href="#contributing">Contributing</a>
</p>

<p>
  <a href="https://github.com/AbhijeetMaske/claude-agent-workflow-template/stargazers">⭐ Star</a> ·
  <a href="https://github.com/AbhijeetMaske/claude-agent-workflow-template/fork">🍴 Fork</a>
</p>

</div>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0%3A5865F2%2C100%3A8B5CF6&height=2&section=header" width="100%" alt="">

## Why this project?

AI coding sessions can jump straight from a request to edits without first proving the problem, agreeing on scope, or checking the result. This template adds a visible plan-and-approval gate, focused agents, and repeatable validation and documentation steps. Install it into an existing project, then tailor the area rules and commands to your stack.

## Features

| | Capability | Benefit |
|---|---|---|
| 🧭 | Request routing | Directs quick questions, engineering work, research, and playbook tasks to the appropriate workflow. |
| 🛑 | Approval before edits | Requires a clear user-approved plan before the engineering workflow changes files. |
| 🧠 | Specialized agents | Separates analysis, planning, implementation, testing, review, and documentation responsibilities. |
| 🧰 | Claude Code hooks | Adds session context, reminders, tool guards, post-edit commands, and a README-change reminder. |
| 📚 | Skills and playbooks | Reuses methods for research, writing, design, content, product, and growth work. |
| 🗂️ | Project memory | Loads verified, lasting project notes into new sessions. |
| 🖥️ | Headless runner | Routes requests, saves read-only plans, and runs an approved plan through `claude -p`. |
| ♻️ | Conservative installer | Keeps existing files by default and merges hook settings and `.gitignore` entries. |

<img src="https://capsule-render.vercel.app/api?type=rect&color=0%3A5865F2%2C100%3A8B5CF6&height=2&section=header" width="100%" alt="">

## Demo

<!-- TODO: Replace this placeholder with a real installation/workflow screenshot or short GIF. Capture install.js adding the template, then a request moving through plan approval and validation. -->

<div align="center">
  <img src="https://placehold.co/1200x500/111827/F9FAFB?text=TODO%3A+Add+a+Claude+workflow+demo" alt="Placeholder for a screenshot or GIF showing template installation and an approval-first Claude Code workflow" width="100%">
</div>

## Tech Stack

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=js,nodejs,bash&theme=dark">
    <img src="https://skillicons.dev/icons?i=js,nodejs,bash&theme=light" alt="JavaScript, Node.js, and Bash" />
  </picture>
  <br>
  <img src="https://img.shields.io/badge/Claude_Code-CLI-D97757" alt="Claude Code CLI">
  <img src="https://img.shields.io/badge/Markdown-docs-000000?logo=markdown&logoColor=white" alt="Markdown documentation">
  <img src="https://img.shields.io/badge/JSON-configuration-000000?logo=json&logoColor=white" alt="JSON configuration">
</div>

- **Node.js / JavaScript:** installer, hooks, and headless runner; uses built-in Node.js modules.
- **Bash:** cross-platform shell wrapper for the runner.
- **Claude Code CLI:** executes the agent workflow and headless commands.
- **Markdown and JSON:** workflow instructions, agent definitions, settings, and project configuration.

There is no package manifest or dependency installation step in this repository. The existing project documentation specifies Node.js 18 or newer.

## Architecture

```mermaid
flowchart TD
    U[Developer request] --> R[Router agent]
    R -->|Quick answer| Q[Answer directly]
    R -->|Research| RS[Researcher and sources]
    R -->|Playbook| PB[Content, product, or growth stages]
    R -->|Engineering| T[Think and trace]
    T --> P[Plan]
    P --> A{User approves plan?}
    A -->|No| P
    A -->|Yes| E[Execute approved work]
    E --> V[Test and validate]
    V --> RV[Independent review]
    RV --> D[Docs update and completion report]

    subgraph Claude_Code_Host[Claude Code host]
        S[settings.json] --> SS[SessionStart: snapshot and load memory]
        S --> UP[UserPromptSubmit: workflow reminder]
        S --> PRE[PreToolUse: configured guards]
        S --> POST[PostToolUse: configured post-edit commands]
        S --> STOP[Stop: README-change reminder]
    end

    H[run.js or run.sh] -->|route / plan / build| CLI[claude -p]
    CLI --> R
    PRE -. guards tool calls .-> E
    POST -. checks edited files .-> V
    STOP -. prompts documentation update .-> D
```

The approval gate is workflow guidance, not a security boundary. Hooks are best-effort guard rails; they do not guarantee that all unsafe actions are blocked.

## Quick Start

### Prerequisites

- Node.js 18 or newer
- Claude Code installed, authenticated, and available as `claude` on `PATH`
- An existing project directory where you want to install the template

No `.env` file, app server, database, or `npm install` is required by this template. It does not expose application API endpoints. No automated test suite is included in the repository.

### 1. Clone the repository

```bash
git clone https://github.com/AbhijeetMaske/claude-agent-workflow-template.git
cd claude-agent-workflow-template
```

### 2. Install into your project

The target directory must already exist. The installer preserves existing files by default.

```bash
mkdir ../my-project
node claude-starter/install.js ../my-project
```

To intentionally overwrite template files, pass `--force`:

```bash
node claude-starter/install.js ../my-project --force
```

### 3. Set up and start a workflow

Open the target project in Claude Code, then run:

```text
/setup-project
```

This command inspects the project and fills in its workflow configuration, area rulebooks, project instructions, and launch configuration when applicable. Then try:

```text
/workflow Add a small feature to this project
```

The engineering lane analyzes the request and presents a plan. Approve it before implementation begins.

### 4. Check the runner (optional)

From the installed project directory:

```bash
node run.js route "Add a small feature to this project"
node run.js plan "Add a small feature to this project"
```

`route` and `plan` run in plan mode; `plan` saves its output under `.claude/runs/`. Review the saved plan before using `build`.

## Usage

### Interactive Claude Code commands

```text
/setup-project
/workflow <request>
```

### Headless runner

Run these commands from the installed project root. The `build` command accepts a plan file that you have reviewed and approved.

```bash
node run.js route "Add CSV export to reports"
node run.js plan "Add CSV export to reports"
node run.js build .claude/runs/my-approved-plan.md
```

Replace the example build path with the exact plan file you reviewed. On bash-compatible systems, use the included wrapper:

```bash
./run.sh route "Add CSV export to reports"
./run.sh plan "Add CSV export to reports"
./run.sh build .claude/runs/my-approved-plan.md
```

`build` uses the `runAllowedTools` list in `.claude/project.config.json`. Add the project's real test and lint commands there if they should be available to headless builds.

<details>
  <summary>Configuration and environment</summary>

  The template does not define application environment variables or require a `.env` file. Project-specific behavior is configured in `.claude/project.config.json`.

  | Setting | Purpose |
  |---|---|
  | `projectName` | Name shown in project reminders and hooks. |
  | `areas` | Code areas and their directories; an empty list treats the project root as one area. |
  | `readmeGuard` | Enables the end-of-session reminder when code changes without an area README update. |
  | `memoryFile`, `memoryLines` | Project memory path and the number of lines shown in session context. |
  | `migrationDirs` | Folders where committed migration files are protected from editing. |
  | `protectedPaths`, `blockCommands` | Additional path and command regular expressions for the pre-tool hook. |
  | `postEdit` | File patterns and commands run after edits. |
  | `runAllowedTools` | Tool and command permissions for headless `build` runs. |

  The installer also adds `.claude/runs/` and `.claude/settings.local.json` to the target project's `.gitignore`.
</details>

## Project Structure

```text
.
├── README.md
└── claude-starter/
    ├── README.md                   # Starter-kit reference
    ├── install.js                  # Copies and merges the template
    └── template/
        ├── .claude/
        │   ├── CLAUDE.md           # Project instructions to customize
        │   ├── README.md           # Installed workflow map
        │   ├── settings.json       # Claude Code hooks and deny rules
        │   ├── project.config.json # Areas, safeguards, memory, permissions
        │   ├── agents/             # Router, researcher, think, plan, execute,
        │   │                       # test, reviewer, and docs-update
        │   ├── commands/           # /setup-project and /workflow
        │   ├── hooks/              # Session, tool-use, and README guards
        │   ├── rulebook/
        │   │   ├── MASTER_RULEBOOK.md
        │   │   ├── areas/          # Area rulebook template
        │   │   └── steps/          # Workflow steps 1–6 and review
        │   ├── rules/              # Loads shared governance
        │   └── skills/             # Research, writing, and design
        ├── .github/
        │   └── copilot-instructions.md
        ├── memory/
        │   └── MEMORY.md           # Verified project facts
        ├── playbooks/              # Content, product, and growth
        ├── run.js                  # Headless runner
        └── run.sh                  # Bash wrapper
```

## Roadmap

<!-- TODO: Confirm these repository-gap items with the maintainers and replace this candidate list with the intended roadmap. -->

- [ ] Add automated tests for installer behavior and hook safeguards.
- [ ] Add a CI workflow to run syntax checks and installer smoke tests.
- [ ] Choose and add an open-source license.
- [ ] Add contribution guidance and issue templates.
- [ ] Publish a verified demo image and project contact/support link.

These are suggested follow-ups based on files not present in the inspected workspace; they are not announced commitments.

## Contributing

Contributions are welcome. Before opening a pull request:

1. Fork the repository and create a focused branch.
2. Keep changes scoped to the documented workflow or installer behavior.
3. Check changed JavaScript files with `node --check <file>`.
4. Describe the change and any manual validation in your pull request.

There is no `CONTRIBUTING.md`, automated test suite, or CI workflow in the inspected files. <!-- TODO: Add contribution guide and verify whether the repository uses a "good first issue" label. -->

## License and Contact

No license file or maintainer contact details were present in the inspected workspace. Until a license is added, do not assume the code is available for reuse under an open-source license.

<!-- TODO: Add the chosen LICENSE file, maintainer/contact information, and verified GitHub issue URL. -->

For questions and bug reports, use the [GitHub Issues page](https://github.com/AbhijeetMaske/claude-agent-workflow-template/issues).

<img src="https://capsule-render.vercel.app/api?type=rect&color=0%3A5865F2%2C100%3A8B5CF6&height=2&section=header" width="100%" alt="">

<div align="center">

<h2>If this project helped you, give it a ⭐ and fork it to build your own version!</h2>

<a href="https://github.com/AbhijeetMaske/claude-agent-workflow-template/stargazers"><img src="https://img.shields.io/badge/⭐_Star_this_repo-GitHub-5865F2?style=for-the-badge" alt="Star this repository on GitHub"></a>
<a href="https://github.com/AbhijeetMaske/claude-agent-workflow-template/fork"><img src="https://img.shields.io/badge/🍴_Fork_this_repo-GitHub-8B5CF6?style=for-the-badge" alt="Fork this repository on GitHub"></a>

### Star History

<a href="https://www.star-history.com/#AbhijeetMaske/claude-agent-workflow-template&Date">
  <img src="https://api.star-history.com/svg?repos=AbhijeetMaske/claude-agent-workflow-template&type=Date" alt="Star history chart for claude-agent-workflow-template" width="70%">
</a>

### Contributors

<a href="https://github.com/AbhijeetMaske/claude-agent-workflow-template/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=AbhijeetMaske/claude-agent-workflow-template" alt="Contributors to claude-agent-workflow-template">
</a>

</div>
