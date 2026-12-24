# Agent Instructions

This file is the single instructions file for every coding agent (Cursor, Codex, Claude Code, Antigravity, Gemini CLI). `CLAUDE.md` and `GEMINI.md` are symlinks to it, so edit only this file.

## Project

A personal portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS. Project decisions, roadmap, and folder structure live in [`docs/portfolio.md`](docs/portfolio.md). Tasks live in [`docs/tasks/`](docs/tasks/) (`todo/` and `done/`).

Personal content (profile, skills, work, contact) lives in [`docs/who-am-i.md`](docs/who-am-i.md). Build `data/` from it only, never invent facts, and ask about anything marked TODO.

## Skills

All skills live in [`.cursor/skills/`](.cursor/skills/), one folder per skill with a `SKILL.md`. That folder is the only source of truth; the other agents' skill folders are symlinks to it:

| Agent | Skills folder |
| --- | --- |
| Cursor | `.cursor/skills` (source) |
| Claude Code | `.claude/skills` |
| Codex, Gemini CLI | `.agents/skills` |
| Antigravity | `.agent/skills` |

To add or change a skill, edit `.cursor/skills/` only. Run `npm run agents:link` to recreate the symlinks (for example after a clone with symlinks disabled), and `npm run agents:check` to verify them.

Task workflow, in order. Run a skill only when the user asks for it:

1. `plan-new-task`: write a new task file in `docs/tasks/todo/`.
2. `implement-task`: implement a planned task on its own branch.
3. `code-review-task`: review the implemented task.
4. `finalize-task`: merge, clean up, and move the task to `docs/tasks/done/`.

If your agent doesn't load skills automatically, read the matching `SKILL.md` and follow it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
