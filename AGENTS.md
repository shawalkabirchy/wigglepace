# ReplanAM: notes for AI agents

This phone app (Expo, Android first) is being built with the makewebapp skill.

Before doing anything:
1. Read memory/MEMORY.md, then memory/progress/now.md.
2. Continue with the makewebapp skill (Claude Code, Antigravity CLI: /makewebapp continue · Codex: $makewebapp continue · others: use the makewebapp skill).

Rules:
- One unit of work at a time; stop for the user's go after each. The exception: while `memory/progress/now.md` says `Autopilot: until ...`, the user chose a batch of build tasks, run as the makewebapp skill's `references/autopilot.md` says.
- When a stop recommends a fresh session, the memory carries everything: start a new one and say go (Claude Code, Antigravity CLI: /clear, then /makewebapp go).
- Never push, deploy, post, pay or switch payments to live unless the user asks. The one exception: `backup.mjs` updates the private GitHub copy they said yes to.
- Never write secrets into docs, memory or commits.
- Before writing code that calls a framework, library or SDK, check its current docs for the manifest's version (Context7 if connected, else the official docs).
- Before a code task is called done (medium effort and up): simplify, review the diff, then re-run lint, typecheck and tests. Claude Code: git add -N . (so new files are in the diff), /simplify, then /code-review <the task's effort level> <this project's full path>.

Docs: docs/00-idea-analysis.md, 01-prd.md, marketing-plan.md, 02-tech-spec.md, 03-architecture.md,
04-design-system.md, 05-database-security.md, 06-build-plan.md, tasks/, deploy-guide.md
