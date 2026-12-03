# Hackathon template

Multi-agent hackathon starter: 4 humans, 4 Codex/ChatGPT agents (lead on the central Mac), coordinated through files in this repo.

## Structure
```
AGENTS.md            rules for all agents (single source)
docs/CONTRACT.md     APIs, data models, env vars (lead owns)
docs/PLAN.md         tasks and timeline (lead owns)
docs/PITCH.md        pitch template (product owns)
docs/PROMPTS.md      ready prompts for the lead
docs/DESIGN.md       colors, fonts, spacing: single source for UI and slides (lead owns)
docs/SKILLS.md       agent skills for design, slides, diagrams (lead's Mac only)
docs/LEAD_CODEX.md   lead's Codex setup: install, login, limits, models
docs/TEAMMATE_AI_SETUP.md   instructions for teammates' AIs
docs/handoff/        one outbox file per role
scripts/sync.sh      pull + show latest handoff entries
scripts/install-skills.sh   install chosen skills on the lead's machine
backend/             FastAPI app (backend owns)
frontend/            Next.js app (frontend owns)
data/ pitch/         test data, slides, video (product owns)
```

## Before the event (lead, one time)
1. Create a PRIVATE GitHub repo, push this template, invite teammates as collaborators.
2. `gh auth login`, `gh auth status`.
3. Install: git, Node 20+, Python 3.11+, Codex CLI (`curl -fsSL https://chatgpt.com/codex/install.sh | sh`, sign in with ChatGPT; check the official docs for current details).
4. Dry run on a made-up case for ~1 hour. Fix what hurts, update AGENTS.md.

## Run (after skeleton exists)
```
# backend
cd backend && python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt && uvicorn main:app --reload --port 8000

# frontend
cd frontend && npm install && npm run dev
```

## Secrets
Copy `.env.example` to `.env`. Never commit `.env`.
