# Short team integration check

Use the case brief and proposed API in [DRY-RUN.md](DRY-RUN.md). For this check, use `POST /api/recommendations` as written there and the runtime settings in [CONTRACT.md](docs/CONTRACT.md). The finish line is one working form backed by FastAPI, locally and from the deployed link.

| Role | Task | Acceptance check |
|---|---|---|
| Backend | Add the health and recommendation endpoints in `backend/`. | Groups 4, 5 and 7 return Cedar, Maple and no match. Group 0 returns HTTP 400. Include your startup command in the handoff. |
| Frontend | Add a plain room-search form and its result in `frontend/`. Use the live backend when ready. | The form shows a room, no match, or invalid-input feedback. Include your startup command in the handoff. |
| Product | Write the short verification checklist in `data/`. Test the deployed link when the lead posts it. | Open the link while signed out, submit groups 4 and 7, and record whether the results match. |
| Lead | Pull the team commits, run the two components against each other, and deploy to Vercel. | Publish the URL and the local and remote results in the lead handoff. |

Start with `./scripts/sync.sh`. Commit and push only your own intended changes, and use your role's handoff file for `DONE` or `NEED`. Start integration as soon as both components are ready.
