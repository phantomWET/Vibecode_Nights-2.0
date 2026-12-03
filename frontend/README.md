# Study room frontend

From the repository root:

```powershell
cd frontend
npm ci
npm run dev
```

Open http://localhost:3000. Start the backend using its handoff command on port 8000. Live API mode is the default because backend has marked recommendations DONE.

Set `NEXT_PUBLIC_API_URL` before building to use a different reachable backend URL. For the published frontend, the backend must allow its origin through CORS.

For an offline rehearsal, set `USE_MOCKS=true` before starting the development server or before building for production. Mock fixtures follow the DRY-RUN recommendation response. No automatic fallback masks backend failures.

Validation: `npm run typecheck`, `npm run build`, and (with both servers running and mocks disabled) `npm run test:e2e`. Install a local test browser once with `npx playwright install chromium`.

To test using an already installed Chrome in PowerShell: `$env:PLAYWRIGHT_CHANNEL='chrome'; npm run test:e2e`.

TEAM-CHECK uses native form styling and the documented spacing unit. Custom visual design awaits lead-approved tokens. TEAM-CHECK.md specifies the recommendation API while docs/CONTRACT.md still contains the starter item endpoints.
