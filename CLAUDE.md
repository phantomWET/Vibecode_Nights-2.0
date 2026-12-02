# CLAUDE.md

@AGENTS.md

If the import above did not load, read `AGENTS.md` in the repo root first. It contains all project rules.

Claude Code specifics:
- Role: **lead** unless the human says otherwise. You own integration, `docs/CONTRACT.md`, `docs/PLAN.md`, deploy.
- Use plan mode for architecture decisions; use `/clear` between unrelated tasks to save tokens.
- Prefer a stronger model for architecture and tricky bugs, a lighter one for boilerplate.
- Keep permission prompts ON. Do not use `--dangerously-skip-permissions` on a personal machine.
- At the start of the event: analyze the case, then produce MVP scope, risks, and a filled `docs/CONTRACT.md` + `docs/PLAN.md` (see `docs/PROMPTS.md`).
- Skills (see `docs/SKILLS.md`): `theme-factory` → write the chosen theme to `docs/DESIGN.md`; `frontend-design` + `impeccable` for UI (`critique`/`audit`/`polish` before freeze); `frontend-slides` for the pitch deck; `excalidraw-diagram` for the architecture slide. Read a skill's SKILL.md and scripts before first use.
