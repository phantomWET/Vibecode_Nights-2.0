# Voice-controlled expense reporting

A finance operator uploads expense registers and asks VoiceOS to prepare a monthly report. The browser shows the total and generates a CSV grouped by department and category. The sample export excludes employee names and email addresses.

## Run the demo on a Mac

Use Python 3.11+ and Node.js 20.9+. Run the backend and frontend in separate terminals, from the repository root.

Backend:

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r backend/requirements.txt
.venv/bin/python -m uvicorn main:app --app-dir backend --host 127.0.0.1 --port 8000
```

Frontend:

```sh
cd frontend
npm ci
USE_MOCKS=false NEXT_PUBLIC_API_URL=http://127.0.0.1:8000 npm run dev
```

1. Connect the [VoiceOS tool adapter](voiceos/README.md).
2. Open [the local report screen](http://localhost:3000) and upload both [demo inputs](data/README.md).
3. Ask «Какие реестры расходов загружены и сколько в них строк?». Expect two files and ten rows.
4. Ask «Собери отчёт за ноябрь 2026 года, только утверждённые расходы». Expect **EUR 500.00**, **6 included rows**, and **2 excluded November drafts**.
5. Download the CSV and compare with [the reference output](data/expected-november-2026.csv).

See [the product idea](PRODUCT-IDEA.md), [ownership](TEAM-ROLES.md), and [the recording rundown](pitch/recording.md).

## Repository structure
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

## Secrets
Copy `.env.example` to `.env`. Never commit `.env`.
