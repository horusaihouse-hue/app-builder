<!-- .github/copilot-instructions.md - Guidance for AI coding agents working in this repository -->
# Copilot instructions — app-builder

Purpose
- Short: help AI coding agents be productive in this tiny repo. This file documents the discoverable facts and safe defaults — not vague engineering advice.

Repo snapshot (discoverable)
- Root contains: `README.md` (content: "# app-builder\nDa All Seeing Store").
- No source directories, build scripts, tests, or language-specific manifests were found during analysis.
- Git: default branch is `main`. Repo owner: `horusaihouse-hue`.

Environment
- Devcontainer/OS: Ubuntu 24.04.3 LTS. Shell: `bash`.

How to be productive (project-specific)
- Before adding language/tooling, ask the user which stack they prefer (e.g., Node, Python, Go). There are no existing manifests to infer a preferred stack.
- If asked to scaffold a feature, create a minimal, self-contained change: add language manifest (`package.json`/`pyproject.toml`) + a small `src/` + `tests/` + a README snippet describing how to run tests. Mention these additions in the PR description.
- Keep changes minimal and explicit. This repo currently appears to be a placeholder — avoid making large architectural assumptions.

Patterns & conventions for agents (required)
- Use the repository's `apply_patch` format when editing files. Do NOT produce raw file dumps — use the patch format the maintainer's tools expect.
- Preserve existing style and avoid adding license headers or unrelated refactors.
- If tests or CI are added, run them locally in the devcontainer before claiming success.

Examples (concrete)
- To add a Node scaffold, create `package.json` at repo root and `src/index.js` plus `test/` with a simple assertion. Provide exact `npm` commands in your PR description.
- To add a Python scaffold, create `pyproject.toml`, `src/`, and `tests/` and include `python -m pytest` instructions.

Integrations and external dependencies
- No discoverable external services, APIs, or infra configs were found. If a task requires integration (DB, cloud), ask the user for credentials, architecture, and infra preferences before implementing.

When to ask the user
- Always ask before: adding a CI workflow, picking a language/runtime, or introducing external services.

PR & commit guidance for agents
- Keep commits focused and small. Use descriptive commit messages and a short PR body describing what changed and why.
- If you make a scaffold, include a short "How to run" section in `README.md` and list commands to test locally.

Files to reference when working here
- `README.md` — currently the only file. Use it as the canonical place to put top-level run instructions if new code is added.

Agent operational rules
- Do not assume tests or build systems exist; confirm with the user or create minimal ones and document them.
- Use the `manage_todo_list` tool to create and update a short plan for multi-step tasks.
- Follow the repository apply_patch conventions exactly when changing files.

If something is missing
- Ask for clarification. Example prompts you can use:
  - "Which language/runtime should I scaffold for (Node/Python/Go)?"
  - "Do you want CI (GitHub Actions) added for tests?"

Contact
- After making changes, request review and provide explicit commands to run any new tests or startup scripts.

---
If any part of this guidance conflicts with an existing `.github/copilot-instructions.md` or other AGENT files, preserve the project's authoritative content and merge changes conservatively.
