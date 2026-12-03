# Handoff — backend

Append-only outbox. Only this role writes here. Format in AGENTS.md. Max 5 lines per entry.


## 00:01 — backend — DONE
What: Health and room recommendations pass the TEAM-CHECK cases and local CORS. Set CORS_ORIGINS for deployed frontend origins.
Where: backend/main.py. From repo root: python -m pip install -r backend/requirements.txt; python -m uvicorn main:app --app-dir backend --port 8000.
